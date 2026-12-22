import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import { office } from "@/lib/site";

/** Branded A4 report shared by the free tools. Built in the visitor's browser and loaded only on demand. */

export const W = 595.28;
export const H = 841.89;
export const M = 48;
export const colors = {
  navy: rgb(10 / 255, 15 / 255, 28 / 255),
  ink: rgb(0.1, 0.13, 0.2),
  muted: rgb(0.36, 0.42, 0.52),
  line: rgb(0.86, 0.91, 0.94),
  white: rgb(1, 1, 1),
  blue: rgb(0, 0.42, 0.78),
  bad: rgb(0.8, 0.15, 0.15),
  mid: rgb(0.68, 0.37, 0.02),
  good: rgb(0.02, 0.5, 0.36),
};

/** The built-in PDF fonts only cover Latin text, so anything else is dropped instead of breaking the file. */
export function latin(s: string) {
  const out = s.replace(/[^\x20-\x7E\u00A0-\u00FF–—‘’“”…•€™]/g, "").replace(/\s+/g, " ").trim();
  return out.replace(/“\s*”/g, "(text in another script)");
}

export class ReportPdf {
  page!: PDFPage;
  y = 0;
  private constructor(
    readonly doc: PDFDocument,
    readonly font: PDFFont,
    readonly bold: PDFFont,
  ) {}

  /** First page with the logo band; `y` starts below it. */
  static async create(title: string, subtitle: string, isoDate: string) {
    const doc = await PDFDocument.create();
    doc.setTitle(latin(`${title}: ${subtitle}`));
    doc.setAuthor("Madvert Labs");
    const r = new ReportPdf(doc, await doc.embedFont(StandardFonts.Helvetica), await doc.embedFont(StandardFonts.HelveticaBold));
    r.newPage();
    r.page.drawRectangle({ x: 0, y: H - 172, width: W, height: 172, color: colors.navy });
    r.page.drawRectangle({ x: 0, y: H - 176, width: W, height: 4, color: rgb(0, 0.71, 1) });
    try {
      const res = await fetch("/brand/logo-dark.png");
      if (!res.ok) throw new Error("logo");
      const logo = await doc.embedPng(await res.arrayBuffer());
      const size = logo.scaleToFit(150, 44);
      r.page.drawImage(logo, { x: M, y: H - 40 - size.height, width: size.width, height: size.height });
    } catch {
      r.page.drawText("MADVERT LABS", { x: M, y: H - 64, size: 15, font: r.bold, color: colors.white });
    }
    r.page.drawText(title, { x: M, y: H - 122, size: 22, font: r.bold, color: colors.white });
    const date = new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    r.page.drawText(r.wrap(`${subtitle}  |  ${date}`, 11, W - 2 * M)[0], { x: M, y: H - 146, size: 11, font: r.font, color: rgb(0.75, 0.8, 0.87) });
    r.y = H - 212;
    return r;
  }

  newPage() {
    this.page = this.doc.addPage([W, H]);
    this.y = H - M;
  }
  /** Starts a new page unless `height` still fits above the footer. */
  ensure(height: number) {
    if (this.y - height < 56) this.newPage();
  }
  wrap(text: string, size: number, width: number, f = this.font) {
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
  }
  draw(lines: string[], x: number, size: number, f: PDFFont, color: RGB, leading: number) {
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y, size, font: f, color });
      this.y -= leading;
    }
  }
  right(text: string, x: number, size: number, f = this.font, color: RGB = colors.ink) {
    const t = latin(text);
    this.page.drawText(t, { x: x - f.widthOfTextAtSize(t, size), y: this.y, size, font: f, color });
  }
  heading(text: string) {
    this.ensure(114);
    this.page.drawText(latin(text), { x: M, y: this.y, size: 15, font: this.bold, color: colors.navy });
    this.y -= 10;
    this.page.drawLine({ start: { x: M, y: this.y }, end: { x: W - M, y: this.y }, thickness: 0.8, color: colors.line });
    this.y -= 20;
  }

  /** Closing box with the recommended service and contact details, then page footers. */
  async finish(next: { title: string; text: string }, footer: string) {
    const lines = this.wrap(next.text, 10.5, W - 2 * M - 40);
    const height = 92 + lines.length * 15;
    this.ensure(height);
    this.page.drawRectangle({ x: M, y: this.y - height, width: W - 2 * M, height, color: colors.navy });
    this.y -= 30;
    this.page.drawText(latin(next.title), { x: M + 20, y: this.y, size: 14, font: this.bold, color: colors.white });
    this.y -= 22;
    this.draw(lines, M + 20, 10.5, this.font, rgb(0.8, 0.85, 0.91), 15);
    this.y -= 8;
    const bright = rgb(0.25, 0.83, 1);
    this.page.drawText("Book a call: madvertlabs.com/contact", { x: M + 20, y: this.y, size: 10.5, font: this.bold, color: bright });
    this.page.drawText(latin(`WhatsApp: ${office.phone}`), { x: M + 270, y: this.y, size: 10.5, font: this.bold, color: bright });
    const pages = this.doc.getPages();
    pages.forEach((p, i) => {
      p.drawText(latin(`Madvert Labs  |  madvertlabs.com  |  ${footer}`), { x: M, y: 26, size: 8, font: this.font, color: colors.muted });
      const n = `${i + 1} / ${pages.length}`;
      p.drawText(n, { x: W - M - this.font.widthOfTextAtSize(n, 8), y: 26, size: 8, font: this.font, color: colors.blue });
    });
    return this.doc.save();
  }
}

/** Saves a finished PDF from the browser. */
export function savePdf(bytes: Uint8Array, filename: string) {
  const href = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 60_000);
}
