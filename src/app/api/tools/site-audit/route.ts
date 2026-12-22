import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import { AuditError, auditErrorMessage, auditPage, normaliseUrl, toPreview } from "@/tools/site-audit/audit";

export const maxDuration = 45;

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

/** Runs the audit and returns the free part: scores, the three biggest leaks and the titles of the rest. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { url?: unknown } | null;
  const url = typeof body?.url === "string" ? normaliseUrl(body.url) : null;
  if (!url) return fail(422, "Enter a website address, for example yourbusiness.com.");

  // Limited per visitor, and per website so the tool cannot be used to flood someone else's server.
  const byVisitor = await rateLimit(`site-audit:${clientIp(req)}`, 8, 600);
  const bySite = byVisitor.ok ? await rateLimit(`site-audit-host:${new URL(url).hostname}`, 20, 600) : byVisitor;
  if (!byVisitor.ok || !bySite.ok) return fail(429, "Too many audits in a short time. Please try again in a few minutes.");

  try {
    return NextResponse.json({ ok: true, preview: toPreview(await auditPage(url)) }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof AuditError) return fail(422, auditErrorMessage(e));
    console.error("[site-audit] failed:", e);
    return fail(500, "The audit could not finish. Please try again.");
  }
}
