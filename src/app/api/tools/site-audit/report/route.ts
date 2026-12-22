import { NextResponse } from "next/server";
import { z } from "zod";
import { attributionSchema, guardSchema, resourceRequestFields } from "@/forms/schemas";
import { processLead, requestContext } from "@/integrations/leads";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import { spamCheck } from "@/integrations/spam";
import { AuditError, auditErrorMessage, auditPage, normaliseUrl } from "@/tools/site-audit/audit";
import { SITE_AUDIT_NAME, SITE_AUDIT_SOURCE } from "@/tools/site-audit/types";

export const maxDuration = 45;

const schema = resourceRequestFields.pick({ firstName: true, email: true }).extend({
  url: z.string().max(300),
  phone: z.string().trim().max(40).optional(),
  attribution: attributionSchema,
  eventId: z.string().max(80),
  ...guardSchema.shape,
});

const fail = (status: number, error: string, fields?: Record<string, string[]>) => NextResponse.json({ ok: false, error, fields }, { status });

/** Name + email → the full report, and the lead goes through the same pipeline as every other form. */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!(await rateLimit(`site-audit-report:${ip}`, 8, 600)).ok) return fail(429, "Too many requests. Please try again in a few minutes.");

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(422, "Please check the highlighted fields.", z.flattenError(parsed.error).fieldErrors as Record<string, string[]>);
  const data = parsed.data;
  const url = normaliseUrl(data.url);
  if (!url) return fail(422, "Please run the audit again.");

  const spam = await spamCheck(data, ip);
  if (spam) {
    console.warn("[site-audit] rejected as spam:", spam);
    return fail(400, "We could not confirm your request. Please try again.");
  }

  try {
    const report = await auditPage(url);
    const problems = report.checks.filter((c) => c.status !== "pass");
    processLead({
      kind: "resource",
      eventId: data.eventId,
      submittedAt: new Date().toISOString(),
      attribution: data.attribution,
      request: requestContext(req),
      contact: { name: data.firstName, email: data.email, phone: data.phone || undefined, website: report.url },
      answers: {
        lead_magnet: SITE_AUDIT_NAME,
        audit_score: String(report.score),
        audit_scores: report.groups.map((g) => `${g.label}: ${g.score}`).join(", "),
        audit_problems: problems.map((c) => c.title).join("; ").slice(0, 1500),
        audit_recommended: report.recommended.name,
      },
      resource: { slug: "free-seo-audit", title: SITE_AUDIT_NAME, gating: "email", sourceId: SITE_AUDIT_SOURCE, delivered: true },
      service: report.recommended.key,
    });
    return NextResponse.json({ ok: true, report }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof AuditError) return fail(422, auditErrorMessage(e));
    console.error("[site-audit] report failed:", e);
    return fail(500, "The report could not be opened. Please try again.");
  }
}
