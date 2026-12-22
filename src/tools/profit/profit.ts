/**
 * Profit margin and ROAS maths. Pure and framework-free. Everything is worked out per order placed,
 * because that is what ad platforms count: a returned or refused order still shows as revenue there.
 */

export const PROFIT_PATH = "/tools/profit-margin-roas-calculator";
export const PROFIT_NAME = "Profit Margin and ROAS Calculator";
export const PROFIT_SOURCE = "tool_profit_roas";

export const profitCurrencies = [
  { code: "PKR", prefix: "PKR " },
  { code: "USD", prefix: "$" },
  { code: "INR", prefix: "INR " },
  { code: "AED", prefix: "AED " },
  { code: "GBP", prefix: "£" },
  { code: "EUR", prefix: "€" },
] as const;
export type ProfitCurrency = (typeof profitCurrencies)[number]["code"];

export const profitFields = ["price", "cost", "shipping", "fee", "returns", "returnCost", "spend", "revenue"] as const;
export type ProfitField = (typeof profitFields)[number];
export type ProfitInput = Record<ProfitField, string>;
export type ProfitValues = Record<ProfitField, number>;

const required: ProfitField[] = ["price", "cost"];
const percent: ProfitField[] = ["fee", "returns"];

export function parseProfit(input: ProfitInput): { values: ProfitValues | null; errors: Partial<Record<ProfitField, string>> } {
  const errors: Partial<Record<ProfitField, string>> = {};
  const values = {} as ProfitValues;
  let complete = true;
  for (const f of profitFields) {
    const raw = input[f].replace(/[\s,]/g, "");
    if (!raw) {
      values[f] = 0;
      if (required.includes(f)) complete = false;
      continue;
    }
    const n = Number(raw);
    if (!/^\d*\.?\d+$|^\d+\.$/.test(raw) || !Number.isFinite(n) || n > 1e12) errors[f] = "Enter a positive number using digits only.";
    else if (percent.includes(f) && n > 100) errors[f] = "Enter a percentage from 0 to 100.";
    else if (f === "price" && n === 0) errors[f] = "The selling price must be more than zero.";
    values[f] = n;
  }
  return { values: complete && !Object.keys(errors).length ? values : null, errors };
}

export type ProfitResult = {
  /** (price − product cost) ÷ price. */
  grossMargin: number;
  /** (price − product cost) ÷ product cost; null when the cost is zero. */
  markup: number | null;
  /** What is left per order placed, before ads. Also the most an order can cost in ads without a loss. */
  contribution: number;
  contributionMargin: number;
  /** null when an order loses money before any advertising, so no ROAS can break even. */
  breakEvenRoas: number | null;
  /** ROAS needed to keep 10% of order value as profit after ads; null when that is out of reach. */
  targetRoas: number | null;
  /** Only when both ad spend and ad revenue are given. */
  ads: { roas: number; orders: number; profit: number } | null;
};

export const TARGET_PROFIT = 0.1;

export function calculateProfit(v: ProfitValues): ProfitResult {
  const kept = 1 - v.returns / 100;
  // A returned order brings no revenue; the product goes back to stock, but delivery both ways is lost.
  const contribution = kept * (v.price - v.cost - (v.price * v.fee) / 100) - v.shipping - (1 - kept) * v.returnCost;
  const spare = contribution - TARGET_PROFIT * v.price;
  const orders = v.revenue / v.price;
  return {
    grossMargin: (v.price - v.cost) / v.price,
    markup: v.cost > 0 ? (v.price - v.cost) / v.cost : null,
    contribution,
    contributionMargin: contribution / v.price,
    breakEvenRoas: contribution > 0 ? v.price / contribution : null,
    targetRoas: spare > 0 ? v.price / spare : null,
    ads: v.spend > 0 && v.revenue > 0 ? { roas: v.revenue / v.spend, orders, profit: orders * contribution - v.spend } : null,
  };
}

export type Scenario = { id: string; label: string; contribution: number; breakEvenRoas: number | null; gain: number };

/** The same order with one thing improved, best first. Shown in the full report. */
export function scenarios(v: ProfitValues): Scenario[] {
  const base = calculateProfit(v).contribution;
  const options: [string, string, Partial<ProfitValues>, boolean][] = [
    ["price", "Raise the price by 5%", { price: v.price * 1.05 }, true],
    ["cost", "Cut product cost by 5%", { cost: v.cost * 0.95 }, v.cost > 0],
    ["shipping", "Cut delivery cost by 10%", { shipping: v.shipping * 0.9, returnCost: v.returnCost * 0.9 }, v.shipping + v.returnCost > 0],
    ["returns", "Cut returns by a quarter", { returns: v.returns * 0.75 }, v.returns > 0],
    // Two units in one parcel: delivery is paid once.
    ["bundle", "Sell two units per order", { price: v.price * 2, cost: v.cost * 2 }, true],
  ];
  return options
    .filter(([, , , applies]) => applies)
    .map(([id, label, change]) => {
      const r = calculateProfit({ ...v, ...change });
      return { id, label, contribution: r.contribution, breakEvenRoas: r.breakEvenRoas, gain: r.contribution - base };
    })
    .sort((a, b) => b.gain - a.gain);
}

/** Profit per order at common ROAS levels. */
export const roasLevels = [1.5, 2, 2.5, 3, 4, 5, 6];
export const profitAtRoas = (v: ProfitValues, roas: number) => calculateProfit(v).contribution - v.price / roas;

export function recommend(v: ProfitValues, r: ProfitResult) {
  if (r.breakEvenRoas === null) return { key: "digital-marketing", name: "Full Stack Digital Marketing", path: "/services/digital-marketing", reason: "Each order loses money before advertising, so the offer and price need work before more ad spend." };
  if (r.ads && r.ads.profit < 0) return { key: "meta-ads", name: "Meta Ads", path: "/services/meta-ads", reason: "Your ads bring in less than they need to break even, so the campaigns, creative and targeting need attention first." };
  if (v.returns >= 15) return { key: "automation-revenue-systems", name: "CRM and Automation", path: "/services/automation-revenue-systems", reason: "Returned and refused orders are taking a large share of your profit. Order confirmation and follow-up on WhatsApp can reduce them." };
  if (r.breakEvenRoas > 3) return { key: "conversion", name: "Landing pages and conversion", path: "/services/conversion", reason: "Your margin leaves little room for ad cost, so larger orders and a better conversion rate matter more than extra traffic." };
  return { key: "performance-marketing", name: "Performance Marketing", path: "/services/performance-marketing", reason: "Your margin leaves room to advertise profitably, so the next step is to grow spend while staying above your break-even ROAS." };
}

export const formatMoney = (n: number, currency: ProfitCurrency) => {
  const prefix = profitCurrencies.find((c) => c.code === currency)!.prefix;
  const rounded = Math.round((Math.abs(n) + Number.EPSILON) * 100) / 100;
  return `${n < 0 && rounded > 0 ? "-" : ""}${prefix}${rounded.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
export const formatPercent = (n: number) => `${(n * 100).toFixed(1)}%`;
/** Rounded up, so a displayed break-even never sits just below the real one. */
export const formatRoas = (n: number | null) => (n === null ? "Not reachable" : `${(Math.ceil(n * 100 - 1e-6) / 100).toFixed(2)}x`);
