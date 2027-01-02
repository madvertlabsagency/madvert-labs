import { NextResponse } from "next/server";
import { resendToHub } from "@/leads/store";
import { safeEqual } from "@/onboarding/server/crypto";

export const maxDuration = 60;

/** Daily cron: leads our CRM (hub.madvertlabs.com) missed are sent again. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  if (!safeEqual(req.headers.get("authorization") ?? "", `Bearer ${secret}`)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const result = await resendToHub();
    console.info("[hub-sync]", JSON.stringify(result));
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    console.error("[hub-sync] failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "Sync failed" }, { status: 502 });
  }
}
