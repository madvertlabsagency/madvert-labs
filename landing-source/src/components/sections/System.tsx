"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { Check, CheckCheck, Lock, Paperclip, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/paths";
import { Clip } from "../ui/Clip";
import { EASE, Reveal } from "../ui/motion";

/* eslint-disable @next/next/no-img-element */

function StepHead({ n, id, title, accent, children, center }: { n: number; id: string; title: string; accent: string; children: React.ReactNode; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : ""}>
      <span className={`grid h-12 w-12 place-items-center rounded-full bg-grad text-xl font-extrabold text-navy ${center ? "mx-auto" : ""}`}>{n}</span>
      <h2 id={id} className="display h2 mt-5">
        {title} <span className="text-grad">{accent}</span>
      </h2>
      <p className={`lead mt-5 max-w-xl ${center ? "mx-auto" : ""}`}>{children}</p>
    </Reveal>
  );
}

/* ── 1. Ads ── */

const ADS: { src: string; w: number; clip?: boolean }[] = [
  { src: "wall-wolf", w: 214 },
  { src: "ad-cobra", w: 304, clip: true },
  { src: "wall-five", w: 380 },
  { src: "wall-astro", w: 214 },
  { src: "ad-racing", w: 304, clip: true },
  { src: "wall-tough", w: 214 },
  { src: "wall-pvc", w: 380 },
];

