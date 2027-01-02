import "server-only";
import { feedsHub, sendToHub } from "@/integrations/hub";
import type { LeadPayload } from "@/integrations/types";
import { db, dbDriver } from "@/onboarding/server/db";
import type { LeadStage } from "./stages";

/** Our own copy of every website lead, so none depends on an outside CRM. Read in Operations → Leads. */
export type SavedLead = Omit<LeadPayload, "request" | "eventId"> & { id: string; pageUrl?: string; stage?: LeadStage; stageAt?: string; /** Whether our CRM (hub.madvertlabs.com) has it. Absent: this form does not feed it. */ hub?: "pending" | "sent" };

const TIMEOUT_MS = 6000;

// The submission id comes from the browser, so the email is part of the key.
const leadId = (lead: Pick<LeadPayload, "eventId" | "contact">) => `${lead.eventId}:${lead.contact.email.trim().toLowerCase()}`;

/** Saves the lead and reports whether it worked. Saving the same submission again updates the same row. */
export async function saveLead({ request, eventId, ...lead }: LeadPayload): Promise<boolean> {
  if (dbDriver() === "unconfigured") {
    console.error("[leads] DATABASE_URL is not set; the lead was not stored");
    return false;
  }
  const row: SavedLead = { ...lead, id: leadId({ eventId, contact: lead.contact }), pageUrl: request.pageUrl, ...(feedsHub(lead) && { hub: "pending" as const }) };
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      db().put("leads", row),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("timed out")), TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch (e) {
    console.error("[leads] store failed:", e instanceof Error ? e.message : e);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Passes the lead on to our CRM. One that does not arrive stays "pending" and goes again with the daily job. */
export async function passToHub(lead: LeadPayload): Promise<boolean> {
  if (!feedsHub(lead)) return false;
  const id = leadId(lead);
  const ok = await sendToHub(lead, id);
  if (ok) await markSent(id).catch((e) => console.error("[hub] delivered, but not marked:", e instanceof Error ? e.message : e));
  return ok;
}
async function markSent(id: string) {
  if (dbDriver() === "unconfigured") return;
  const row = await db().get<SavedLead>("leads", id); // read again: someone may have set a stage meanwhile
  if (row) await db().put<SavedLead>("leads", { ...row, hub: "sent" });
}

const RESEND_DAYS = 30;
const RESEND_MAX = 10;
export async function resendToHub() {
  const now = Date.now();
  const age = (l: SavedLead) => now - Date.parse(l.submittedAt);
  // Younger ones may still be on their way.
  const waiting = (await listLeads()).filter((l) => l.hub === "pending" && feedsHub(l) && age(l) > 5 * 60_000 && age(l) < RESEND_DAYS * 86_400_000);
  let sent = 0, failed = 0;
  for (const l of waiting.slice(0, RESEND_MAX)) {
    if (failed === 2) break; // the hub is down: no use going on
    if (!(await sendToHub(l, l.id))) {
      failed++;
      continue;
    }
    await markSent(l.id);
    sent++;
  }
  return { waiting: waiting.length, sent };
}

export async function listLeads(): Promise<SavedLead[]> {
  if (dbDriver() === "unconfigured") return [];
  return (await db().find<SavedLead>("leads")).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
}

const KIND: Record<SavedLead["kind"], string> = { growth_brief: "Contact form", challenge: "Challenge", resource: "Guide or tool", booking: "Booking" };
const words = (s: string) => s.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

/** What the person filled in, for example "Solar application" or the name of the guide. */
export const leadSource = (l: SavedLead) => l.resource?.title ?? (l.intent ? words(l.intent) : l.service ? words(l.service) : KIND[l.kind]);

/** The answers, without the ones already shown in their own column. */
export function leadAnswers(l: SavedLead): [label: string, value: string][] {
  const shown = new Set([l.contact.business, l.contact.website, l.resource?.title]);
  const rows = Object.entries(l.answers).filter((e): e is [string, string] => Boolean(e[1]) && !shown.has(e[1]));
  if (l.attachmentUrl) rows.push(["attachment", l.attachmentUrl]);
  return rows.map(([k, v]) => [words(k), v]);
}

export const leadCampaign = (l: SavedLead) => [l.attribution.utm_source, l.attribution.utm_medium, l.attribution.utm_campaign].filter(Boolean).join(" / ") || "Direct";
