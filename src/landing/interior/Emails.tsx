import Image from "next/image";
import { Anton, Cormorant_Garamond } from "next/font/google";
import type { CSSProperties } from "react";
import { I3D } from "./Scenes";

/** Four sample emails a homeowner would get after leaving their details, drawn as finished email artwork. */

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", preload: false });
const serif = Cormorant_Garamond({ weight: "600", style: "italic", subsets: ["latin"], display: "swap", preload: false });

const Big = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`${anton.className} uppercase leading-[1.02] ${className}`}>{children}</p>;
const Script = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`${serif.className} text-[1.5rem] leading-none ${className}`}>{children}</p>;
const Mast = ({ dark = false }: { dark?: boolean }) => <p className={`text-[0.82rem] font-semibold tracking-[0.14em] ${dark ? "text-[#17120a]" : "text-[#ffd98a]"}`}>YOUR STUDIO</p>;
const GOLD = "bg-gradient-to-b from-[#ffe3a3] to-[#cf9034] bg-clip-text text-transparent";
const delay = (d: number) => ({ "--d": d }) as CSSProperties;

const EMAILS = [
  {
    when: "Straight away",
    subject: "Your estimate is ready, Sara",
    body: (
      <div className="sc sc-gold flex h-full flex-col p-6">
        <Mast />
        <Script className="mt-7">Your villa,</Script>
        <Big className={`mt-1 text-[3.4rem] ${GOLD}`}>priced in 2 minutes</Big>
        <span className="sc-float mx-auto my-3 block"><I3D name="gold-house" className="h-32 w-32" /></span>
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#ffe3a3] to-[#cf9034] p-4 text-[#17120a]">
          <Big className="text-[1.75rem]">AED 1.5M to 2.6M</Big>
          <p className="mt-1 text-[0.88rem] font-semibold">3,000 sqft, turnkey, Premium</p>
        </div>
        <p className="mt-3 rounded-xl border border-[#ffd98a] py-3 text-center font-bold text-[#ffd98a]">Talk to a designer</p>
      </div>
    ),
  },
  {
    when: "Day 2",
    subject: "What Premium really changes",
    body: (
      <div className="flex h-full flex-col bg-gradient-to-b from-[#fff3d9] via-[#f3d9a6] to-[#d9a552] p-6 text-[#17120a]">
        <Mast dark />
        <Big className="mt-7 text-[3.1rem]">One room. Three bills.</Big>
        <div className="mt-5 grid flex-1 grid-cols-3 gap-1.5">
          {[["Essential", "saturate(.25) brightness(1.15)", "38%"], ["Premium", "none", "62%"], ["Signature", "saturate(1.45) contrast(1.15)", "86%"]].map(([t, f, x]) => (
            <div key={t} className="relative min-h-52 overflow-hidden rounded-xl">
              <Image src="/interior-design/dubai-living-room.webp" alt="" fill sizes="420px" className="object-cover" style={{ filter: f, objectPosition: `${x} 50%` }} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-1 pb-2.5 pt-8 text-center text-[0.78rem] font-bold text-white">{t}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-xl bg-[#17120a] py-3 text-center font-bold text-[#ffd98a]">See the three rooms</p>
      </div>
    ),
  },
  {
    when: "Day 6",
    subject: "5 questions to ask before you sign anyone",
    body: (
      <div className="sc flex h-full flex-col bg-gradient-to-br from-[#f7a04b] via-[#c9562c] to-[#5e1c1a] p-6 text-white">
        <Mast dark />
        <div className="mt-6 flex items-end gap-3">
          <Big className="text-[7.5rem] !leading-[0.85] text-[#ffe3a3]">5</Big>
          <Big className="pb-1 text-[1.9rem]">questions before you sign</Big>
        </div>
        <ul className="mt-6 flex-1 space-y-2.5 text-[0.92rem] font-bold">
          {["Who is on site every day?", "What is not in this quote?", "Who gets the permits?", "What if it runs late?", "Can I visit a project?"].map((q, i) => (
            <li key={q} className={`sc-turn w-fit rounded-2xl px-3.5 py-2.5 shadow-lg ${i % 2 ? "ml-auto rounded-br-sm bg-[#17120a] text-[#ffd98a]" : "rounded-bl-sm bg-white text-[#17120a]"}`} style={delay(i * 0.45)}>
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-[#ffe3a3] py-3 text-center font-bold text-[#17120a]">Read our answers</p>
      </div>
    ),
  },
  {
    when: "Day 14, then monthly",
    subject: "Still planning the villa?",
    body: (
      <div className="sc flex h-full flex-col bg-[radial-gradient(90%_60%_at_100%_0%,#1f8f7c,transparent_70%),linear-gradient(160deg,#0c3b3a,#061a1c)] p-6 text-white">
        <Mast />
        <Script className="mt-7">No rush, Sara.</Script>
        <Big className={`mt-1 text-[3.4rem] ${GOLD}`}>Still planning?</Big>
        <span className="sc-float mx-auto my-3 block"><I3D name="gold-calendar" className="h-28 w-28" /></span>
        <div className="mt-auto space-y-2.5 text-center font-bold">
          <p className="sc-pulse rounded-xl bg-gradient-to-r from-[#ffe3a3] to-[#cf9034] py-3 text-[#17120a]">Ready to talk</p>
          <p className="rounded-xl border border-white/40 py-3">Still planning</p>
          <p className="rounded-xl border border-white/40 py-3">Not any more</p>
        </div>
      </div>
    ),
  },
];

export function Emails() {
  return (
    <ol className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 md:-mx-8 md:px-8 xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0">
      {EMAILS.map((e) => (
        <li key={e.subject} className="flex w-[18.5rem] shrink-0 snap-center flex-col xl:w-auto">
          <p className="text-lg font-extrabold">{e.when}</p>
          <article className="mt-3 flex min-h-[37rem] flex-1 flex-col overflow-hidden rounded-2xl shadow-lg">
            <p className="bg-white px-4 py-3 text-[0.86rem] leading-snug text-[#17120a]">
              <span className="block text-[#6d6a62]">Your Studio</span>
              <b>{e.subject}</b>
            </p>
            <div className="flex-1">{e.body}</div>
          </article>
        </li>
      ))}
    </ol>
  );
}
