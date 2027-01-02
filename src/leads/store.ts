import "server-only";
import type { LeadPayload } from "@/integrations/types";
import { db, dbDriver } from "@/onboarding/server/db";
import type { LeadStage } from "./stages";

/** Our own copy of every website lead, so none depends on an outside CRM. Read in Operations → Leads. */
export type SavedLead = Omit<LeadPayload, "request" | "eventId"> & { id: string; pageUrl?: string; stage?: LeadStage; stageAt?: string };

const TIMEOUT_MS = 6000;

/** Saves the lead and reports whether it worked. Saving the same submission again updates the same row. */
export async function saveLead({ request, eventId, ...lead }: LeadPayload): Promise<boolean> {
  if (dbDriver() === "unconfigured") {
    console.error("[leads] DATABASE_URL is not set; the lead was not stored");
    return false;
  }
  // The submission id comes from the browser, so the email is part of the key.
  const row: SavedLead = { ...lead, id: `${eventId}:${lead.contact.email.trim().toLowerCase()}`, pageUrl: request.pageUrl };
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
