import "server-only";
import { klaviyoPublic } from "@/lib/klaviyo";
import type { LeadPayload } from "./types";

const TIMEOUT_MS = 6000;

/** Metric names the Klaviyo flows listen to. Renaming one here disconnects its flow. */
export const KLAVIYO_METRICS = {
  lead: "Lead Form Submitted",
  patches: "Patch Application Submitted",
  resource: "Resource Requested",
  callBooked: "Call Booked",
  callCompleted: "Call Completed",
  callMissed: "Call Missed",
  client: "Became Client",
} as const;

/** The email flows and segments filter on these exact words. */
export type Industry = "Custom patches" | "Interior design" | "Solar" | "Real estate";

const industryByTag: [prefix: string, industry: Industry][] = [
  ["custom-patches", "Custom patches"],
  ["patches", "Custom patches"],
  ["interior-design", "Interior design"],
  ["solar", "Solar"],
];
const industryByPath: [path: string, industry: Industry][] = [
  ["/custom-patches", "Custom patches"],
  ["/interior-design", "Interior design"],
  ["/solar-leads", "Solar"],
  ["/industries/solar-energy", "Solar"],
  ["/industries/real-estate", "Real estate"],
];

/** Reads the industry from CRM tags. Unknown stays undefined, so a known value is never overwritten. */
export function industryFromTags(tags: string[] = []): Industry | undefined {
  const names = tags.map((t) => t.toLowerCase().trim().replace(/[\s_]+/g, "-"));
  return industryByTag.find(([prefix]) => names.some((t) => t.startsWith(prefix)))?.[1];
}

/** The page's own form decides first, then the industry page the visitor arrived on. */
export function industryFromLead(lead: Pick<LeadPayload, "service" | "attribution">): Industry | undefined {
  const fromForm = industryFromTags(lead.service ? [lead.service] : []);
  if (fromForm) return fromForm;
  const landing = (lead.attribution.landing_page ?? "").replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0];
  return industryByPath.find(([path]) => landing === path || landing.startsWith(`${path}/`))?.[1];
}

export type KlaviyoEvent = {
  metric: string;
  /** Klaviyo keeps only the first event per profile, metric and uniqueId, so repeats are harmless. */
  uniqueId: string;
  email: string;
  name?: string;
  organization?: string;
  industry?: Industry;
  properties?: Record<string, string | undefined>;
};

export const klaviyoReady = () => Boolean(process.env.KLAVIYO_PRIVATE_KEY);

/** Records one event on a profile. Does nothing until KLAVIYO_PRIVATE_KEY (events:write, profiles:write) is set. */
export async function trackKlaviyo(e: KlaviyoEvent) {
  const key = process.env.KLAVIYO_PRIVATE_KEY;
  if (!key) return;
  const [first, ...rest] = (e.name ?? "").trim().split(/\s+/);
  const res = await fetch("https://a.klaviyo.com/api/events", {
    method: "POST",
    headers: {
      Authorization: `Klaviyo-API-Key ${key}`,
      revision: klaviyoPublic.revision,
      Accept: "application/vnd.api+json",
      "Content-Type": "application/vnd.api+json",
    },
    body: JSON.stringify({
      data: {
        type: "event",
        attributes: {
          unique_id: e.uniqueId,
          properties: { ...e.properties, industry: e.industry },
          metric: { data: { type: "metric", attributes: { name: e.metric } } },
          profile: {
            data: {
              type: "profile",
              attributes: {
                email: e.email.trim().toLowerCase(),
                first_name: first || undefined,
                last_name: rest.join(" ") || undefined,
                organization: e.organization || undefined,
                properties: e.industry ? { industry: e.industry } : undefined,
              },
            },
          },
        },
      },
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Klaviyo "${e.metric}" responded ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
}

/** A website form submission. Only what the emails need is sent; the full answers stay in the CRM. */
export async function sendKlaviyoLead(lead: LeadPayload) {
  if (lead.kind === "booking") return;
  const metric =
    lead.kind === "resource" ? KLAVIYO_METRICS.resource : lead.service === "custom-patches" ? KLAVIYO_METRICS.patches : KLAVIYO_METRICS.lead;
  await trackKlaviyo({
    metric,
    uniqueId: lead.eventId,
    email: lead.contact.email,
    name: lead.contact.name,
    organization: lead.contact.business,
    industry: industryFromLead(lead),
    properties: {
      form: lead.kind,
      service: lead.service,
      resource: lead.resource?.title,
      utm_source: lead.attribution.utm_source,
      utm_campaign: lead.attribution.utm_campaign,
    },
  });
}
