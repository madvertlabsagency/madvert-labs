import { NextResponse } from "next/server";
import { z } from "zod";
import { attributionSchema, guardSchema, resourceRequestFields } from "@/forms/schemas";
import { processLead, requestContext } from "@/integrations/leads";
import { clientIp, rateLimit } from "@/integrations/rate-limit";
import { spamCheck } from "@/integrations/spam";
import { calculateProfit, formatMoney, formatPercent, formatRoas, parseProfit, profitCurrencies, PROFIT_NAME, PROFIT_SOURCE, recommend, type ProfitCurrency } from "@/tools/profit/profit";

const raw = z.string().max(30);
const schema = resourceRequestFields.pick({ firstName: true, email: true }).extend({
  phone: z.string().trim().max(40).optional(),
  currency: z.enum(profitCurrencies.map((c) => c.code) as [ProfitCurrency, ...ProfitCurrency[]]),
  input: z.object({ price: raw, cost: raw, shipping: raw, fee: raw, returns: raw, returnCost: raw, spend: raw, revenue: raw }),
  attribution: attributionSchema,
  eventId: z.string().max(80),
  ...guardSchema.shape,
});

const fail = (status: number, error: string, fields?: Record<string, string[]>) => NextResponse.json({ ok: false, error, fields }, { status });

/** Name + email for the full profit report. The sums run in the browser; here they are redone for the lead record. */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!(await rateLimit(`profit-report:${ip}`, 8, 600)).ok) return fail(429, "Too many requests. Please try again in a few minutes.");

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(422, "Please check the highlighted fields.", z.flattenError(parsed.error).fieldErrors as Record<string, string[]>);
  const data = parsed.data;
  const { values } = parseProfit(data.input);
  if (!values) return fail(422, "Enter a selling price and product cost first.");

  const spam = await spamCheck(data, ip);
  if (spam) {
    console.warn("[profit-report] rejected as spam:", spam);
    return fail(400, "We could not confirm your request. Please try again.");
  }

  const r = calculateProfit(values);
  const service = recommend(values, r);
  processLead({
    kind: "resource",
    eventId: data.eventId,
    submittedAt: new Date().toISOString(),
    attribution: data.attribution,
    request: requestContext(req),
    contact: { name: data.firstName, email: data.email, phone: data.phone || undefined },
    answers: {
      lead_magnet: PROFIT_NAME,
      selling_price: formatMoney(values.price, data.currency),
      contribution_margin: formatPercent(r.contributionMargin),
      break_even_roas: formatRoas(r.breakEvenRoas),
      current_roas: r.ads ? `${r.ads.roas.toFixed(2)}x` : undefined,
      ad_spend: values.spend ? formatMoney(values.spend, data.currency) : undefined,
      return_rate: `${values.returns}%`,
      recommended: service.name,
    },
    resource: { slug: "profit-margin-roas-calculator", title: PROFIT_NAME, gating: "email", sourceId: PROFIT_SOURCE, delivered: true },
    service: service.key,
  });
  return NextResponse.json({ ok: true });
}
