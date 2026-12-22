import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import { office } from "@/lib/site";
import { groupLabels, type AuditGroup, type AuditReport, type CheckStatus } from "./types";

/** The branded audit report. Built in the visitor's browser and loaded only when they ask for it. */

const W = 595.28;
const H = 841.89;
const M = 48;
const NAVY = rgb(10 / 255, 15 / 255, 28 / 255);
const INK = rgb(0.1, 0.13, 0.2);
const MUTED = rgb(0.36, 0.42, 0.52);
const LINE = rgb(0.86, 0.91, 0.94);
const WHITE = rgb(1, 1, 1);
const BLUE = rgb(0, 0.42, 0.78);
const tone: Record<CheckStatus, RGB> = { fail: rgb(0.8, 0.15, 0.15), warn: rgb(0.68, 0.37, 0.02), pass: rgb(0.02, 0.5, 0.36) };
const statusText: Record<CheckStatus, string> = { fail: "FIX FIRST", warn: "IMPROVE", pass: "PASSED" };
const scoreTone = (n: number) => tone[n >= 80 ? "pass" : n >= 50 ? "warn" : "fail"];

/** The built-in PDF fonts only cover Latin text, so anything else is dropped instead of breaking the file. */
function latin(s: string) {
  const out = s.replace(/[^\x20-\x7E\u00A0-\u00FF–—‘’“”…•€™]/g, "").replace(/\s+/g, " ").trim();
  return out.replace(/“\s*”/g, "(text in another script)");
}

export async function auditPdf(report: AuditReport): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`Website audit: ${latin(report.host)}`);
  doc.setAuthor("Madvert Labs");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page!: PDFPage;
  let y = 0;

  const newPage = () => {
    page = doc.addPage([W, H]);
    y = H - M;
  };
  const wrap = (text: string, size: number, width: number, f: PDFFont) => {
    const lines: string[] = [];
    let line = "";
    for (let word of latin(text).split(" ")) {
      // Long addresses have no spaces, so they are cut to fit.
      while (f.widthOfTextAtSize(word, size) > width) {
        let n = word.length - 1;
        while (n > 1 && f.widthOfTextAtSize(word.slice(0, n), size) > width) n--;
        if (line) lines.push(line);
        line = "";
        lines.push(word.slice(0, n));
        word = word.slice(n);
      }
      const next = line ? `${line} ${word}` : word;
      if (line && f.widthOfTextAtSize(next, size) > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  };
  const draw = (lines: string[], x: number, size: number, f: PDFFont, color: RGB, leading: number) => {
    for (const l of lines) {
      page.drawText(l, { x, y, size, font: f, color });
      y -= leading;
    }
  };

  newPage();
  page.drawRectangle({ x: 0, y: H - 172, width: W, height: 172, color: NAVY });
  page.drawRectangle({ x: 0, y: H - 176, width: W, height: 4, color: rgb(0, 0.71, 1) });
  try {
    const res = await fetch("/brand/logo-dark.png");
    if (!res.ok) throw new Error("logo");
    const logo = await doc.embedPng(await res.arrayBuffer());
    const size = logo.scaleToFit(150, 44);
    page.drawImage(logo, { x: M, y: H - 40 - size.height, width: size.width, height: size.height });
  } catch {
    page.drawText("MADVERT LABS", { x: M, y: H - 64, size: 15, font: bold, color: WHITE });
  }
  page.drawText("SEO and AI Search Audit", { x: M, y: H - 122, size: 22, font: bold, color: WHITE });
  const date = new Date(report.checkedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  page.drawText(wrap(`${report.host}  |  ${date}`, 11, W - 2 * M, font)[0], { x: M, y: H - 146, size: 11, font, color: rgb(0.75, 0.8, 0.87) });

  // Scores
  y = H - 250;
  page.drawText(String(report.score), { x: M, y, size: 58, font: bold, color: scoreTone(report.score) });
  page.drawText("out of 100", { x: M, y: y - 18, size: 10, font, color: MUTED });
  report.groups.forEach((g, i) => {
    const gy = H - 210 - i * 30;
    page.drawText(g.label, { x: 210, y: gy, size: 10.5, font, color: INK });
    page.drawText(String(g.score), { x: W - M - bold.widthOfTextAtSize(String(g.score), 10.5), y: gy, size: 10.5, font: bold, color: INK });
    page.drawRectangle({ x: 210, y: gy - 9, width: W - M - 210, height: 4, color: LINE });
    if (g.score) page.drawRectangle({ x: 210, y: gy - 9, width: ((W - M - 210) * g.score) / 100, height: 4, color: scoreTone(g.score) });
  });
  y -= 56;

  const rank: Record<CheckStatus, number> = { fail: 0, warn: 1, pass: 2 };
  const col = M + 74;
  const width = W - M - col;
  for (const g of Object.keys(groupLabels) as AuditGroup[]) {
    if (y < 170) newPage();
    page.drawText(groupLabels[g], { x: M, y, size: 15, font: bold, color: NAVY });
    y -= 10;
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: LINE });
    y -= 20;
    for (const c of report.checks.filter((x) => x.group === g).sort((a, b) => rank[a.status] - rank[b.status])) {
      const title = wrap(c.title, 11, width, bold);
      const finding = wrap(c.finding, 9.5, width, font);
      const fix = c.fix ? wrap(`How to fix it: ${c.fix}`, 9.5, width, font) : [];
      const height = title.length * 14 + (finding.length + fix.length) * 13 + 12;
      if (y - height < 56) newPage();
      page.drawText(statusText[c.status], { x: M, y, size: 8, font: bold, color: tone[c.status] });
      draw(title, col, 11, bold, INK, 14);
      draw(finding, col, 9.5, font, MUTED, 13);
      draw(fix, col, 9.5, font, INK, 13);
      y -= 12;
    }
    y -= 10;
  }

  // Next step
  const reason = wrap(`${report.recommended.reason} Bring this report to a free strategy call and we will go through what to fix first.`, 10.5, W - 2 * M - 40, font);
  const boxHeight = 92 + reason.length * 15;
  if (y - boxHeight < 56) newPage();
  page.drawRectangle({ x: M, y: y - boxHeight, width: W - 2 * M, height: boxHeight, color: NAVY });
  y -= 30;
  page.drawText(`Where to start: ${report.recommended.name}`, { x: M + 20, y, size: 14, font: bold, color: WHITE });
  y -= 22;
  draw(reason, M + 20, 10.5, font, rgb(0.8, 0.85, 0.91), 15);
  y -= 8;
  page.drawText("Book a call: madvertlabs.com/contact", { x: M + 20, y, size: 10.5, font: bold, color: rgb(0.25, 0.83, 1) });
  page.drawText(latin(`WhatsApp: ${office.phone}`), { x: M + 270, y, size: 10.5, font: bold, color: rgb(0.25, 0.83, 1) });

  const pages = doc.getPages();
  pages.forEach((p, i) => {
    p.drawText("Madvert Labs  |  madvertlabs.com  |  One page checked, as delivered to a crawler without JavaScript", { x: M, y: 26, size: 8, font, color: MUTED });
    const n = `${i + 1} / ${pages.length}`;
    p.drawText(n, { x: W - M - font.widthOfTextAtSize(n, 8), y: 26, size: 8, font, color: BLUE });
  });
  return doc.save();
}
