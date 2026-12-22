import { colors, H, M, ReportPdf, W } from "../pdf-kit";
import { groupLabels, type AuditGroup, type AuditReport, type CheckStatus } from "./types";

const tone = { fail: colors.bad, warn: colors.mid, pass: colors.good };
const statusText: Record<CheckStatus, string> = { fail: "FIX FIRST", warn: "IMPROVE", pass: "PASSED" };
const scoreTone = (n: number) => tone[n >= 80 ? "pass" : n >= 50 ? "warn" : "fail"];

export async function auditPdf(report: AuditReport): Promise<Uint8Array> {
  const r = await ReportPdf.create("SEO and AI Search Audit", report.host, report.checkedAt);

  r.y = H - 250;
  r.page.drawText(String(report.score), { x: M, y: r.y, size: 58, font: r.bold, color: scoreTone(report.score) });
  r.page.drawText("out of 100", { x: M, y: r.y - 18, size: 10, font: r.font, color: colors.muted });
  report.groups.forEach((g, i) => {
    const y = H - 210 - i * 30;
    const score = String(g.score);
    r.page.drawText(g.label, { x: 210, y, size: 10.5, font: r.font, color: colors.ink });
    r.page.drawText(score, { x: W - M - r.bold.widthOfTextAtSize(score, 10.5), y, size: 10.5, font: r.bold, color: colors.ink });
    r.page.drawRectangle({ x: 210, y: y - 9, width: W - M - 210, height: 4, color: colors.line });
    if (g.score) r.page.drawRectangle({ x: 210, y: y - 9, width: ((W - M - 210) * g.score) / 100, height: 4, color: scoreTone(g.score) });
  });
  r.y -= 56;

  const rank: Record<CheckStatus, number> = { fail: 0, warn: 1, pass: 2 };
  const col = M + 74;
  const width = W - M - col;
  for (const g of Object.keys(groupLabels) as AuditGroup[]) {
    r.heading(groupLabels[g]);
    for (const c of report.checks.filter((x) => x.group === g).sort((a, b) => rank[a.status] - rank[b.status])) {
      const title = r.wrap(c.title, 11, width, r.bold);
      const finding = r.wrap(c.finding, 9.5, width);
      const fix = c.fix ? r.wrap(`How to fix it: ${c.fix}`, 9.5, width) : [];
      r.ensure(title.length * 14 + (finding.length + fix.length) * 13 + 12);
      r.page.drawText(statusText[c.status], { x: M, y: r.y, size: 8, font: r.bold, color: tone[c.status] });
      r.draw(title, col, 11, r.bold, colors.ink, 14);
      r.draw(finding, col, 9.5, r.font, colors.muted, 13);
      r.draw(fix, col, 9.5, r.font, colors.ink, 13);
      r.y -= 12;
    }
    r.y -= 10;
  }

  return r.finish(
    { title: `Where to start: ${report.recommended.name}`, text: `${report.recommended.reason} Bring this report to a free strategy call and we will go through what to fix first.` },
    "One page checked, as delivered to a crawler without JavaScript",
  );
}
