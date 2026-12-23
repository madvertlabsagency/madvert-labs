import Image from "next/image";
import { Anton, Cormorant_Garamond } from "next/font/google";
import type { CSSProperties } from "react";
import { S3D } from "./Scenes";

/** Four sample emails a homeowner would get after leaving their details, drawn as finished email artwork. */

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", preload: false });
const serif = Cormorant_Garamond({ weight: "600", style: "italic", subsets: ["latin"], display: "swap", preload: false });

const Big = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`${anton.className} uppercase leading-[1.02] ${className}`}>{children}</p>;
const Script = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <p className={`${serif.className} text-[1.5rem] leading-none ${className}`}>{children}</p>;
const Mast = ({ dark = false }: { dark?: boolean }) => <p className={`text-[0.82rem] font-semibold tracking-[0.14em] ${dark ? "text-[#17120a]" : "text-[#ffd98a]"}`}>YOUR SOLAR COMPANY</p>;
const GOLD = "bg-gradient-to-b from-[#fff0b8] to-[#ffb224] bg-clip-text text-transparent";
const delay = (d: number) => ({ "--d": d }) as CSSProperties;

const EMAILS = [
  {
    when: "Straight away",
    subject: "Your roof fits 32 panels, Sara",
    body: (
      <div className="sc flex h-full flex-col bg-[radial-gradient(90%_55%_at_100%_0%,#ffb224,transparent_70%),linear-gradient(165deg,#0a4fd0,#062a78_60%,#04163f)] p-6 text-white">
        <Mast />
        <Script className="mt-7">Your roof,</Script>
        <Big className={`mt-1 text-[3.2rem] ${GOLD}`}>worked out in 60 seconds</Big>
        <Image src="/solar-leads/home-day.webp" alt="" width={1300} height={892} sizes="300px" className="sc-float mx-auto my-4 w-full" />
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#fff0b8] to-[#ffb224] p-4 text-[#17120a]">
          <Big className="text-[1.75rem]">13.5 kW, 32 panels</Big>
          <p className="mt-1 text-[0.88rem] font-semibold">From your $280 monthly bill</p>
        </div>
        <p className="mt-3 rounded-xl border border-[#ffd98a] py-3 text-center font-bold text-[#ffd98a]">Book the home survey</p>
      </div>
    ),
  },
  {
    when: "Day 2",
    subject: "What happens when the sun goes down",
    body: (
      <div className="sc night-sky flex h-full flex-col p-6 text-white">
        <Mast />
        <Script className="mt-7">8 pm.</Script>
        <Big className={`mt-1 text-[3.4rem] ${GOLD}`}>Sun is off. Lights are on.</Big>
        <Image src="/solar-leads/home-night.webp" alt="" width={1300} height={892} sizes="300px" className="mx-auto my-4 w-full" />
        <ul className="mt-auto grid grid-cols-3 gap-2 text-center text-[0.8rem] font-bold">
          {(["sun", "battery", "bolt"] as const).map((n, i) => (
            <li key={n} className="rounded-xl bg-white/10 px-1 py-3">
              <S3D name={n} className="mx-auto h-12 w-12" />
              {["Day", "Stored", "Night"][i]}
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-xl bg-[#ffc545] py-3 text-center font-bold text-[#17120a]">Do I need a battery?</p>
      </div>
    ),
  },
  {
    when: "Day 6",
    subject: "5 questions to ask any installer",
    body: (
      <div className="sc flex h-full flex-col bg-gradient-to-br from-[#ffc545] via-[#f2761e] to-[#a32518] p-6 text-white">
        <Mast dark />
        <div className="mt-6 flex items-end gap-3">
          <Big className="text-[7.5rem] !leading-[0.85] text-[#fff0b8]">5</Big>
          <Big className="pb-1 text-[1.9rem]">questions before you sign</Big>
        </div>
        <ul className="mt-6 flex-1 space-y-2.5 text-[0.92rem] font-bold">
          {["Who does the install?", "What if my roof leaks?", "Who handles permits?", "Is the price final?", "Can I call a past client?"].map((q, i) => (
            <li key={q} className={`sc-turn w-fit rounded-2xl px-3.5 py-2.5 shadow-lg ${i % 2 ? "ml-auto rounded-br-sm bg-[#17120a] text-[#ffd98a]" : "rounded-bl-sm bg-white text-[#17120a]"}`} style={delay(i * 0.45)}>
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-xl bg-[#fff0b8] py-3 text-center font-bold text-[#17120a]">Read our answers</p>
      </div>
    ),
  },
  {
    when: "Day 14, then monthly",
    subject: "Before the summer bill lands",
    body: (
      <div className="sc flex h-full flex-col bg-[linear-gradient(170deg,#e9f7ff,#8fd4ff_55%,#2f9dff)] p-6 text-[#0a1c3a]">
        <Mast dark />
        <Script className="mt-7">No rush, Sara.</Script>
        <Big className="mt-1 text-[3.4rem]">Summer bill is next</Big>
        <span className="sc-float mx-auto my-3 block"><S3D name="bill" className="h-32 w-32" /></span>
        <div className="mt-auto space-y-2.5 text-center font-bold">
          <p className="sc-pulse rounded-xl bg-[#ffc545] py-3 text-[#17120a]">Ready to talk</p>
          <p className="rounded-xl border-2 border-[#0a1c3a]/40 py-3">Still thinking</p>
          <p className="rounded-xl border-2 border-[#0a1c3a]/40 py-3">Not any more</p>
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
              <span className="block text-[#6d6a62]">Your Solar Company</span>
              <b>{e.subject}</b>
            </p>
            <div className="flex-1">{e.body}</div>
          </article>
        </li>
      ))}
    </ol>
  );
}
