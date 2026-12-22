import { NextResponse } from "next/server";
import { z } from "zod";
import { GhlError, addNote, addTags, ghlConfig, upsertContact } from "@/integrations/ghl";
import { processLead, requestContext } from "@/integrations/leads";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import type { LeadPayload } from "@/integrations/types";
import { dispatchLead } from "@/integrations/webhooks";
import { applicationSchema, popupSchema } from "@/landing/interior/options";

/**
 * Leads from /interior-design (booking form and popup).
 *
 * Saves the contact in GoHighLevel with its own tag and every answer as a note. It never creates an
 * opportunity: the configured pipeline belongs to the Patches Partnership and its automations would
 * message interior design leads about patches. Tags to build a GHL workflow on:
 * `interior-design-application` and `interior-design-popup`.
 *
 * The page opens the booking calendar only after this returns ok: true, so without a working
 * destination it answers 5xx instead of losing the lead silently.
 */
const MIN_FILL_MS = 1500;
const SOURCE = "Madvert Labs Interior Design Landing Page";
const FAIL = "We could not save your details just now. Please try again.";

const text = z.string().max(500).optional().catch(undefined);
const attribution = z
  .object({ utm_source: text, utm_medium: text, utm_campaign: text, utm_content: text, utm_term: text, gclid: text, fbclid: text, landing_page: text, first_page: text, referrer: text, cta_clicked: text })
  .catch({});
const base = { submissionId: z.string().regex(/^[A-Za-z0-9-]{8,64}$/), startedAt: z.number(), website_confirm: z.string().max(200).optional(), attribution };
const schema = z.discriminatedUnion("kind", [
  z.object({ ...base, kind: z.literal("application"), answers: applicationSchema }),
  z.object({ ...base, kind: z.literal("popup"), answers: popupSchema }),
]);
type Data = z.infer<typeof schema>;

const reply = (status: number, error?: string) => NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });
const phone = (p: string) => (p.trim().startsWith("+") ? "+" : "") + p.replace(/\D/g, "");

function describe(d: Data): Record<string, string> {
  if (d.kind === "popup") return { needs: d.answers.needs.join(", ") };
  const a = d.answers;
  return {
    role: a.role,
    business_type: a.businessTypes.join(", "),
    markets: a.markets.join(", "),
    usual_project_value: a.projectValue,
    biggest_problem: a.problem,
    monthly_ad_spend: a.adBudget,
  };
}

/** True when the lead reached GoHighLevel. */
async function saveToGhl(d: Data, answers: Record<string, string>): Promise<boolean> {
  const cfg = ghlConfig();
  if (!cfg.ok) {
    console.error("[interior-lead] GHL is not configured; missing:", cfg.missing.join(", "));
    return false;
  }
  const a = d.answers;
  const [firstName, ...rest] = a.fullName.split(/\s+/);
  try {
    const contact = await upsertContact(cfg.config, {
      firstName,
      lastName: rest.join(" ") || undefined,
      name: a.fullName,
      email: a.email.toLowerCase(),
      phone: phone(a.phone),
      companyName: "businessName" in a ? a.businessName : undefined,
      website: "website" in a ? a.website : undefined,
      customFields: [],
      source: SOURCE,
    });
    // The contact exists from here on, so a failed tag or note must not make the visitor submit again.
    const lines = { ...answers, ...("website" in a ? { website_or_instagram: a.website } : {}), ...d.attribution };
    const note = [`Interior design ${d.kind} (madvertlabs.com/interior-design)`, "", ...Object.entries(lines).flatMap(([k, v]) => (v ? [`${k.replaceAll("_", " ")}: ${v}`] : []))].join("\n");
    const extra = await Promise.allSettled([addTags(cfg.config, contact.id, [`interior-design-${d.kind}`]), addNote(cfg.config, contact.id, note)]);
    for (const r of extra) if (r.status === "rejected") console.error(`[interior-lead] contact ${contact.id} saved, but:`, r.reason);
    return true;
  } catch (e) {
    console.error("[interior-lead]", e instanceof GhlError ? `${e.step} failed: HTTP ${e.status} ${e.detail}` : e);
    return false;
  }
}

export async function POST(req: Request) {
  const limit = await rateLimit(`interior-lead:${clientIp(req)}`, 10, 600);
  if (!limit.ok) return reply(429, "Too many attempts. Please wait a few minutes and try again.");

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return reply(422, "Please check the highlighted fields and try again.");
  const d = parsed.data;

  // Bots get a success-shaped reply and nothing is saved.
  if (d.website_confirm || Date.now() - d.startedAt < MIN_FILL_MS) return reply(200);

  const answers = describe(d);
  const a = d.answers;
  const lead: LeadPayload = {
    kind: "growth_brief",
    eventId: d.submissionId, // same id as the browser pixel's Lead, so Meta counts it once
    submittedAt: new Date().toISOString(),
    contact: { name: a.fullName, email: a.email, phone: a.phone, business: "businessName" in a ? a.businessName : undefined, website: "website" in a ? a.website : undefined },
    answers,
    service: "interior-design",
    intent: `interior-design-${d.kind}`,
    attribution: d.attribution,
    request: requestContext(req),
  };

  // Webhooks are only the fallback: one may feed the same CRM and would duplicate the contact.
  if (!(await saveToGhl(d, answers)) && (await dispatchLead(lead)).delivered === 0) return reply(502, FAIL);
  processLead(lead, { alreadyDispatched: true });
  return reply(200);
}
