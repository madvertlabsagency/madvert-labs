import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { GhlError, addNote, addTags, ghlConfig, upsertContact } from "@/integrations/ghl";
import { processLead, requestContext } from "@/integrations/leads";
import { saveLead } from "@/leads/store";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import type { LeadPayload } from "@/integrations/types";
import { dispatchLead } from "@/integrations/webhooks";

/**
 * POST handler shared by the industry landing pages (booking form and popup).
 *
 * Saves the contact in GoHighLevel with the page's own tag and every answer as a note. It never creates
 * an opportunity: the configured pipeline belongs to the Patches Partnership and its automations would
 * message other leads about patches. Tags to build a GHL workflow on: `<niche>-application` and
 * `<niche>-popup`. src/integrations/klaviyo.ts reads the industry from the start of the same word.
 *
 * The page opens the booking calendar only after this returns ok: true, so without a working
 * destination it answers 5xx instead of losing the lead silently.
 */
const MIN_FILL_MS = 1500;
const FAIL = "We could not save your details just now. Please try again.";

const text = z.string().max(500).optional().catch(undefined);
const attribution = z
  .object({ utm_source: text, utm_medium: text, utm_campaign: text, utm_content: text, utm_term: text, gclid: text, fbclid: text, landing_page: text, first_page: text, referrer: text, cta_clicked: text })
  .catch({});
const base = { submissionId: z.string().regex(/^[A-Za-z0-9-]{8,64}$/), startedAt: z.number(), website_confirm: z.string().max(200).optional(), attribution };

type Contact = { fullName: string; email: string; phone: string; businessName?: string; website?: string };
type Kind = "application" | "popup";
type Data = z.infer<z.ZodObject<typeof base>> & { kind: Kind; answers: Contact };

export type LeadRoute<A extends Contact, P extends Contact> = {
  /** Start of the CRM tags and the `service` sent to other tools, for example "solar". */
  niche: string;
  /** Written in the CRM note and source, for example "Solar". */
  label: string;
  path: string;
  /** Name in server logs and the rate limiter. */
  api: string;
  application: z.ZodType<A>;
  popup: z.ZodType<P>;
  describeApplication: (a: A) => Record<string, string>;
  describePopup: (p: P) => Record<string, string>;
};

const reply = (status: number, error?: string) => NextResponse.json(error ? { ok: false, error } : { ok: true }, { status });
const phone = (p: string) => (p.trim().startsWith("+") ? "+" : "") + p.replace(/\D/g, "");

/** True when the lead reached GoHighLevel. */
async function saveToGhl(page: { niche: string; label: string; path: string; api: string }, d: Data, answers: Record<string, string>): Promise<boolean> {
  const cfg = ghlConfig();
  if (!cfg.ok) {
    console.error(`[${page.api}] GHL is not configured; missing:`, cfg.missing.join(", "));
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
      companyName: a.businessName,
      website: a.website,
      customFields: [],
      source: `Madvert Labs ${page.label} Landing Page`,
    });
    // The contact exists from here on, so a failed tag or note must not make the visitor submit again.
    const lines = { ...answers, ...(a.website ? { website_or_social: a.website } : {}), ...d.attribution };
    const note = [`${page.label} ${d.kind} (madvertlabs.com${page.path})`, "", ...Object.entries(lines).flatMap(([k, v]) => (v ? [`${k.replaceAll("_", " ")}: ${v}`] : []))].join("\n");
    const extra = await Promise.allSettled([addTags(cfg.config, contact.id, [`${page.niche}-${d.kind}`]), addNote(cfg.config, contact.id, note)]);
    for (const r of extra) if (r.status === "rejected") console.error(`[${page.api}] contact ${contact.id} saved, but:`, r.reason);
    return true;
  } catch (e) {
    console.error(`[${page.api}]`, e instanceof GhlError ? `${e.step} failed: HTTP ${e.status} ${e.detail}` : e);
    return false;
  }
}

export function createLeadRoute<A extends Contact, P extends Contact>(page: LeadRoute<A, P>) {
  const application = z.object({ ...base, kind: z.literal("application"), answers: page.application });
  const popup = z.object({ ...base, kind: z.literal("popup"), answers: page.popup });

  return async function POST(req: Request) {
    const limit = await rateLimit(`${page.api}:${clientIp(req)}`, 10, 600);
    if (!limit.ok) return reply(429, "Too many attempts. Please wait a few minutes and try again.");

    const body: unknown = await req.json().catch(() => null);
    const asApplication = application.safeParse(body);
    const asPopup = asApplication.success ? null : popup.safeParse(body);
    let d: Data;
    let answers: Record<string, string>;
    if (asApplication.success) {
      d = asApplication.data;
      answers = page.describeApplication(asApplication.data.answers);
    } else if (asPopup?.success) {
      d = asPopup.data;
      answers = page.describePopup(asPopup.data.answers);
    } else return reply(422, "Please check the highlighted fields and try again.");

    // Bots get a success-shaped reply and nothing is saved.
    if (d.website_confirm || Date.now() - d.startedAt < MIN_FILL_MS) return reply(200);

    const a = d.answers;
    const lead: LeadPayload = {
      kind: "growth_brief",
      eventId: d.submissionId, // same id as the browser pixel's Lead, so Meta counts it once
      submittedAt: new Date().toISOString(),
      contact: { name: a.fullName, email: a.email, phone: a.phone, business: a.businessName, website: a.website },
      answers,
      service: page.niche,
      intent: `${page.niche}-${d.kind}`,
      attribution: d.attribution,
      request: requestContext(req),
    };

    // Webhooks are only the fallback: one may feed the same CRM and would duplicate the contact.
    // Our own database is the last resort: a lead saved there is safe, so the visitor can go on.
    const reachedCrm = (await saveToGhl(page, d, answers)) || (await dispatchLead(lead)).delivered > 0;
    if (!reachedCrm && !(await saveLead(lead))) return reply(502, FAIL);
    processLead(lead, { alreadyDispatched: true });
    return reply(200);
  };
}
