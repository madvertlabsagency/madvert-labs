"use client";

import { m, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { ApplyButton } from "../ui/primitives";
import { Reveal, EASE, useSequence } from "../ui/motion";

const KEY_POINTS = ["Ad spend included", "Complete acquisition system included", "No fixed monthly agency retainer"];
const BADGES = ["Meta ad spend", "Videos and images for the ads", "Your branded quote page", "Email follow up", "WhatsApp and email delivery", "CRM and pipeline", "Campaign management"];

export function BetaPricing() {
  const { ref, step } = useSequence(6, { interval: 260, startDelay: 200, amount: 0.3 });
  const sectionRef = useRef<HTMLElement>(null);
  const seen = useInView(sectionRef, { once: true, amount: 0.3 });
  useEffect(() => {
    if (seen) track("PricingViewed");
  }, [seen]);

  const show = (n: number) => ({
    initial: false as const,
    animate: step >= n ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 14, filter: "blur(6px)" },
    transition: { duration: 0.6, ease: EASE },
  });

  return (
    <section ref={sectionRef} id="pricing" aria-labelledby="pricing-title" className="theme-dark relative overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-texture absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.20),transparent_65%)]" />
      </div>

      <div className="container-x section-y relative">
        <div ref={ref} className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="pricing-title" className="display text-[clamp(2.1rem,4.4vw,3.6rem)]">
              <m.span className="block" {...show(1)}>
                One simple price.
              </m.span>
            </h2>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
              <m.p
                className="text-[clamp(6.5rem,17vw,11.5rem)] font-extrabold leading-[0.8] tracking-[-0.07em]"
                initial={false}
                animate={step >= 2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.9, ease: EASE }}
                style={{ transformOrigin: "left bottom" }}
              >
                <span className="text-grad">$15</span>
              </m.p>
              <m.p className="pb-3 text-[clamp(1.15rem,2vw,1.6rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.01em]" {...show(3)}>
                Per accepted
                <br />
                qualified RFQ
                <span className="mt-2 block text-[0.9rem] font-semibold normal-case tracking-normal text-subtle">Founding beta price</span>
              </m.p>
            </div>

            <ul className="mt-8 grid gap-2.5 sm:grid-cols-3">
              {KEY_POINTS.map((k, i) => (
                <m.li
                  key={k}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--accent-line)] bg-accent-soft px-3.5 py-3 text-[0.82rem] font-extrabold uppercase leading-tight tracking-[0.04em]"
                  {...show(4 + i)}
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-grad text-navy">
                    <Check className="h-3 w-3" strokeWidth={3.2} aria-hidden />
                  </span>
                  {k}
                </m.li>
              ))}
            </ul>
          </div>

          <Reveal delay={0.15} className="lg:col-span-5">
            <div id="included" className="scroll-mt-24 rounded-[1.25rem] border border-[var(--accent-line)] bg-surface p-6 sm:p-8">
              <p className="text-lg font-bold">Everything inside the $15</p>
              <ul className="mt-5 grid gap-3">
                {BADGES.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[1rem] font-medium">
                    <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={3.2} aria-hidden /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-col gap-6 border-t border-line pt-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[1.15rem] font-bold">Quality is guaranteed in writing.</p>
            <p className="mt-2 leading-relaxed text-muted">
              Before launch we agree what counts as a qualified request: patch type, quantity, deadline, artwork and market. If one misses
              those rules, you do not pay for it.
            </p>
            <p className="mt-3 text-[0.85rem] text-subtle">
              Beta pricing is subject to agreed qualification standards, campaign economics, geography and volume.
            </p>
          </div>
          <ApplyButton className="w-full shrink-0 sm:w-auto" onClick={() => track("HeroCTA", { location: "pricing" })} />
        </Reveal>
      </div>
    </section>
  );
}
