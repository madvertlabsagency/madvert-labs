"use client";

import { useState, useSyncExternalStore } from "react";
import { Icon } from "./ui";
import "./solar.css";

/**
 * Working demo of the qualification funnel we build for solar companies. Nothing typed or selected
 * here is sent anywhere. Open /solar-leads/demo?company=Name to show a prospect the funnel under
 * their own name.
 */
const STEPS = ["Home", "Bill", "Roof", "Shade", "Goal", "Timing", "Estimate", "Survey"] as const;
const OWN = ["I own it", "I rent it"] as const;
const ROOF = ["Shingle", "Metal", "Tile", "Flat"] as const;
const AGE = ["Under 10 years", "10 to 20 years", "Over 20 years"] as const;
const SHADE = [
  { v: "No shade", d: "Sun on the roof most of the day" },
  { v: "Some shade", d: "A tree or building for part of the day" },
  { v: "Heavy shade", d: "In shade most of the day" },
] as const;
const GOAL = [
  { v: "Lower my bill", d: "Panels only" },
  { v: "Backup in a power cut", d: "Panels and a battery" },
  { v: "Lower bill and backup", d: "Panels and a battery" },
] as const;
const START = ["As soon as possible", "1 to 3 months", "3 to 6 months", "Just researching"] as const;
const SLOTS = ["Tue 5:30 pm", "Wed 10:00 am", "Wed 6:00 pm", "Thu 4:00 pm", "Fri 11:30 am", "Sat 10:30 am"] as const;

const WHY = [
  { t: "Renters stop here", b: "The first question costs nothing to answer, and it removes the people who cannot say yes. Pick “I rent it” and see what happens." },
  { t: "The bill is the real budget question", b: "Nobody likes “what is your budget?”. Everybody knows roughly what they pay for power, and it tells you the system size." },
  { t: "No wasted drive", b: "A roof that needs replacing first is a different conversation. Your team knows before anyone gets in the van." },
  { t: "Shade changes the design", b: "Heavy shade can go to a phone call instead of a home survey. You set the rule." },
  { t: "Bill or backup?", b: "Two people with the same roof can want two different systems. Now your closer opens with the right one." },
  { t: "Who to call first", b: "As soon as possible goes to your phone straight away. Just researching goes to the email flow until they are ready." },
  { t: "This is why they finished", b: "They gave you answers to get this number. It also sets the price in their head before the survey." },
  { t: "Booked while they still care", b: "The calendar opens on the same page. No phone tag, and no race against three other installers." },
] as const;

/* Sample assumptions for the demo only. In a client's funnel these are their own numbers. */
const PRICE_PER_KWH = 0.18;
const YEARLY_KWH_PER_KW = 1400;
const PANEL_KW = 0.42;
const money = (n: number) => `$${(Math.round(n / 500) * 500).toLocaleString("en-US")}`;
function estimate(bill: number, battery: boolean) {
  const kw = Math.round((((bill / PRICE_PER_KWH) * 12) / YEARLY_KWH_PER_KW) * 2) / 2;
  const extra = battery ? 11000 : 0;
  return { kw, panels: Math.round(kw / PANEL_KW), low: money(kw * 2600 + extra), high: money(kw * 3300 + extra) };
}

