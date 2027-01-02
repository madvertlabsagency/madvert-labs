/** What happened after the form. The team sets it in Operations → Leads; Klaviyo starts and stops emails on it. */
export const LEAD_STAGES = {
  booked: { label: "Call booked", effect: "Stops the “book a call” emails. Patches leads get three emails to prepare for the call." },
  attended: { label: "Attended", effect: "Stops the “book a call” emails and starts the after-meeting emails." },
  missed: { label: "No show", effect: "Records a missed call in Klaviyo. Patches leads get the no-show emails." },
  client: { label: "Client", effect: "Stops every sales email." },
} as const;

export type LeadStage = keyof typeof LEAD_STAGES;

export const isLeadStage = (v: unknown): v is LeadStage => typeof v === "string" && Object.hasOwn(LEAD_STAGES, v);
