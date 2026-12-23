import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { I3D, type Icon3D } from "../interior/Scenes";
import { Icon } from "./ui";
import "./solar.css";

/** The animated pictures on /solar-leads. Pure CSS: no client JavaScript. */

type SolarIcon = "panel" | "sun" | "bill" | "battery" | "bolt" | "home" | "roof";

export function S3D({ name, className = "h-16 w-16" }: { name: SolarIcon; className?: string }) {
  return <Image src={`/solar-leads/icon-${name}.webp`} alt="" width={320} height={320} sizes="128px" className={`shrink-0 ${className}`} />;
}

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ── Hero: the house through a day and a night ── */

export function DayNightHome() {
  const house = "relative mx-auto h-auto w-[92%]";
  return (
    <div className="dn sun-sky rounded-[1.4rem] shadow-lg" role="img" aria-label="A house with eight solar panels. By day the sun crosses the sky and the panels make power. At night the lights run on the battery.">
      <div className="dn-night night-sky absolute inset-0"><span className="dn-stars absolute inset-0" /></div>
      <div className="dn-arm"><S3D name="sun" className="absolute -left-10 top-0 h-20 w-20 max-w-none sm:-left-14 sm:h-28 sm:w-28" /></div>
      <div className="relative px-2 pb-24 pt-14 sm:pb-28 sm:pt-16">
        <Image src="/solar-leads/home-day.webp" alt="" width={1300} height={892} priority sizes="(min-width: 1024px) 560px, 94vw" className={house} />
        <Image src="/solar-leads/home-night.webp" alt="" width={1300} height={892} priority sizes="(min-width: 1024px) 560px, 94vw" className={`dn-night absolute inset-x-0 top-14 sm:top-16 ${house} !absolute`} />
      </div>
      <p className="sc-pill absolute left-4 top-4"><span className="grid">
        <span className="dn-day col-start-1 row-start-1 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#f7a928]" /> Making power</span>
        <span className="dn-label-night col-start-1 row-start-1 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#1fbf78]" /> On battery</span>
      </span></p>
    </div>
  );
}

/* ── What changed in 2026 ── */

export function CreditScene() {
  return (
    <div className="sc sc-navy grid h-60 place-items-center" role="img" aria-label="The federal tax credit for homeowners, crossed out. Ended 31 December 2025.">
      <div className="sl-gone sc-paper w-52 rotate-[-4deg] p-5 text-center">
        <p className="text-[0.85rem] font-bold text-[#5f6b7d]">Homeowner</p>
        <p className="text-[1.7rem] font-extrabold leading-none tracking-tight">Tax credit</p>
        <p className="mt-3 border-t border-dashed border-[#b8c4d4] pt-3 text-[0.85rem] font-bold">Section 25D</p>
      </div>
      <span className="sc-pop absolute bottom-6 right-6 rotate-[-6deg] rounded-lg border-[3px] border-[#ff5a5f] bg-[#061021] px-3 py-1.5 text-lg font-extrabold text-[#ff8a8e]" style={v({ "--d": 1.6, "--t": "6s" })}>Ended Dec 31, 2025</span>
    </div>
  );
}

