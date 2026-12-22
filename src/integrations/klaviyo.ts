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

export type KlaviyoEvent = {
  metric: string;
  /** Klaviyo keeps only the first event per profile, metric and uniqueId, so repeats are harmless. */
  uniqueId: string;
  email: string;
  name?: string;
  organization?: string;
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
          properties: e.properties ?? {},
          metric: { data: { type: "metric", attributes: { name: e.metric } } },
          profile: {
            data: {
              type: "profile",
              attributes: {
                email: e.email.trim().toLowerCase(),
                first_name: first || undefined,
                last_name: rest.join(" ") || undefined,
                organization: e.organization || undefined,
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
    properties: {
      form: lead.kind,
      service: lead.service,
      resource: lead.resource?.title,
      utm_source: lead.attribution.utm_source,
      utm_campaign: lead.attribution.utm_campaign,
    },
  });
}
