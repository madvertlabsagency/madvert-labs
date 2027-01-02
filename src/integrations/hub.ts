import type { LeadPayload } from "./types";

/**
 * Madvert Hub (hub.madvertlabs.com), our own CRM. Each website form that feeds it has a form there, and that form's key.
 * The key lives in the Worker's settings (HUB_PATCHES_FORM_KEY). It can only add leads, never read them.
 *
 * The hub ignores questions its form does not have, and every answer is also in "message", so a renamed field loses nothing.
 */
const FORM_KEYS: Record<string, () => string | undefined> = {
  "custom-patches-application": () => process.env.HUB_PATCHES_FORM_KEY,
};
const DEFAULT_URL = "https://hub.madvertlabs.com";
const TIMEOUT_MS = 6000;
const PAUSES_MS = [0, 1000, 3000];

const formKey = (intent?: string) => (intent && Object.hasOwn(FORM_KEYS, intent) ? FORM_KEYS[intent]()?.trim() || undefined : undefined);
export const feedsHub = (lead: Pick<LeadPayload, "intent">) => Boolean(formKey(lead.intent));

const words = (s: string) => s.replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

/** `externalId` makes sending the same lead twice safe: the hub keeps the first. */
type HubLead = Pick<LeadPayload, "contact" | "answers" | "attribution" | "intent">;
export function hubBody(lead: HubLead, externalId: string) {
  const [firstName, ...rest] = (lead.contact.name ?? "").trim().split(/\s+/);
  const answers = Object.entries(lead.answers).filter((e): e is [string, string] => Boolean(e[1]));
  const a = lead.attribution;
  const message = [["Business", lead.contact.business], ["Website", lead.contact.website], ...answers.map(([k, v]) => [words(k), v])]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return {
    externalId,
    answers: {
      firstName,
      lastName: rest.join(" ") || undefined,
      email: lead.contact.email,
      phone: lead.contact.phone,
      message,
      "contact:business_name": lead.contact.business,
      "contact:website": lead.contact.website,
      ...Object.fromEntries(answers.map(([k, v]) => [`opportunity:${k}`, v])),
    } as Record<string, string | undefined>,
    touch: {
      source: a.utm_source,
      medium: a.utm_medium,
      campaign: a.utm_campaign,
      content: a.utm_content,
      term: a.utm_term,
      referrer: a.referrer,
      landing: a.landing_page,
      clickId: a.fbclid ?? a.gclid,
    },
  };
}

async function post(key: string, body: unknown): Promise<{ ok: boolean; status: number; error: string }> {
  const base = (process.env.HUB_URL || DEFAULT_URL).replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/api/forms/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    return { ok: res.ok && data.ok === true, status: res.status, error: data.error ?? "" };
  } catch (e) {
    return { ok: false, status: 0, error: e instanceof Error ? e.name : "network error" };
  }
}

/** Sends one lead, trying again when the hub is busy or down. Never throws. */
export async function sendToHub(lead: HubLead, externalId: string): Promise<boolean> {
  const key = formKey(lead.intent);
  if (!key) return false;
  let body = hubBody(lead, externalId);
  let last = { ok: false, status: 0, error: "" };
  for (const pause of PAUSES_MS) {
    if (pause) await new Promise((r) => setTimeout(r, pause));
    last = await post(key, body);
    if (last.ok) return true;
    // A field the hub does not accept must not cost the lead: send the basics, with all answers in the message.
    if (last.status === 422) {
      const { firstName, lastName, email, phone, message } = body.answers;
      body = { ...body, answers: { firstName, lastName, email, phone, message } };
    }
  }
  console.error(`[hub] lead not delivered: HTTP ${last.status} ${last.error}`);
  return false;
}
