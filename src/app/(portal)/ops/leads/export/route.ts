import { connection } from "next/server";
import { leadAnswers, leadCampaign, leadSource, listLeads } from "@/leads/store";
import { csvCell } from "@/lib/csv";
import { requireOps } from "@/onboarding/server/auth";
import { handle } from "@/onboarding/server/http";

const COLUMNS = ["Submitted (UTC)", "Name", "Email", "Phone", "Business", "Website", "Source", "Answers", "Campaign", "Landing page"];

export async function GET() {
  await connection();
  return handle(async () => {
    await requireOps();
    const rows = (await listLeads()).map((l) => [
      l.submittedAt,
      l.contact.name,
      l.contact.email,
      l.contact.phone,
      l.contact.business,
      l.contact.website,
      leadSource(l),
      leadAnswers(l).map(([k, v]) => `${k}: ${v}`).join("\n"),
      leadCampaign(l),
      l.attribution.landing_page,
    ]);
    const csv = [COLUMNS, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
    return new Response(`\uFEFF${csv}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="website-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "private, no-store",
      },
    });
  });
}