export function AdsStep() {
  return (
    <section id="how-it-works" aria-labelledby="ads-title" className="section-y relative overflow-clip">
      <div className="container-x">
        <StepHead center n={1} id="ads-title" title="We make ads" accent="patch buyers stop for.">
          Videos and images made only for patches. These are ads we made for patch brands.
        </StepHead>
      </div>
      <div className="ad-wall mt-12" aria-hidden>
        <div>
          {[0, 1].map((k) =>
            ADS.map((a) => (
              <span key={`${a.src}${k}`} style={{ width: a.w }}>
                {a.clip ? <Clip name={`/ads/${a.src}`} className="h-full w-full object-cover" /> : <img src={asset(`/ads/${a.src}.webp`)} alt="" loading="lazy" className="h-full w-full object-cover" />}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

/* ── 2. Quote page: screen recordings of a real patch funnel ── */

const ASKS = [
  { clip: "qty", label: "How many" },
  { clip: "size", label: "What size" },
  { clip: "back", label: "Which backing" },
  { clip: "dead", label: "By when" },
];

export function FunnelStep() {
  return (
    <section aria-labelledby="funnel-title" className="section-y relative border-t border-line bg-bg-2">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <StepHead n={2} id="funnel-title" title="They land on your page" accent="and describe the order.">
              We build it under your brand. It asks what you would ask, one tap at a time. This is a recording of a real one.
            </StepHead>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[1.25rem] border border-line-strong bg-[#0b1a3c] shadow-lg">
              <p className="flex items-center gap-2 bg-surface px-4 py-2.5 text-[0.8rem] font-semibold text-muted">
                <Lock className="h-3.5 w-3.5" aria-hidden /> Your Patch Co. · Get a quote
              </p>
              <Clip name="/funnel/type" className="block aspect-[880/870] w-full" />
            </div>
          </Reveal>
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
          {ASKS.map((a, i) => (
            <Reveal as="li" key={a.clip} delay={0.06 * i} className="overflow-hidden rounded-2xl border border-line bg-white shadow-md">
              <Clip name={`/funnel/${a.clip}`} className="block aspect-[88/46] w-full object-cover" />
              <p className="flex items-center gap-2 border-t border-black/10 px-4 py-3 text-[0.95rem] font-bold text-[#0a101c]">
                <Check className="h-4 w-4 text-[#0a8a5a]" strokeWidth={3} aria-hidden /> {a.label}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 3. Emails standing together ── */

const MAILS = [
  { id: "a", h: 2315, when: "Day 1", name: "Your mockup is ready" },
  { id: "b", h: 2162, when: "Day 3", name: "Anything to change?" },
  { id: "c", h: 2218, when: "Day 7", name: "Still need your patches?" },
  { id: "d", h: 2271, when: "After delivery", name: "Running low?" },
];

export function EmailStep() {
  const [front, setFront] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  useEffect(() => {
    if (!inView || held || reduce) return;
    const t = setTimeout(() => setFront((f) => (f + 1) % MAILS.length), 4800);
    return () => clearTimeout(t);
  }, [inView, held, reduce, front]);

  return (
    <section aria-labelledby="mail-title" className="theme-dark section-y relative overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_72%_55%,rgba(0,150,255,0.26),transparent_70%)]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <StepHead n={3} id="mail-title" title="They went quiet?" accent="Email brings them back.">
            Most buyers do not order the same day. We design and send the emails, under your name, so they remember you.
          </StepHead>
          <Reveal delay={0.1}>
            <ol className="mt-8 grid gap-2">
              {MAILS.map((x, i) => (
                <li key={x.id}>
                  <button
                    type="button"
                    aria-pressed={front === i}
                    onClick={() => {
                      setFront(i);
                      setHeld(true);
                    }}
                    className={`flex min-h-[3.25rem] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-300 ${
                      front === i ? "border-[var(--accent-line)] bg-accent-soft text-fg" : "border-line text-muted hover:text-fg"
                    }`}
                  >
                    <b className="text-[1rem]">{x.name}</b>
                    <span className="shrink-0 text-[0.85rem]">{x.when}</span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <div ref={ref} className="mail-stand" aria-hidden>
            {MAILS.map((x, i) => (
              <div key={x.id} data-pos={(i - front + MAILS.length) % MAILS.length} onClick={() => setFront(i)}>
                <img src={asset(`/mail/${x.id}.webp`)} alt="" width={600} height={x.h} loading="lazy" className={inView ? "is-run" : ""} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. The buyer, on WhatsApp ── */

const BUYERS = [
  {
    who: "Riding clubs",
    want: "Back patches, and the same order again for every new member.",
    name: "Ridge Riders Club",
    art: "c-tiger2",
    type: "Embroidered",
    qty: "500 pieces",
    size: "4 x 4 in",
    backing: "Iron on",
    when: "Within 2 weeks",
    reply: "Hi Jake, love the tiger. Your proof will be ready tonight.",
  },
  {
    who: "Schools and teams",
    want: "Chenille letters before the season starts.",
    name: "Maple High School",
    art: "c-varsity",
    type: "Chenille",
    qty: "250 pieces",
    size: "6 x 6 in",
    backing: "Sew on",
    when: "Within 1 month",
    reply: "Hi coach, red and white as shown? I can quote this today.",
  },
  {
    who: "Outdoor and clothing brands",
    want: "Patches for caps, bags and jackets, in volume.",
    name: "Wild Trails Outdoors",
    art: "c-trails",
    type: "Woven",
    qty: "1,000 pieces",
    size: "3 x 3 in",
    backing: "Velcro",
    when: "1 to 2 months",
    reply: "Hi, is this for caps or bags? I will price both for you.",
  },
  {
    who: "Companies and events",
    want: "Logo patches for staff, launches and giveaways.",
    name: "Iron Oak Brewing",
    art: "c-eagle2",
    type: "PVC",
    qty: "400 pieces",
    size: "3.5 x 3.5 in",
    backing: "Adhesive",
    when: "ASAP",
    reply: "Hi, we can do this in PVC. Sending you a price in ten minutes.",
  },
];

export function BuyerStep() {
  const [i, setI] = useState(0);
  const b = BUYERS[i];
  return (
    <section id="qualified" aria-labelledby="buyer-title" className="section-y relative overflow-clip">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <StepHead n={4} id="buyer-title" title="The buyer lands" accent="on your WhatsApp.">
            Not a name and a number. You get the patch type, the artwork and the deadline, ready to quote. A copy goes to your email and CRM.
          </StepHead>
          <Reveal delay={0.1}>
            <p className="mt-9 font-bold">Who sends these requests? Tap one.</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {BUYERS.map((x, k) => (
                <button
                  key={x.who}
                  type="button"
                  aria-pressed={k === i}
                  onClick={() => setI(k)}
                  className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                    k === i ? "border-transparent bg-surface shadow-[0_0_0_2px_var(--accent),var(--shadow-md)]" : "border-line-strong hover:border-[var(--accent-line)]"
                  }`}
                >
                  <b className="block text-[1.05rem]">{x.who}</b>
                  <span className="mt-1 block text-[0.92rem] leading-snug text-muted">{x.want}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="mx-auto w-[min(100%,350px)] rounded-[2.6rem] border border-line-strong bg-[#0b0f14] p-2.5 shadow-lg">
            <div className="overflow-hidden rounded-[2rem] bg-[#efe7dd] text-[#111b21]">
              <div className="flex items-center gap-3 bg-[#075e54] px-4 pb-3 pt-5 text-white">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 font-extrabold">YP</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block">New patch requests</b>
                  <span className="text-[0.8rem] text-white/80">Sample conversation</span>
                </span>
                <Phone className="h-5 w-5" aria-hidden />
              </div>
              <div className="grid min-h-[500px] content-start gap-2.5 p-3" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div key={b.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="grid gap-2.5">
                    <div className="w-[92%] rounded-2xl rounded-tl-md bg-white p-2 shadow-sm">
                      <div className="grid place-items-center rounded-xl bg-[#101a2b] py-4">
                        <img src={asset(`/patches/${b.art}.webp`)} alt={`${b.type} patch artwork`} width={240} height={240} className="h-32 w-32" />
                      </div>
                      <div className="px-2 pb-1 pt-2.5 text-[0.95rem] leading-relaxed">
                        <b className="block text-[1.05rem]">{b.name}</b>
                        {[
                          ["Patch", b.type],
                          ["Quantity", b.qty],
                          ["Size", b.size],
                          ["Backing", b.backing],
                          ["Needed", b.when],
                        ].map(([k, v]) => (
                          <span key={k} className="flex justify-between gap-3">
                            <span className="text-[#54656f]">{k}</span>
                            <b className="font-semibold">{v}</b>
                          </span>
                        ))}
                        <span className="mt-1.5 flex items-center gap-1.5 border-t border-black/10 pt-1.5 font-semibold text-[#075e54]">
                          <Paperclip className="h-4 w-4" aria-hidden /> Artwork attached
                        </span>
                      </div>
                    </div>
                    <m.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.35, ease: EASE }}
                      className="ml-auto w-[84%] rounded-2xl rounded-tr-md bg-[#d9fdd3] px-3.5 py-2.5 text-[0.95rem] leading-snug shadow-sm"
                    >
                      {b.reply}
                      <CheckCheck className="ml-auto mt-0.5 h-4 w-4 text-[#1f8fd6]" aria-hidden />
                    </m.div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