const noStore = () => () => {};
function useCompanyName() {
  const raw = useSyncExternalStore(
    noStore,
    () => new URLSearchParams(window.location.search).get("company") ?? "",
    () => "",
  );
  return raw.replace(/[^\p{L}\p{N}&'’.\- ]/gu, "").trim().slice(0, 36) || "Your Solar Company";
}

function Options({ label, items, value, onPick, cols = 2 }: { label: string; items: readonly { v: string; d?: string }[]; value: string; onPick: (v: string) => void; cols?: 1 | 2 | 3 }) {
  return (
    <div role="radiogroup" aria-label={label} className={`grid gap-2.5 ${cols === 3 ? "sm:grid-cols-3" : cols === 2 ? "grid-cols-2" : ""}`}>
      {items.map((o) => (
        <button key={o.v} type="button" role="radio" aria-checked={value === o.v} onClick={() => onPick(o.v)} className="demo-opt min-h-14 px-4 py-3">
          <span className="block font-bold">{o.v}</span>
          {o.d ? <span className="mt-0.5 block text-[0.82rem] leading-snug opacity-75">{o.d}</span> : null}
        </button>
      ))}
    </div>
  );
}
const plain = (list: readonly string[]) => list.map((v) => ({ v }));
const EMPTY = { own: "", bill: 280, roof: "", age: "", shade: "", goal: "", start: "", slot: "" };

export function DemoFunnel() {
  const company = useCompanyName();
  const [step, setStep] = useState(0);
  const [a, setA] = useState(EMPTY);
  const set = (p: Partial<typeof a>) => setA((x) => ({ ...x, ...p }));
  /** Single-question steps move on by themselves, like the real funnel. */
  const pick = (p: Partial<typeof a>) => {
    set(p);
    window.setTimeout(() => setStep((s) => s + 1), 220);
  };

  const renter = step === 1 && a.own === "I rent it";
  const done = step === STEPS.length;
  const e = estimate(a.bill, a.goal !== "Lower my bill");
  const ready = [!!a.own, true, !!a.roof && !!a.age, !!a.shade, !!a.goal, !!a.start, true, !!a.slot][step];
  const urgent = a.start === "As soon as possible" || a.start === "1 to 3 months";
  const rows: [string, string][] = [
    ["Home", "Owner"],
    ["Power bill", `$${a.bill} a month`],
    ["Roof", `${a.roof}, ${a.age.toLowerCase()}`],
    ["Shade", a.shade],
    ["Wants", a.goal],
    ["Start", a.start],
  ];

  const title = "text-2xl font-bold";
  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      <div className="demo demo-solar overflow-hidden rounded-[1.4rem] shadow-lg">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <p className="min-w-0 truncate text-lg font-semibold tracking-wide text-[var(--gold)]">{company}</p>
          <p className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-[0.72rem] font-semibold text-white/70">Demo, nothing is sent</p>
        </div>
        <div className="h-1 bg-white/10">
          <div className="h-full bg-[var(--gold)] transition-[width] duration-300" style={{ width: `${(Math.min(step + 1, STEPS.length) / STEPS.length) * 100}%` }} />
        </div>

        <div className="flex min-h-[27rem] flex-col px-5 py-6 sm:px-7">
          {!done && !renter ? (
            <p className="text-[0.82rem] font-semibold text-white/60">
              Step {step + 1} of {STEPS.length}: {STEPS[step]}
            </p>
          ) : null}
          <div className="mt-2 flex-1" aria-live="polite">
            {renter ? (
              <>
                <h3 className={title}>Solar needs the owner to say yes</h3>
                <p className="mt-3 max-w-md text-white/75">Since you rent, we cannot put panels on this roof. Send this page to your landlord, or come back when you have your own place.</p>
              </>
            ) : null}
            {step === 0 && (
              <>
                <h3 className={`${title} mb-5`}>Is it your home?</h3>
                <Options label="Ownership" items={plain(OWN)} value={a.own} onPick={(own) => pick({ own })} />
              </>
            )}
            {step === 1 && !renter && (
              <>
                <h3 className={`${title} mb-5`}>What is your power bill?</h3>
                <label className="block">
                  <span className="flex items-baseline justify-between font-semibold">
                    Per month
                    <output className="text-[2.6rem] font-extrabold leading-none tracking-tight text-[var(--gold)]">${a.bill}</output>
                  </span>
                  <input type="range" className="demo-range mt-4" min={60} max={800} step={10} value={a.bill} onChange={(x) => set({ bill: Number(x.target.value) })} />
                </label>
                <p className="mt-3 text-[0.92rem] text-white/60">A usual month is fine.</p>
              </>
            )}
            {step === 2 && (
              <>
                <h3 className={`${title} mb-4`}>What is your roof made of?</h3>
                <Options label="Roof type" items={plain(ROOF)} value={a.roof} onPick={(roof) => set({ roof })} />
                <h3 className="mb-3 mt-6 text-lg font-bold">How old is it?</h3>
                <Options label="Roof age" cols={3} items={plain(AGE)} value={a.age} onPick={(age) => set({ age })} />
              </>
            )}
            {step === 3 && (
              <>
                <h3 className={`${title} mb-5`}>How much shade does it get?</h3>
                <Options label="Shade" cols={1} items={SHADE} value={a.shade} onPick={(shade) => pick({ shade })} />
              </>
            )}
            {step === 4 && (
              <>
                <h3 className={`${title} mb-5`}>What do you want most?</h3>
                <Options label="Goal" cols={1} items={GOAL} value={a.goal} onPick={(goal) => pick({ goal })} />
              </>
            )}
            {step === 5 && (
              <>
                <h3 className={`${title} mb-5`}>When do you want it installed?</h3>
                <Options label="Start" items={plain(START)} value={a.start} onPick={(start) => pick({ start })} />
              </>
            )}
            {step === 6 && (
              <>
                <h3 className={title}>Your roof, worked out</h3>
                <p className="mt-4 text-[clamp(1.8rem,5vw,2.8rem)] font-extrabold leading-tight tracking-tight text-[var(--gold)]">
                  {e.kw} kW, about {e.panels} panels
                </p>
                <p className="mt-2 text-xl font-bold">
                  {e.low} to {e.high}
                  {a.goal !== "Lower my bill" ? ", battery included" : ""}
                </p>
                <p className="mt-2 text-[0.88rem] text-white/65">Sample prices and sun hours for the demo. In your funnel these are your own.</p>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[0.92rem] sm:grid-cols-3">
                  {rows.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-white/60">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {step === 7 && (
              <>
                <h3 className={title}>Book your free home survey</h3>
                <p className="mb-5 mt-2 text-white/70">Pick a time when everyone who decides is home.</p>
                <Options label="Survey time" items={plain(SLOTS)} value={a.slot} onPick={(slot) => pick({ slot })} />
              </>
            )}
            {done && (
              <>
                <h3 className={title}>This is what reaches your team</h3>
                <p className="mt-2 text-white/70">In your CRM and on your phone, the moment they book.</p>
                <div className="mt-5 rounded-2xl bg-white p-5 text-[#0a101c]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-extrabold">New home survey</p>
                    <span className={`rounded-full px-3 py-1 text-[0.78rem] font-bold ${urgent ? "bg-[#dff5ea] text-[#08694a]" : "bg-[#fff1d6] text-[#7a4d00]"}`}>{urgent ? "Call today" : "Email flow, then call"}</span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.92rem] sm:grid-cols-3">
                    {[["Contact", "Sample homeowner"] as [string, string], ...rows, ["Estimate seen", `${e.kw} kW, ${e.low} to ${e.high}`] as [string, string], ["Survey", a.slot] as [string, string]].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[#5f6b7d]">{k}</dt>
                        <dd className="font-bold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              className="min-h-12 rounded-xl border border-white/20 px-5 font-semibold text-white/85 disabled:invisible"
              disabled={step === 0}
              onClick={() => {
                if (done || renter) setA(EMPTY);
                setStep((s) => (done || renter ? 0 : s - 1));
              }}
            >
              {done || renter ? "Start again" : "Back"}
            </button>
            {done || renter ? (
              <a href="/solar-leads#book-call" className="demo-btn inline-flex items-center gap-2">
                Get this for my company <Icon name="arrow" />
              </a>
            ) : (
              <button type="button" className="demo-btn inline-flex items-center gap-2" disabled={!ready} onClick={() => setStep((s) => s + 1)}>
                {step === 6 ? "Book a survey" : step === 7 ? "Confirm" : "Continue"} <Icon name="arrow" />
              </button>
            )}
          </div>
        </div>
      </div>

      <aside className="card flex flex-col justify-center p-6 shadow-md sm:p-8" aria-live="polite">
        <p className="font-semibold text-accent">{renter ? "What your team sees" : "Why this step is here"}</p>
        <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight">{renter ? "Nothing. That is the point." : done ? "Now compare it with your last lead" : WHY[step].t}</h3>
        <p className="mt-3 leading-relaxed text-muted">
          {renter
            ? "With a Meta form, this person is a name and a number, and somebody calls them five times. Here nobody on your team spends a minute."
            : done
              ? "Open the last lead you bought. If it has a name and a number, your closer starts from zero. This one starts from an owner, a bill, a roof and a time."
              : WHY[step].b}
        </p>
      </aside>
    </div>
  );
}
