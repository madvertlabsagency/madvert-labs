import { NextResponse } from "next/server";
import { syncCrmToKlaviyo } from "@/integrations/klaviyo-sync";
import { safeEqual } from "@/onboarding/server/crypto";

export const maxDuration = 60;

/** Daily cron (vercel.json): calls booked, held, missed and won deals from the CRM to Klaviyo. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  if (!safeEqual(req.headers.get("authorization") ?? "", `Bearer ${secret}`)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const result = await syncCrmToKlaviyo();
    console.info("[klaviyo-sync]", JSON.stringify(result));
    return NextResponse.json(result, { status: result.ok ? 200 : 503 });
  } catch (e) {
    console.error("[klaviyo-sync] failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "Sync failed" }, { status: 502 });
  }
}
