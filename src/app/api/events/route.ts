import { after, NextResponse } from "next/server";
import { z } from "zod";
import { attributionSchema } from "@/forms/schemas";
import { getLeadMagnet } from "@/content/lead-magnets";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import { syncCrmToKlaviyo } from "@/integrations/klaviyo-sync";
import { dispatchEvent } from "@/integrations/webhooks";

let lastSync = 0;
/** A booking just happened: give the CRM a moment to save it, then stop the "book a call" emails. */
async function syncBooking() {
  if (Date.now() - lastSync < 60_000) return;
  lastSync = Date.now();
  await new Promise((r) => setTimeout(r, 8000));
  await syncCrmToKlaviyo({ days: 1 }).catch((e) => console.error("[events] klaviyo sync failed:", e instanceof Error ? e.message : e));
}

const schema = z.object({
  event: z.enum(["calendar_opened", "calendar_booked"]),
  leadMagnet: z.string().max(120).optional(),
  context: z.string().max(80).optional(),
  page: z.string().max(300).optional(),
  attribution: attributionSchema,
});

/** Funnel hooks from the browser (calendar opened / booked) forwarded to the configured CRM webhooks. */
export async function POST(req: Request) {
  const limit = await rateLimit(`events:${clientIp(req)}`, 30, 600);
  if (!limit.ok) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 422 });
  const d = parsed.data;
  const lm = d.leadMagnet ? getLeadMagnet(d.leadMagnet) : undefined;
  after(() =>
    dispatchEvent({
      event: `madvert.${d.event}`,
      occurred_at: new Date().toISOString(),
      page: d.page,
      context: d.context,
      lead_magnet: lm?.title,
      lead_source: lm?.sourceId,
      ...d.attribution,
    }),
  );
  if (d.event === "calendar_booked") after(syncBooking);
  return NextResponse.json({ ok: true });
}
