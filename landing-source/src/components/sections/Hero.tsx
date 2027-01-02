"use client";

import { m, useReducedMotion } from "framer-motion";
import { TriangleAlert } from "lucide-react";
import { track } from "@/lib/analytics";
import { VSL } from "@/lib/site";
import { ApplyButton } from "../ui/primitives";
import { EASE } from "../ui/motion";
import { VideoPlayer } from "../ui/VideoPlayer";

/**
 * Opening section: who this is for, the VSL, then the booking CTA.
 * The headline stays at two lines on desktop and three on phones.
 */
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-clip pt-[68px]">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-texture absolute inset-0" />
        <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(0,190,255,0.16),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(0,190,255,0.20),transparent_65%)]" />
        <div className="absolute -left-60 top-1/2 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.08),transparent_65%)]" />
      </div>

      <div className="container-x pb-16 pt-6 text-center sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-12">
        <m.p
          className="mx-auto inline-flex items-center gap-2.5 rounded-full bg-[#05080e] px-4 py-2 text-[0.82rem] font-bold leading-snug text-white dark:bg-surface sm:px-5 sm:py-2.5 sm:text-[1rem]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <TriangleAlert className="h-[1.15em] w-[1.15em] shrink-0 text-[#ffc53d]" strokeWidth={2.6} aria-hidden />
          Attention, custom patches business owners
        </m.p>

        <h1
          id="hero-title"
          className="display mx-auto mt-5 max-w-[70rem] text-[clamp(1.2rem,5.85vw,2.3rem)] !leading-[1.03] sm:mt-6 sm:text-[clamp(2.2rem,4.2vw,3.4rem)]"
        >
          <m.span
            className="block"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 20 }}
            animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          >
            The only system you need to get <span className="text-grad">qualified patch customers every day</span>
          </m.span>
        </h1>

        <m.p
          className="mx-auto mt-4 max-w-2xl text-[1rem] leading-[1.5] text-muted sm:mt-5 sm:text-[clamp(1.05rem,1.4vw,1.22rem)] sm:leading-relaxed"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
        >
          We run the ads, the quote page and the emails. Buyers from the U.S. land on your WhatsApp, ready to be quoted.
        </m.p>

        {/* VSL */}
        <m.div
          className="relative mx-auto mt-8 max-w-4xl text-left sm:mt-10"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
        >
          <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(0,190,255,0.22),transparent_70%)] blur-2xl" />
          <div className="visual-frame">
            <div className="flex items-center gap-2 px-2 pb-2 pt-1">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="ml-2 min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/55">
                Watch: how it works · {VSL.duration}
              </span>
            </div>
            <VideoPlayer location="hero" preload="none" className="rounded-[0.85rem]" />
          </div>
        </m.div>

        <m.div
          className="mt-8 flex flex-col items-center gap-3 sm:mt-10"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
        >
          <ApplyButton
            className="cta-glow w-full !min-h-16 !px-10 !text-[1.08rem] sm:w-auto"
            onClick={() => track("HeroCTA", { location: "hero" })}
          />
          <p className="text-[0.8rem] text-subtle">Founding beta · $15 per accepted qualified RFQ · Meta ad spend included</p>
        </m.div>
      </div>
    </section>
  );
}
