"use client";

import { Check, Circle } from "lucide-react";
import { Reveal } from "../ui/motion";

const COLUMNS = [
  {
    title: "In-house team",
    sub: "Build and manage internally",
    lead: "Potential requirements:",
    items: ["Media Buyer", "Designer", "Copywriter", "Funnel Developer", "CRM / Automation Support", "Training", "Management", "Salaries & Overhead"],
  },
  {
    title: "Traditional agency",
    sub: "Outsource to a marketing agency",
    lead: "A typical model may include:",
    items: ["Monthly Retainer", "Separate Ad Spend", "Possible Setup Fees", "Campaign Management Fees", "Fixed Commitment", "Performance Risk Remains With Client"],
  },
  {
    title: "Madvert Labs Capacity Partnership",
    sub: "A performance-based growth system",
    lead: "What you get:",
    items: [
      "Pay Per Accepted Qualified RFQ",
      "Meta Ad Spend Included",
      "Complete Acquisition System Included",
      "Qualification Defined Upfront",
      "No Traditional Fixed Agency Retainer",
      "Scale With Production Capacity",
    ],
    featured: true,
  },
];

export function ModelComparison() {
  return (
    <section aria-labelledby="models-title" className="section-y relative border-t border-line">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Business model comparison</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="models-title" className="display h2 mt-4">
              A simpler way <span className="text-grad">to build customer acquisition.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mx-auto mt-5">Three common ways patch businesses generate new opportunities. Typical models shown; individual teams and agencies vary.</p>
          </Reveal>
        </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {COLUMNS.map((c, i) => (
            <Reveal key={c.title} delay={0.15 * i}>
              <div
                className={`h-full rounded-[1.25rem] border p-5 lg:p-8 ${
                  c.featured ? "theme-dark border-[var(--accent-line)] shadow-[0_30px_80px_-30px_rgba(0,190,255,0.6)]" : "card"
                }`}
              >
                <p className={`text-lg font-extrabold uppercase leading-tight tracking-[-0.01em] ${c.featured ? "text-grad" : ""}`}>{c.title}</p>
                <p className="mt-0.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-subtle">{c.sub}</p>
                <p className="mt-4 text-[0.8rem] text-muted">{c.lead}</p>
                <ul className="mt-2 grid gap-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[0.92rem] font-semibold">
                      {c.featured ? (
                        <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-grad text-navy">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                        </span>
                      ) : (
                        <Circle className="mt-1 h-3 w-3 shrink-0 text-subtle" aria-hidden />
                      )}
                      <span className={c.featured ? "" : "text-muted"}>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <p className="display text-center text-[clamp(1.5rem,4vw,2.4rem)]">
            One clear unit of value:
            <br />
            <span className="text-grad">an accepted qualified RFQ.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

