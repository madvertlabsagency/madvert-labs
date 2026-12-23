import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./ui";
import "./scenes.css";

/** The animated pictures on /interior-design. Pure CSS: no client JavaScript. */

export type Icon3D = "offer" | "video" | "ads" | "page" | "magnet" | "email" | "seo" | "crm" | "form" | "house" | "calendar" | "clock" | "phone" | "chat" | "gold-house" | "gold-calendar" | "gold-form" | "gold-offer" | "gold-chat";

export function I3D({ name, className = "h-16 w-16" }: { name: Icon3D; className?: string }) {
  return <Image src={`/interior-design/icon-${name}.webp`} alt="" width={320} height={320} sizes="128px" className={`shrink-0 ${className}`} />;
}

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* ── Why the leads are bad ── */

export function EasyFormScene() {
  return (
    <div className="sc sc-blue h-72" role="img" aria-label="A Meta form that fills in the name and number by itself. Two taps and it is sent. Later the person asks: sorry, who is this?">
      <div className="sc-paper absolute left-[7%] top-7 w-[52%] max-w-60 p-4">
        <p className="text-[0.78rem] font-bold text-[#5f6b7d]">Instant form</p>
        {["Ahmed K.", "+971 50 123…"].map((x, i) => (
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
      <span className="sc-pop sc-paper absolute bottom-7 right-[6%] rounded-br-sm px-4 py-3 font-bold" style={v({ "--d": 2.6 })}>
        Sorry, who is this?
      </span>
    </div>
  );
}

export function EveryoneScene() {
  const who = [["Student", -105, -98, 0], ["Renting", 112, -92, 1.2], ["Just looking", -108, 92, 2.4], ["Wants free ideas", 92, 98, 3.6]] as const;
  return (
    <div className="sc sc-gold h-72" role="img" aria-label="An ad saying free 3D design pulls in students, renters and people who are just looking. Only one is a villa owner.">
      {who.map(([t, x, y, d]) => (
        <span key={t} className="sc-fly" style={v({ "--x": `${x}px`, "--y": `${y}px`, "--d": d })}>
          <span className="sc-pill">{t}</span>
        </span>
      ))}
      <span className="sc-fly" style={v({ "--x": "116px", "--y": "4px", "--d": 4.8 })}>
        <span className="sc-pill !bg-[#ffd27a]">Villa owner</span>
      </span>
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="sc-paper sc-pulse w-36 overflow-hidden text-center">
          <p className="bg-gradient-to-br from-[#ffd98a] to-[#c98a2b] px-3 py-5 text-[1.35rem] font-extrabold uppercase leading-none tracking-tight">Free 3D design</p>
          <p className="py-2 text-[0.8rem] font-bold">Message us</p>
        </div>
      </div>
    </div>
  );
}

export function PhoneCallScene() {
  return (
    <div className="sc sc-navy h-72" role="img" aria-label="A one hour call that reveals the lead has one bedroom, is renting, and may start in 2029.">
      <div className="absolute left-[6%] top-1/2 w-[34%] -translate-y-1/2 text-center">
        <span className="sc-float inline-block"><I3D name="phone" className="h-28 w-28 sm:h-32 sm:w-32" /></span>
        <p className="mt-2 text-2xl font-extrabold tabular-nums">58:12</p>
      </div>
      <ul className="absolute right-[6%] top-1/2 w-[52%] -translate-y-1/2 space-y-2.5">
        {[["Size?", "One bedroom"], ["Own it?", "No, renting"], ["When?", "Maybe 2029"]].map(([q, a], i) => (
          <li key={q} className="sc-pop sc-paper flex items-center gap-2.5 px-3.5 py-2.5" style={v({ "--d": i * 0.9 })}>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[0.78rem] text-[#5f6b7d]">{q}</span>
              <b className="text-[0.98rem]">{a}</b>
            </span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e5484d] text-white"><Icon name="x" className="h-3.5 w-3.5" stroke={3.5} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LateReplyScene() {
  return (
    <div className="sc sc-ice h-72 p-6 sm:p-7" role="img" aria-label="Replying within one hour made a business nearly 7 times as likely to qualify the lead.">
      <div className="flex items-center justify-between">
        <p>
          <b className="block text-[4.4rem] font-extrabold leading-[0.85] tracking-tighter text-[#0057e0]">~7x</b>
          <span className="mt-2 block font-bold">as likely to qualify them</span>
        </p>
        <span className="sc-float"><I3D name="clock" className="h-24 w-24 sm:h-28 sm:w-28" /></span>
      </div>
      <div className="mt-6 space-y-3 text-[0.9rem] font-bold">
        <p className="relative h-11 overflow-hidden rounded-lg">
          <span className="sc-bar absolute inset-0 rounded-lg bg-gradient-to-r from-[#0057e0] to-[#00b4ff]" />
          <span className="relative flex h-full items-center px-4 text-white">Reply within 1 hour</span>
        </p>
        <p className="flex h-11 items-center gap-3">
          <span className="sc-bar h-full w-[14%] rounded-lg bg-[#8fa6bf]" style={v({ "--d": 0.4 })} />
          Reply later
        </p>
      </div>
    </div>
  );
}

/* ── From Instagram to site visit ── */

export function Journey() {
  const stops: [Icon3D, string, string][] = [
    ["phone", "Sees the video", "On Instagram"],
    ["offer", "Wants the price", "Taps the offer"],
    ["form", "Answers 6 questions", "On your page"],
    ["calendar", "Picks a time", "On your calendar"],
    ["house", "Site visit", "You meet"],
  ];
  return (
    <div className="relative mt-12" data-reveal>
      <div className="jr-line" aria-hidden><span className="jr-run" /></div>
      <ol className="relative grid gap-4 lg:grid-cols-5">
        {stops.map(([icon, t, s], i) => (
          <li key={t} className="flex items-center gap-5 lg:flex-col lg:gap-3 lg:text-center">
            <span className="jr-stop grid h-20 w-20 shrink-0 place-items-center rounded-3xl border border-line-strong bg-[linear-gradient(150deg,#12365f,#0a1728)] lg:h-[7.5rem] lg:w-[7.5rem]" style={v({ "--i": i })}>
              <I3D name={icon} className="h-16 w-16 lg:h-24 lg:w-24" />
            </span>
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
      <p className="w-fit text-xl font-bold text-white/60 sm:text-2xl"><span className="sc-strike">Contact us for a quote</span></p>
      <div className="mt-6 flex items-center gap-4">
        <p className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-[#ffd98a]">Get your interior design cost in 2 minutes</p>
        <span className="sc-float hidden sm:block"><I3D name="gold-offer" className="h-28 w-28" /></span>
      </div>
      <p className="demo-btn sc-pulse mt-7 inline-flex items-center gap-2">Start my estimate <Icon name="arrow" /></p>
    </div>
  );
}

const Ad = ({ g, className = "", style, children }: { g: string; className?: string; style?: CSSProperties; children?: ReactNode }) => (
  <span className={`relative block h-[4.6rem] w-12 rounded-lg border-2 border-white/90 shadow-lg ${className}`} style={{ background: g, ...style }}>
    {children}
  </span>
);
const G = ["linear-gradient(150deg,#13c4ff,#0057e0)", "linear-gradient(150deg,#ffd98a,#c98a2b)", "linear-gradient(150deg,#b7c9de,#5c7694)", "linear-gradient(150deg,#7fe3d0,#0a8f86)"];

export function MediaBuying({ cut = "Names but no projects? Off.", feedback = "Signed projects teach Meta who to find next.", goal = <I3D name="house" className="absolute -right-1 top-6 h-20 w-20" /> }: { cut?: string; feedback?: string; goal?: ReactNode }) {
  const tiles: { t: string; d: string; bg: string; s: ReactNode }[] = [
    { t: "Test", d: "Four ads, small budget.", bg: "sc-navy", s: <span className="flex gap-2.5">{G.map((g, i) => <Ad key={g} g={g} className="sc-turn" style={v({ "--d": i * 0.5 })} />)}</span> },
    {
      t: "Cut",
      d: cut,
      bg: "sc-navy",
      s: (
        <span className="flex gap-2.5">
          {G.map((g, i) =>
            i === 1 ? (
              <Ad key={g} g={g} />
            ) : (
              <span key={g} className="relative">
                <Ad g={g} className="sc-cut" style={v({ "--d": i * 0.2 })} />
                <span className="sc-x absolute inset-0 m-auto grid h-7 w-7 place-items-center rounded-full bg-[#e5484d] text-white" style={v({ "--d": i * 0.2 })}><Icon name="x" className="h-3.5 w-3.5" stroke={3.5} /></span>
              </span>
            ),
          )}
        </span>
      ),
    },
    {
      t: "Scale",
      d: "Budget moves to the winner.",
      bg: "sc-gold",
      s: (
        <span className="flex items-end gap-6">
          <Ad g={G[1]} className="sc-grow origin-bottom" />
          <span className="flex items-end gap-1.5">
            {[24, 42, 66, 96].map((h, i) => <span key={h} className="sc-rise w-5 rounded-t-md bg-gradient-to-t from-[#c98a2b] to-[#ffd98a]" style={v({ height: h, "--d": i * 0.18 })} />)}
          </span>
        </span>
      ),
    },
    {
      t: "Feed back",
      d: feedback,
      bg: "sc-blue",
      s: (
        <span className="relative block h-32 w-52">
          <span className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-dashed border-white/50" />
          <span className="sc-orbit absolute left-1/2 top-1/2 -ml-14 -mt-14 h-28 w-28"><span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#ffd27a] shadow-[0_0_18px_4px_rgba(255,210,122,.8)]" /></span>
          <I3D name="ads" className="absolute -left-1 top-6 h-20 w-20" />
          {goal}
        </span>
      ),
    },
  ];
  return (
    <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((x) => (
        <li key={x.t} className="overflow-hidden rounded-[1.25rem] border border-line-strong bg-surface">
          <div className={`sc ${x.bg} grid h-48 place-items-center`} aria-hidden>{x.s}</div>
          <div className="p-5">
            <h4 className="text-xl font-extrabold">{x.t}</h4>
            <p className="mt-1 text-muted">{x.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** What the video does compared with the targeting. Shares of sales lift from the cited study. */
export function CreativeBars() {
  return (
    <div className="space-y-3 font-bold" role="img" aria-label="The ad itself drove 49% of the sales lift. Targeting drove 11%.">
      {[["The ad itself", 49, "from-[#00b4ff] to-[#00e5ff]"], ["Targeting", 11, "from-[#5c7694] to-[#8fa6bf]"]].map(([l, n, c], i) => (
        <div key={l}>
          <p className="flex justify-between"><span>{l}</span><span>{n}%</span></p>
          <p className="mt-1.5 h-5 overflow-hidden rounded-full bg-surface-3"><span className={`sc-once block h-full rounded-full bg-gradient-to-r ${c}`} style={v({ width: `${n}%`, "--d": i * 0.3 })} /></p>
        </div>
      ))}
    </div>
  );
}

/* ── Meta form against funnel ── */

export function FormVsFunnel({ brief, unknown = ["Property", "Scope", "Finish", "Start"], person = ["Ahmed K.", "+971 50 123…"] }: { brief: string[][]; unknown?: string[]; person?: [name: string, phone: string] }) {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-2" data-reveal>
      <div className="sc rounded-[1.25rem] bg-gradient-to-br from-[#dfe6ee] to-[#b9c6d5] p-6 text-[#0a101c] sm:p-8">
        <div className="flex items-center gap-4">
          <I3D name="phone" className="h-20 w-20 grayscale" />
          <h3 className="text-2xl font-extrabold leading-tight tracking-tight">Meta form gives you</h3>
        </div>
        <dl className="sc-paper mt-5 divide-y divide-[#e3eaf2] px-5">
          <div className="flex justify-between gap-4 py-3"><dt className="text-[#5f6b7d]">Name</dt><dd className="font-bold">{person[0]}</dd></div>
          <div className="flex justify-between gap-4 py-3"><dt className="text-[#5f6b7d]">Phone</dt><dd className="font-bold">{person[1]}</dd></div>
          {unknown.map((k, i) => (
            <div key={k} className="flex items-center justify-between gap-4 py-2.5">
              <dt className="text-[#5f6b7d]">{k}</dt>
              <dd className="sc-turn grid h-7 w-7 place-items-center rounded-full bg-[#e5484d] font-extrabold text-white" style={v({ "--d": i * 0.3 })}><span className="sr-only">Not known</span><span aria-hidden>?</span></dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="sc sc-blue rounded-[1.25rem] p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="sc-float"><I3D name="page" className="h-20 w-20" /></span>
          <h3 className="text-2xl font-extrabold leading-tight tracking-tight">Your funnel gives you</h3>
        </div>
        <dl className="sc-paper mt-5 divide-y divide-[#e3eaf2] px-5">
          {brief.map(([k, x], i) => (
            <div key={k} className="flex items-center justify-between gap-4 py-3">
              <dt className="text-[#5f6b7d]">{k}</dt>
              <dd className="sc-pop flex items-center gap-2 whitespace-nowrap text-right font-bold" style={v({ "--d": i * 0.35, "--t": "10s" })}>{x} <Icon name="check" className="h-4 w-4 text-[#0a8a5a]" stroke={3.5} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ── Retargeting ── */

export function PlanningTimeline() {
  return (
    <div className="card mt-10 overflow-hidden p-6 sm:p-8" data-reveal>
      <p className="text-lg font-extrabold">How long people plan</p>
      <div className="mt-5 space-y-4" role="img" aria-label="Average planning time: kitchen 9.6 months, living room 8.1 months.">
        {[["Kitchen", 9.6, "from-[#0057e0] to-[#00b4ff]"], ["Living room", 8.1, "from-[#c98a2b] to-[#ffd98a]"]].map(([l, n, c], i) => (
          <div key={l} className="sm:grid sm:grid-cols-[7rem_1fr] sm:items-center">
            <b>{l}</b>
            <span className="mt-1.5 block h-12 rounded-xl bg-surface-3 sm:mt-0">
              <span className={`sc-once flex h-full items-center justify-end rounded-xl bg-gradient-to-r px-4 font-extrabold ${i ? "text-[#17120a]" : "text-white"} ${c}`} style={v({ width: `${Number(n) * 10}%`, "--d": i * 0.3 })}>{n} months</span>
            </span>
          </div>
        ))}
        <div className="flex justify-between text-[0.85rem] text-subtle sm:pl-28" aria-hidden><span>First idea</span><span>10 months</span></div>
      </div>
    </div>
  );
}

const Mock = ({ children, cta }: { children: ReactNode; cta: string }) => (
  <div className="sc-paper mt-5 overflow-hidden" aria-hidden>
    <p className="flex items-center gap-2 px-3.5 py-2.5 text-[0.8rem] font-bold">
      <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#ffd98a] to-[#c98a2b]" /> Your Studio <span className="font-normal text-[#5f6b7d]">Sponsored</span>
    </p>
    {children}
    <p className="flex items-center justify-between bg-[#0a101c] px-4 py-3 text-[0.92rem] font-bold text-white">{cta} <Icon name="arrow" /></p>
  </div>
);

export function RetargetAds() {
  const items: { icon: Icon3D; who: string; ad: ReactNode; cta: string }[] = [
    {
      icon: "video",
      who: "Watched the video, left",
      cta: "Get your estimate",
      ad: (
        <div className="relative h-44">
          <Image src="/interior-design/dubai-living-room.webp" alt="" fill sizes="300px" className="object-cover object-[68%_50%]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
          <b className="absolute inset-x-4 bottom-3 text-xl leading-tight text-white">What did this room cost?</b>
        </div>
      ),
    },
    {
      icon: "page",
      who: "Opened the page, left",
      cta: "Ask a designer",
      ad: (
        <div className="sc sc-blue h-44 p-4 font-bold">
          <p className="sc-pop w-fit rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[#0a101c]">What if it goes over budget?</p>
          <p className="sc-pop ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#ffd27a] px-4 py-2.5 text-[#0a101c]" style={v({ "--d": 1 })}>Here is how we stop that.</p>
        </div>
      ),
    },
    {
      icon: "form",
      who: "Started the form, left",
      cta: "Finish it",
      ad: (
        <div className="sc sc-gold flex h-44 flex-col justify-end p-4">
          <b className="text-[1.6rem] leading-none tracking-tight text-[#ffd98a]">Two questions left</b>
          <span className="mt-4 block h-3 rounded-full bg-white/20"><span className="sc-bar block h-full w-[70%] rounded-full bg-gradient-to-r from-[#c98a2b] to-[#ffd98a]" /></span>
        </div>
      ),
    },
    {
      icon: "calendar",
      who: "Finished, did not book",
      cta: "Pick a time",
      ad: (
        <div className="sc sc-ice grid h-44 grid-cols-2 content-center gap-2.5 p-4 text-center font-bold">
          {["Tue 11:00", "Wed 17:00", "Thu 16:00", "Fri 10:30"].map((t) => (
            <span key={t} className={`rounded-xl py-3.5 ${t === "Thu 16:00" ? "sc-pulse bg-[#0057e0] text-white" : "bg-white"}`}>{t}</span>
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
          <Mock cta={x.cta}>{x.ad}</Mock>
        </li>
      ))}
    </ul>
  );
}

/* ── Full stack ── */

export function Stack() {
  const items: [Icon3D, string, string][] = [
    ["offer", "Offer", "One clear reason to choose you"],
    ["video", "Video ads", "Script, shoot, edit"],
    ["ads", "Meta and Google Ads", "Media buying, every day"],
    ["page", "Landing page and funnel", "In your brand, with your prices"],
    ["magnet", "Retargeting", "Brings back people who left"],
    ["email", "Email and WhatsApp", "Until they book or say no"],
    ["seo", "SEO and AI search", "Found on Google and ChatGPT"],
    ["crm", "CRM and reporting", "From the ad to the signed project"],
  ];
  return (
    <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map(([icon, t, d], i) => (
        <li key={t} className="stack-card p-4 sm:p-6" data-reveal style={v({ "--reveal-delay": (i % 4) * 60 })}>
          <span className="sc-float inline-block" style={v({ "--d": -i * 0.6 })}><I3D name={icon} className="h-20 w-20 sm:h-28 sm:w-28" /></span>
          <h3 className="mt-4 text-[1.05rem] font-extrabold leading-tight sm:text-xl">{t}</h3>
          <p className="mt-1.5 text-[0.92rem] leading-snug text-white/80 sm:text-base">{d}</p>
        </li>
      ))}
    </ul>
  );
}
