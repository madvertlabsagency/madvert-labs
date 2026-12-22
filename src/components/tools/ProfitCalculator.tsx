"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { track } from "@/analytics/track";
import { CalculatorBlock } from "@/components/facts/CalculatorBlock";
import { Button, Cta } from "@/components/ui/Button";
import {
  calculateProfit,
  formatMoney,
  formatPercent,
  formatRoas,
  parseProfit,
  PROFIT_NAME,
  PROFIT_SOURCE,
  profitAtRoas,
  profitCurrencies,
  recommend,
  roasLevels,
  scenarios,
  type ProfitCurrency,
  type ProfitField,
  type ProfitInput,
} from "@/tools/profit/profit";
import { DownloadPdf, ToolLeadDialog } from "./ToolLead";

/** The popup opens by itself once, after results have been on screen this long with no typing. */
const POPUP_DELAY_MS = 12_000;

const empty: ProfitInput = { price: "", cost: "", shipping: "", fee: "", returns: "", returnCost: "", spend: "", revenue: "" };
/** Round, illustrative numbers, the same as the worked example on the page. */
const example: ProfitInput = { price: "5000", cost: "2000", shipping: "300", fee: "2", returns: "10", returnCost: "200", spend: "100000", revenue: "300000" };

const fields: { key: ProfitField; label: string; hint: string; money?: boolean; optional?: boolean }[] = [
  { key: "price", label: "Selling price", hint: "What the customer pays for one order.", money: true },
  { key: "cost", label: "Product cost", hint: "What the item costs you to make or buy.", money: true },
  { key: "shipping", label: "Delivery and packaging", hint: "What you pay per order.", money: true, optional: true },
  { key: "fee", label: "Payment or marketplace fee (%)", hint: "Share of the price taken as a fee.", optional: true },
  { key: "returns", label: "Returned or refused orders (%)", hint: "Include cash on delivery refusals.", optional: true },
  { key: "returnCost", label: "Cost of each return", hint: "Courier charge to bring it back.", money: true, optional: true },
  { key: "spend", label: "Ad spend", hint: "For one period, such as last month.", money: true, optional: true },
  { key: "revenue", label: "Revenue from ads", hint: "As shown in the ad account for that period.", money: true, optional: true },
];

