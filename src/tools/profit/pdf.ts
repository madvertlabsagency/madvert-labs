import { colors, M, ReportPdf, W } from "../pdf-kit";
import { calculateProfit, formatMoney, formatPercent, formatRoas, profitAtRoas, recommend, roasLevels, scenarios, type ProfitCurrency, type ProfitValues } from "./profit";

export async function profitPdf(v: ProfitValues, currency: ProfitCurrency): Promise<Uint8Array> {
  const money = (n: number) => formatMoney(n, currency);
  const r = calculateProfit(v);
  const service = recommend(v, r);
  const doc = await ReportPdf.create("Profit Margin and ROAS Report", `Selling price ${money(v.price)}`, new Date().toISOString());

  const row = (label: string, value: string, strong = false) => {
    doc.ensure(22);
    doc.draw([label], M, 10.5, strong ? doc.bold : doc.font, colors.ink, 0);
    doc.right(value, W - M, 10.5, doc.bold);
    doc.y -= 20;
  };

  doc.heading("Your numbers");
  row("Break-even ROAS", formatRoas(r.breakEvenRoas), true);
  row("ROAS for 10% profit after ads", formatRoas(r.targetRoas), true);
  row("Most you can pay in ads per order", r.contribution > 0 ? money(r.contribution) : "Nothing: the order loses money");
  row("Left per order before ads", `${money(r.contribution)} (${formatPercent(r.contributionMargin)})`);
  row("Gross profit margin", formatPercent(r.grossMargin));
  if (r.markup !== null) row("Markup on product cost", formatPercent(r.markup));
  if (r.ads) {
    row("Your current ROAS", `${r.ads.roas.toFixed(2)}x`);
    row("Profit after ads for the period", money(r.ads.profit));
  }
  doc.y -= 14;

  const table = (head: [string, string, string], rows: [string, string, string, boolean?][]) => {
    const line = (cells: [string, string, string], f = doc.font, color = colors.ink) => {
      doc.draw([cells[0]], M, 10, f, color, 0);
      doc.right(cells[1], W - M - 150, 10, f, color);
      doc.right(cells[2], W - M, 10, f, color);
      doc.y -= 19;
    };
    line(head, doc.bold, colors.muted);
    for (const [a, b, c, bad] of rows) {
      doc.ensure(20);
      line([a, b, c], doc.font, bad ? colors.bad : colors.ink);
    }
    doc.y -= 14;
  };

  doc.heading("What improves your profit most");
  table(["Change", "Left per order before ads", "Break-even ROAS"], scenarios(v).map((s) => [s.label, money(s.contribution), formatRoas(s.breakEvenRoas)]));

  doc.heading("Profit per order at each ROAS");
  table(["ROAS in the ad account", "Ad cost per order", "Profit per order"], roasLevels.map((x) => [`${x.toFixed(1)}x`, money(v.price / x), money(profitAtRoas(v, x)), profitAtRoas(v, x) < 0]));

  doc.heading("Figures used");
  row("Selling price", money(v.price));
  row("Product cost", money(v.cost));
  row("Delivery and packaging per order", money(v.shipping));
  row("Payment or marketplace fee", `${v.fee}%`);
  row("Returned or refused orders", `${v.returns}%`);
  row("Cost of each return", money(v.returnCost));
  doc.y -= 10;

  return doc.finish({ title: `Where to start: ${service.name}`, text: `${service.reason} Bring this report to a free strategy call and we will go through your numbers.` }, "Based only on the figures you entered. Excludes tax and fixed costs");
}
