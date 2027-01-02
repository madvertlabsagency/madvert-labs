"use client";

import { X } from "lucide-react";
import { WHY } from "@/lib/site";
import { ApplyButton } from "../ui/primitives";
import { Reveal } from "../ui/motion";
import { VideoPlayer } from "../ui/VideoPlayer";

const STOP = ["Cold calls before lunch", "Cold emails nobody asked for", "Waiting on referrals"];

/** The problem, told by our own ad, with the sound on tap. */
export function WhyYouStarted() {
  return (
    <section aria-labelledby="why-title" className="theme-dark section-y relative overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_75%_45%,rgba(0,140,255,0.28),transparent_70%)]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="why-title" className="display h2">
              You started a patch business to make patches. <span className="text-grad">Not to beg strangers.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="mt-9 grid gap-3 text-[1.15rem] font-bold sm:text-[1.3rem]">
              {STOP.map((s) => (
                <li key={s} className="flex items-center gap-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ff3b57] text-white">
                    <X className="h-4 w-4" strokeWidth={3.5} aria-hidden />
                  </span>
                  <span className="text-muted line-through decoration-[#ff3b57] decoration-2">{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="lead mt-9 max-w-xl">
              You quote and stitch. We bring the buyers, through one channel we know well: paid ads on Facebook and Instagram.
            </p>
            <ApplyButton className="mt-8 w-full sm:w-auto" />
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="mx-auto w-[min(100%,340px)] rounded-[2.2rem] border border-white/15 bg-black p-2 shadow-[0_50px_120px_-40px_rgba(0,150,255,0.8)]">
            <VideoPlayer location="why_section" video={WHY} className="rounded-[1.75rem]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
