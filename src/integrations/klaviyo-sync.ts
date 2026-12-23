import "server-only";
import { ghl, ghlConfig, type GhlConfig } from "./ghl";
import { industryFromTags, KLAVIYO_METRICS, klaviyoReady, trackKlaviyo, type KlaviyoEvent } from "./klaviyo";

/**
 * Tells Klaviyo what happened after the form: call booked, call held, call missed, became a client.
 * The CRM (GoHighLevel) is the source. The email flows start and stop on these events.
 *
 * A call counts as held only when someone marks the appointment "Showed" in the CRM, so nobody who
 * missed the call is thanked for it.
 */

const DAY = 86_400_000;
/** Older calls and bookings are skipped, so a first run never emails people about last month's meeting. */
const FRESH_DAYS = 7;
const CONTACT_DAYS = 45;
const PAGE = 100;
const MAX_PAGES = 5;
const BATCH = 5;

type Contact = { id: string; email?: string; firstName?: string; lastName?: string; contactName?: string; companyName?: string; tags?: string[] };
export type Appointment = { id: string; appointmentStatus?: string; appoinmentStatus?: string; status?: string; startTime?: string; dateAdded?: string };
type Won = { id: string; contactId?: string; contact?: { id?: string; email?: string; name?: string } };

const ts = (v?: string) => (v ? new Date(v.includes("T") ? v : `${v.replace(" ", "T")}Z`).getTime() : NaN);

/** Which events one appointment produces. Pure, so the rules are easy to check. */
export function appointmentEvents(a: Appointment, now: number): { metric: string; uniqueId: string }[] {
  const status = (a.appointmentStatus ?? a.appoinmentStatus ?? a.status ?? "").toLowerCase().replace(/[\s_-]/g, "");
  const fresh = (v?: string) => {
    const t = ts(v);
    return Number.isFinite(t) && now - t < FRESH_DAYS * DAY;
  };
  const out: { metric: string; uniqueId: string }[] = [];
  if (!["cancelled", "canceled", "invalid"].includes(status) && (fresh(a.dateAdded) || fresh(a.startTime))) {
    out.push({ metric: KLAVIYO_METRICS.callBooked, uniqueId: `booked-${a.id}` });
  }
  // One extra day of slack because the CRM returns local times without a zone.
  if (fresh(a.startTime) && ts(a.startTime) < now + DAY) {
    if (status === "showed") out.push({ metric: KLAVIYO_METRICS.callCompleted, uniqueId: `showed-${a.id}` });
    if (status === "noshow") out.push({ metric: KLAVIYO_METRICS.callMissed, uniqueId: `noshow-${a.id}` });
  }
  return out;
}

async function recentContacts(cfg: GhlConfig, sinceMs: number) {
  const all: Contact[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await ghl<{ contacts?: Contact[] }>(cfg, "contact_search", "POST", "/contacts/search", {
      locationId: cfg.locationId,
      page,
      pageLimit: PAGE,
      filters: [{ field: "dateUpdated", operator: "range", value: { gte: new Date(sinceMs).toISOString() } }],
      sort: [{ field: "dateUpdated", direction: "desc" }],
    });
    const rows = res.contacts ?? [];
    all.push(...rows);
    if (rows.length < PAGE) return all;
  }
  console.warn(`[klaviyo-sync] stopped at ${all.length} contacts; older ones were not checked`);
  return all;
}

async function wonOpportunities(cfg: GhlConfig) {
  const q = new URLSearchParams({ location_id: cfg.locationId, status: "won", limit: String(PAGE) });
  const res = await ghl<{ opportunities?: Won[] }>(cfg, "won_search", "GET", `/opportunities/search?${q}`);
  return res.opportunities ?? [];
}

/**
 * Klaviyo creates a metric the first time this site's own key sends it, and a flow can only listen to a
 * metric that exists. One event of each kind on an internal test profile keeps them all available.
 * The fixed uniqueId means Klaviyo records it once. "Became Client" goes first, so no flow writes to it.
 */
async function ensureMetrics() {
  const { client, ...rest } = KLAVIYO_METRICS;
  for (const metric of [client, ...Object.values(rest)]) {
    await trackKlaviyo({ metric, uniqueId: `setup-${metric}`, email: "info+klaviyotest@madvertlabs.com", industry: "Interior design", properties: { setup: "true" } });
  }
}

export async function syncCrmToKlaviyo({ days = CONTACT_DAYS }: { days?: number } = {}) {
  if (!klaviyoReady()) return { ok: false as const, reason: "KLAVIYO_PRIVATE_KEY is not configured" };
  await ensureMetrics().catch((err) => console.error("[klaviyo-sync]", err instanceof Error ? err.message : err));
  const cfg = ghlConfig();
  if (!cfg.ok) return { ok: false as const, reason: `CRM is not configured: ${cfg.missing.join(", ")}` };

  const now = Date.now();
  const [contacts, won] = await Promise.all([recentContacts(cfg.config, now - days * DAY), wonOpportunities(cfg.config)]);
  const clientIds = new Set(won.map((w) => w.contactId ?? w.contact?.id).filter(Boolean));
  const counts: Record<string, number> = {};
  let failed = 0;

  const send = async (e: KlaviyoEvent) => {
    try {
      await trackKlaviyo(e);
      counts[e.metric] = (counts[e.metric] ?? 0) + 1;
    } catch (err) {
      failed++;
      console.error("[klaviyo-sync]", err instanceof Error ? err.message : err);
    }
  };

  // Clients first: this event is what stops the sales emails.
  for (const w of won) {
    if (w.contact?.email) await send({ metric: KLAVIYO_METRICS.client, uniqueId: `won-${w.id}`, email: w.contact.email, name: w.contact.name });
  }

  const people = contacts.filter((c) => c.email && !clientIds.has(c.id));
  for (let i = 0; i < people.length; i += BATCH) {
    await Promise.all(
      people.slice(i, i + BATCH).map(async (c) => {
        try {
          const res = await ghl<{ events?: Appointment[] }>(cfg.config, "appointments", "GET", `/contacts/${encodeURIComponent(c.id)}/appointments`);
          const name = [c.firstName, c.lastName].filter(Boolean).join(" ") || c.contactName;
          for (const a of res.events ?? []) {
            for (const ev of appointmentEvents(a, now)) await send({ ...ev, email: c.email!, name, organization: c.companyName, industry: industryFromTags(c.tags) });
          }
        } catch (err) {
          failed++;
          console.error("[klaviyo-sync]", err instanceof Error ? err.message : err);
        }
      }),
    );
  }
  return { ok: true as const, contacts: people.length, sent: counts, failed };
}