export function CostScene() {
  return (
    <div className="sc sc-ice h-60 p-6" role="img" aria-label="Cost to win one solar customer: $0.60 per watt in 2025, forecast $0.84 per watt in 2026.">
      <div className="flex h-full items-end justify-center gap-8">
        {([["2025", "$0.60", 60, "from-[#5c7694] to-[#9db4cd]"], ["2026", "$0.84", 84, "from-[#0057e0] to-[#00b4ff]"]] as const).map(([y, n, h, c], i) => (
          <div key={y} className="flex h-full w-24 flex-col items-center justify-end font-extrabold">
            <span className="text-2xl tracking-tight">{n}</span>
            <span className={`sc-rise mt-1.5 w-full rounded-t-xl bg-gradient-to-t ${c}`} style={v({ height: h * 1.4, "--d": i * 0.4 })} />
            <span className="mt-1.5 text-[0.9rem]">{y}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BillScene() {
  return (
    <div className="sc sc-gold h-60" role="img" aria-label="A power bill going up. 18 cents per kilowatt hour in 2026, 5.3 percent more than 2025.">
      <span className="sc-float absolute left-[7%] top-1/2 -mt-20 block"><S3D name="bill" className="h-40 w-40" /></span>
      <div className="absolute right-[8%] top-1/2 -translate-y-1/2 text-right">
        <p className="text-[3.4rem] font-extrabold leading-none tracking-tighter text-[#ffd98a]">+5.3%</p>
        <p className="mt-2 font-bold">18¢ per kWh</p>
      </div>
    </div>
  );
}

/* ── Why the leads are bad ── */

export function SharedLeadScene() {
  return (
    <div className="sc sc-navy h-72" role="img" aria-label="One homeowner's phone number copied to four solar companies, all calling at once.">
      <div className="sc-paper absolute left-[6%] top-1/2 w-[36%] max-w-44 -translate-y-1/2 p-4 text-center">
        <span className="sl-ring mx-auto block w-fit"><I3D name="phone" className="h-24 w-24" /></span>
        <b className="mt-1 block text-lg leading-tight">Mike R.</b>
        <span className="text-[0.85rem] text-[#5f6b7d]">4 missed calls</span>
      </div>
      <ul className="absolute right-[6%] top-1/2 w-[48%] -translate-y-1/2 space-y-2.5">
        {["Solar company A", "Solar company B", "Solar company C", "You"].map((t, i) => (
          <li key={t} className={`sl-copy flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[0.95rem] font-bold ${t === "You" ? "bg-[#ffd27a] text-[#17120a]" : "bg-white text-[#0a101c]"}`} style={v({ "--d": i * 0.45 })}>
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${t === "You" ? "bg-[#e5484d]" : "bg-[#1fbf78]"}`} />
            <span className="min-w-0 flex-1 leading-tight">{t}</span>
            <span className="text-[0.8rem] opacity-60">{["1st", "2nd", "3rd", "4th"][i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RentersScene() {
  const who = [["Renting", -108, -96, 0], ["Lives in a flat", 104, -98, 1.2], ["$40 bill", -112, 90, 2.4], ["Wants it free", 100, 98, 3.6]] as const;
  return (
    <div className="sc sc-gold h-72" role="img" aria-label="An ad promising free solar pulls in renters, people in flats and people with a tiny bill. Only one is a homeowner.">
      {who.map(([t, x, y, d]) => (
        <span key={t} className="sc-fly" style={v({ "--x": `${x}px`, "--y": `${y}px`, "--d": d })}><span className="sc-pill">{t}</span></span>
      ))}
      <span className="sc-fly" style={v({ "--x": "118px", "--y": "2px", "--d": 4.8 })}><span className="sc-pill !bg-[#ffd27a]">Homeowner</span></span>
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="sc-paper sc-pulse w-32 overflow-hidden text-center">
          <p className="bg-gradient-to-br from-[#ffd873] to-[#f08c1a] px-3 py-5 text-[1.4rem] font-extrabold uppercase leading-none tracking-tight">Free solar panels!</p>
          <p className="py-2 text-[0.8rem] font-bold">Sign up</p>
        </div>
      </div>
    </div>
  );
}

export function EmptyFormScene() {
  return (
    <div className="sc sc-blue h-72" role="img" aria-label="A Meta form that fills in the name and number by itself. Two taps and it is sent. When you call, the person does not remember it.">
      <div className="sc-paper absolute left-[7%] top-7 w-[52%] max-w-60 p-4">
        <p className="text-[0.78rem] font-bold text-[#5f6b7d]">Instant form</p>
        {["Mike R.", "(512) 555-01…"].map((x, i) => (
          <p key={x} className="mt-2.5 flex items-center justify-between gap-1 rounded-lg bg-[#eaf1f9] px-3 py-2.5 text-[0.88rem] font-semibold">
            <span className="sc-pop truncate" style={v({ "--d": i * 0.25 })}>{x}</span>
            <Icon name="check" className="h-3.5 w-3.5 text-[#0a8a5a]" stroke={3} />
          </p>
        ))}
        <p className="mt-2.5 rounded-lg bg-[#0866ff] py-2.5 text-center text-[0.9rem] font-bold text-white">Submit</p>
        <span className="sc-tap bottom-2 left-[58%]" />
      </div>
      <span className="sc-pop absolute right-[6%] top-10 text-right" style={v({ "--d": 1.6 })}>
        <b className="block text-[3.6rem] font-extrabold leading-none tracking-tighter">2</b>
        <b className="text-lg">taps</b>
      </span>
      <span className="sc-pop sc-paper absolute bottom-7 right-[6%] rounded-br-sm px-4 py-3 font-bold" style={v({ "--d": 2.6 })}>I never asked for solar.</span>
    </div>
  );
}

/* ── From the feed to the roof ── */

export function Journey() {
  const stops: [ReactNode, string, string][] = [
    [<I3D key="a" name="video" className="h-16 w-16 lg:h-24 lg:w-24" />, "Sees the video", "On Facebook or Instagram"],
    [<S3D key="b" name="bill" className="h-14 w-14 lg:h-20 lg:w-20" />, "Enters the bill", "On your page"],
    [<S3D key="c" name="roof" className="h-14 w-14 lg:h-20 lg:w-20" />, "Describes the roof", "Owner, age, shade"],
    [<I3D key="d" name="calendar" className="h-16 w-16 lg:h-24 lg:w-24" />, "Picks a time", "On your calendar"],
    [<S3D key="e" name="home" className="h-14 w-14 lg:h-20 lg:w-20" />, "Home survey", "You meet"],
  ];
  return (
    <div className="relative mt-12" data-reveal>
      <div className="jr-line" aria-hidden><span className="jr-run" /></div>
      <ol className="relative grid gap-4 lg:grid-cols-5">
        {stops.map(([icon, t, s], i) => (
          <li key={t} className="flex items-center gap-5 lg:flex-col lg:gap-3 lg:text-center">
            <span className="jr-stop grid h-20 w-20 shrink-0 place-items-center rounded-3xl border border-line-strong bg-[linear-gradient(150deg,#12365f,#0a1728)] lg:h-[7.5rem] lg:w-[7.5rem]" style={v({ "--i": i })}>{icon}</span>
            <span>
              <b className="block text-lg leading-tight">{t}</b>
              <span className="text-muted">{s}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function OfferScene() {
  return (
    <div className="sc sc-gold rounded-[1.25rem] p-7 sm:p-10">
      <p className="w-fit text-xl font-bold text-white/60 sm:text-2xl"><span className="sc-strike">Get a free solar quote</span></p>
      <div className="mt-6 flex items-center gap-4">
        <p className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-[#ffd98a]">See what your roof can do to your power bill</p>
        <span className="sc-float hidden shrink-0 sm:block"><S3D name="roof" className="h-32 w-32" /></span>
      </div>
      <p className="demo-btn sc-pulse mt-7 inline-flex items-center gap-2">Check my roof <Icon name="arrow" /></p>
    </div>
  );
}

/** A sample ad. The three captions do the filtering. */
export function VideoAd() {
  return (
    <div className="mx-auto w-full max-w-[20rem] rounded-[2.4rem] border border-white/15 bg-black p-2.5 shadow-lg" role="img" aria-label="Sample video ad. Captions: Own your home? Power bill over 150 dollars? See what your roof can do.">
      <div className="relative aspect-[9/15] overflow-hidden rounded-[1.9rem]">
        <Image src="/solar-leads/solar-villa.webp" alt="" fill sizes="320px" className="sl-zoom object-cover object-[86%_50%]" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35" />
        <p className="absolute left-4 top-5 flex items-center gap-2 text-[0.88rem] font-bold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white"><S3D name="sun" className="h-6 w-6" /></span> Your Solar Company
        </p>
        <div className="absolute inset-x-5 bottom-24 h-32 text-[2.1rem] font-extrabold leading-[1.02] tracking-tight text-white">
          {["Own your home?", "Power bill over $150?", "See what your roof can do."].map((t, i) => <p key={t} className="sl-cap" style={v({ "--i": i })}>{t}</p>)}
        </div>
        <p className="absolute inset-x-5 bottom-7 rounded-xl bg-[#ffc545] py-3.5 text-center font-extrabold text-[#17120a]">Check my roof</p>
        <span className="absolute inset-x-5 bottom-3.5 h-1 overflow-hidden rounded-full bg-white/30"><span className="sl-play block h-full bg-white" /></span>
      </div>
    </div>
  );
}

/* ── Texas: every dot is one application or lead from the case study ── */

const Dots = ({ n, c }: { n: number; c: string }) => (
  <div className="mt-6 flex flex-wrap gap-[5px]" aria-hidden>
    {Array.from({ length: n }, (_, i) => <span key={i} className={`sl-dot h-3 w-3 rounded-full sm:h-3.5 sm:w-3.5 ${c}`} style={v({ "--i": i })} />)}
  </div>
);

export function TexasDots() {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-[1.7fr_1fr]" data-reveal>
      <div className="sc-blue rounded-[1.25rem] p-6 shadow-lg sm:p-9">
        <h3 className="text-xl font-extrabold">Our funnel</h3>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <b className="text-[clamp(3.6rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-tighter">$13.72</b>
          <span className="text-lg font-bold">per application, 136 of them</span>
        </p>
        <Dots n={136} c="bg-[#ffd873]" />
        <p className="mt-6 border-t border-white/30 pt-4 font-semibold">Spend: $1,866.50</p>
      </div>
      <div className="card p-6 sm:p-9">
        <h3 className="text-xl font-extrabold">Meta form</h3>
        <p className="mt-3">
          <b className="block text-[clamp(2.8rem,5vw,4rem)] font-extrabold leading-[0.9] tracking-tighter">$15.09</b>
          <span className="mt-2 block text-lg font-bold">per lead, 36 of them</span>
        </p>
        <Dots n={36} c="bg-[#8fa6bf]" />
        <p className="mt-6 border-t border-line-strong pt-4 font-semibold text-muted">Spend: $543.10</p>
      </div>
    </div>
  );
}

/* ── Retargeting ── */

export function DecisionTimeline() {
  return (
    <div className="card mt-10 grid gap-8 overflow-hidden p-6 sm:p-8 lg:grid-cols-2 lg:gap-12" data-reveal>
      <div className="flex items-center gap-6">
        <div className="relative h-36 w-36 shrink-0" role="img" aria-label="51% of people asking for a solar quote were just researching.">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="48" fill="none" stroke="var(--surface-3)" strokeWidth="18" />
            <circle cx="60" cy="60" r="48" fill="none" stroke="#f7a928" strokeWidth="18" pathLength={100} strokeDasharray="51 100" />
          </svg>
          <b className="absolute inset-0 grid place-items-center text-3xl font-extrabold tracking-tight">51%</b>
        </div>
        <p className="text-xl font-extrabold leading-tight">asked for a quote while “just researching”</p>
      </div>
      <div className="flex items-center gap-6 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
        <span className="sc-float"><I3D name="calendar" className="h-32 w-32" /></span>
        <p>
          <b className="text-grad block text-[2.6rem] font-extrabold leading-none tracking-tighter">3 months</b>
          <span className="mt-2 block text-xl font-extrabold leading-tight">is the most common time from lead to installation</span>
        </p>
      </div>
    </div>
  );
}

export function RetargetAds() {
  const items: { icon: Icon3D; who: string; ad: ReactNode; cta: string }[] = [
    {
      icon: "video",
      who: "Watched the video, left",
      cta: "Check my roof",
      ad: (
        <div className="sun-sky relative h-44 overflow-hidden">
          <Image src="/solar-leads/home-day.webp" alt="" width={1300} height={892} sizes="300px" className="absolute -bottom-2 right-1 w-[66%] max-w-none" />
          <b className="absolute left-4 top-3 w-24 text-xl leading-tight text-[#0a101c]">How many panels fit?</b>
        </div>
      ),
    },
    {
      icon: "page",
      who: "Opened the page, left",
      cta: "Ask an installer",
      ad: (
        <div className="sc sc-blue h-44 p-4 font-bold">
          <p className="sc-pop w-fit rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[#0a101c]">What if it is cloudy?</p>
          <p className="sc-pop ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#ffd27a] px-4 py-2.5 text-[#0a101c]" style={v({ "--d": 1 })}>Here is what the panels make.</p>
        </div>
      ),
    },
    {
      icon: "form",
      who: "Started the form, left",
      cta: "Finish it",
      ad: (
        <div className="sc sc-gold flex h-44 flex-col justify-end p-4">
          <b className="text-[1.6rem] leading-none tracking-tight text-[#ffd98a]">Only your bill is missing</b>
          <span className="mt-4 block h-3 rounded-full bg-white/20"><span className="sc-bar block h-full w-[80%] rounded-full bg-gradient-to-r from-[#c98a2b] to-[#ffd98a]" /></span>
        </div>
      ),
    },
    {
      icon: "calendar",
      who: "Finished, did not book",
      cta: "Pick a time",
      ad: (
        <div className="sc sc-ice grid h-44 grid-cols-2 content-center gap-2.5 p-4 text-center font-bold">
          {["Tue 5:30", "Wed 6:00", "Thu 4:00", "Sat 10:30"].map((t) => (
            <span key={t} className={`rounded-xl py-3.5 ${t === "Thu 4:00" ? "sc-pulse bg-[#0057e0] text-white" : "bg-white"}`}>{t}</span>
          ))}
        </div>
      ),
    },
  ];
  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((x) => (
        <li key={x.who} data-reveal>
          <div className="flex items-center gap-3.5">
            <I3D name={x.icon} className="h-16 w-16" />
            <h3 className="text-lg font-extrabold leading-tight">{x.who}</h3>
          </div>
          <div className="sc-paper mt-5 overflow-hidden" aria-hidden>
            <p className="flex items-center gap-2 px-3.5 py-2.5 text-[0.8rem] font-bold">
              <S3D name="sun" className="h-6 w-6" /> Your Solar Company <span className="font-normal text-[#5f6b7d]">Sponsored</span>
            </p>
            {x.ad}
            <p className="flex items-center justify-between bg-[#0a101c] px-4 py-3 text-[0.92rem] font-bold text-white">{x.cta} <Icon name="arrow" /></p>
          </div>
        </li>
      ))}
    </ul>
  );
}