export function ProfitCalculator() {
  const uid = useId();
  const [input, setInput] = useState<ProfitInput>(empty);
  const [currency, setCurrency] = useState<ProfitCurrency>("PKR");
  const [popup, setPopup] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const popupSeen = useRef(false);
  const tracked = useRef(false);

  const { values, errors } = useMemo(() => parseProfit(input), [input]);
  const r = useMemo(() => (values ? calculateProfit(values) : null), [values]);
  const money = (n: number) => formatMoney(n, currency);
  const openPopup = useCallback(() => {
    popupSeen.current = true;
    setPopup(true);
  }, []);
  const closePopup = useCallback(() => setPopup(false), []);

  // Restarts on every edit, so it only fires once the visitor has stopped typing.
  useEffect(() => {
    if (!values || unlocked || popupSeen.current) return;
    const t = setTimeout(() => {
      if (!tracked.current) {
        tracked.current = true;
        track("profit_calculator_used");
      }
      if (!document.querySelector('[role="dialog"][aria-modal="true"]')) openPopup();
    }, POPUP_DELAY_MS);
    return () => clearTimeout(t);
  }, [values, unlocked, openPopup]);

  const id = (k: string) => `${uid}-${k}`;
  const service = values && r ? recommend(values, r) : null;

  const inputs = (
    <form className="grid grid-cols-1 gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} noValidate aria-label="Order costs and ad figures">
      <div className="fx-calc-field sm:col-span-2">
        <label htmlFor={id("currency")}>Currency</label>
        <select id={id("currency")} className="fx-calc-input" value={currency} onChange={(e) => setCurrency(e.target.value as ProfitCurrency)}>
          {profitCurrencies.map((c) => (
            <option key={c.code}>{c.code}</option>
          ))}
        </select>
      </div>
      {fields.map((f) => (
        <div key={f.key} className="fx-calc-field">
          <label htmlFor={id(f.key)}>
            {f.label}
            {f.optional ? <span className="font-normal text-ink-3"> (optional)</span> : null}
          </label>
          <input
            id={id(f.key)}
            name={f.key}
            className="fx-calc-input"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            maxLength={20}
            value={input[f.key]}
            onChange={(e) => setInput((v) => ({ ...v, [f.key]: e.target.value }))}
            aria-invalid={errors[f.key] ? true : undefined}
            aria-describedby={id(`${f.key}-note`)}
          />
          <p id={id(`${f.key}-note`)} className={errors[f.key] ? "fx-calc-error" : "fx-calc-hint"}>
            {errors[f.key] ?? f.hint}
          </p>
        </div>
      ))}
    </form>
  );

  const quiet = "inline-flex h-11 items-center rounded-full px-5 font-display text-[14px] font-semibold";

  return (
    <div>
      <CalculatorBlock
        title="Calculate your margin and break-even ROAS"
        description={<p>Enter a selling price and product cost to start. Add delivery, fees and returns to see what each order really leaves you.</p>}
        inputs={inputs}
        actions={
          <>
            <button type="button" onClick={() => setInput(example)} className={`${quiet} border border-line-strong bg-glass text-ink transition-colors hover:border-[color:var(--accent)]`}>
              Load the example numbers
            </button>
            <button type="button" onClick={() => setInput(empty)} className={`${quiet} text-ink-2 hover:text-ink`}>
              Clear
            </button>
          </>
        }
        outputs={[
          { id: id("o-be"), label: "Break-even ROAS", value: r ? formatRoas(r.breakEvenRoas) : "n/a", note: "Below this, ads lose money", primary: true },
          { id: id("o-target"), label: "ROAS for 10% profit", value: r ? formatRoas(r.targetRoas) : "n/a", note: "After ads, as a share of order value" },
          { id: id("o-cpa"), label: "Left per order before ads", value: r ? money(r.contribution) : "n/a", note: "The most an order can cost you in ads" },
          { id: id("o-gm"), label: "Gross profit margin", value: r ? formatPercent(r.grossMargin) : "n/a", note: "Price minus product cost, ÷ price" },
          { id: id("o-cm"), label: "Margin after all order costs", value: r ? formatPercent(r.contributionMargin) : "n/a", note: "After delivery, fees and returns" },
          { id: id("o-roas"), label: "Your current ROAS", value: r?.ads ? `${r.ads.roas.toFixed(2)}x` : "n/a", note: "Ad revenue ÷ ad spend" },
          { id: id("o-profit"), label: "Profit after ads", value: r?.ads ? money(r.ads.profit) : "n/a", note: "For the period you entered" },
        ]}
        status={r && r.breakEvenRoas === null ? <p className="fx-calc-error !mt-0">Each order loses money before any advertising, so no ROAS can make it profitable. Look at price, product cost and delivery first.</p> : null}
        formula={
          <>
            <p>
              <code>Left per order = delivered share × (price − product cost − fee) − delivery − returned share × return cost</code>
            </p>
            <p>
              <code>Break-even ROAS = price ÷ left per order</code>
            </p>
            <p>
              <code>ROAS for 10% profit = price ÷ (left per order − 10% of price)</code>
            </p>
            <p>Returned products are assumed to go back into stock. Results are per order placed, because ad accounts count an order when it is placed, even if it is later refused.</p>
          </>
        }
        disclaimer={<p>A planning aid that uses only the numbers you enter. It leaves out tax and fixed costs such as salaries and rent.</p>}
      />

      {values && r && service ? (
        <section className="panel mt-6 p-5 sm:p-8" aria-label="Your profit report">
          <h2 className="t-h3">{unlocked ? "Your full profit report" : "What would improve your profit most?"}</h2>
          {unlocked ? (
            <>
              <DownloadPdf name={PROFIT_NAME} filename="madvert-labs-profit-report.pdf" build={() => import("@/tools/profit/pdf").then((m) => m.profitPdf(values, currency))} />
              <div className="mt-8 grid gap-10 lg:grid-cols-2">
                <table className="sa-table">
                  <caption>One change at a time, best first</caption>
                  <thead>
                    <tr>
                      <th scope="col">Change</th>
                      <th scope="col">Left per order</th>
                      <th scope="col">Break-even</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios(values).map((s) => (
                      <tr key={s.id}>
                        <th scope="row">{s.label}</th>
                        <td>{money(s.contribution)}</td>
                        <td>{formatRoas(s.breakEvenRoas)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="sa-table">
                  <caption>Profit per order at each ROAS</caption>
                  <thead>
                    <tr>
                      <th scope="col">ROAS</th>
                      <th scope="col">Ad cost</th>
                      <th scope="col">Profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roasLevels.map((x) => {
                      const p = profitAtRoas(values, x);
                      return (
                        <tr key={x}>
                          <th scope="row">{x.toFixed(1)}x</th>
                          <td>{money(values.price / x)}</td>
                          <td className={p < 0 ? "text-danger" : undefined}>{money(p)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-ink-2">
                The full report compares price, product cost, delivery, returns and order size on your own numbers, shows your profit at each ROAS and gives you a PDF to keep.
              </p>
              <Button type="button" size="lg" arrow onClick={openPopup} className="mt-6">
                Open the Full Report
              </Button>
            </>
          )}
          <div className="sa-pitch">
            <p className="font-display text-[20px] font-semibold text-ink">Where to start: {service.name}</p>
            <p className="mt-2 max-w-[640px] text-[16px] leading-relaxed text-ink-2">{service.reason}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Cta href="#book" track="lead_magnet_calendar_click" trackLabel="profit-margin-roas-calculator">
                Book a Free Strategy Call
              </Cta>
              <Cta href={service.path} variant="secondary" arrow={false} track="service_cta_click" trackLabel={`profit_calculator_${service.key}`}>
                See the Service
              </Cta>
            </div>
          </div>
          {!unlocked ? (
            <ToolLeadDialog
              open={popup}
              title="See what would improve your profit most"
              text="Your full report opens here straight away, with a PDF you can download."
              endpoint="/api/tools/profit-report"
              payload={{ input, currency }}
              name={PROFIT_NAME}
              slug="profit-margin-roas-calculator"
              source={PROFIT_SOURCE}
              onClose={closePopup}
              onDone={() => {
                setPopup(false);
                setUnlocked(true);
              }}
            />
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
