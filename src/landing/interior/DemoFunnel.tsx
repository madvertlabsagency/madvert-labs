"use client";

import { useState, useSyncExternalStore } from "react";
import { Icon } from "./ui";

/**
 * Working demo of the qualification funnel we build for interior design firms. Nothing typed or
 * selected here is sent anywhere. Open /interior-design/demo?studio=Name to show a prospect the
 * funnel under their own name.
 */
const STEPS = ["Property", "Details", "Scope", "Finish", "Timing", "Estimate", "Consultation"] as const;

const PROPERTY = ["Apartment", "Villa", "Townhouse", "Commercial"] as const;
const SCOPE = [
  { v: "Light upgrade", d: "Paint, lighting, wallpaper and cosmetic work", low: 60, high: 120 },
  { v: "Standard renovation", d: "Bathrooms, flooring, kitchen and joinery", low: 180, high: 320 },
  { v: "Full turnkey fit-out", d: "Design, build and furnishing, start to handover", low: 380, high: 650 },
] as const;
const FINISH = [
  { v: "Essential", d: "Clean, practical materials", k: 1 },
  { v: "Premium", d: "Refined materials and bespoke details", k: 1.35 },
  { v: "Signature", d: "Luxury craftsmanship and curated pieces", k: 1.8 },
] as const;
const START = ["Within 1 month", "1 to 3 months", "3 to 6 months", "Just exploring"] as const;
const DRAWINGS = ["Yes, ready", "In progress", "Not yet"] as const;
const SLOTS = ["Tue 11:00", "Tue 15:30", "Wed 10:00", "Wed 17:00", "Thu 12:30", "Thu 16:00"] as const;

const WHY = [
  { t: "The first tap is easy", b: "No name, no phone number. People answer a question about their own home because they want the price. You learn the property type before you learn who they are." },
  { t: "Size tells you the project", b: "Area, bedrooms and bathrooms are the first things your estimator asks on the phone. Here the homeowner answers them alone, at 11pm, on the sofa." },
  { t: "Scope removes the wrong jobs", b: "If you only take turnkey projects, a person who picks light upgrade can go to a different page. Your designers never have to say no by phone." },
  { t: "Finish level is the budget question", b: "Many people freeze when you ask for a budget. Asking them to choose a finish gets you the same answer without the awkward moment." },
  { t: "Timing shows who to call first", b: "Within 1 month goes to your phone straight away. Just exploring goes to the email flow, and comes back when the project is real." },
  { t: "The estimate is the reward", b: "This is why they finished the form. It also sets the price range in their head, so the first meeting does not end at the number." },
  { t: "Booked while they still care", b: "The calendar opens on the same page. No phone tag, and no waiting for someone in your office to call back." },
] as const;

const money = (n: number) => `AED ${(Math.round(n / 5000) * 5000).toLocaleString("en-US")}`;

const noStore = () => () => {};
function useStudioName() {
  const raw = useSyncExternalStore(
    noStore,
    () => new URLSearchParams(window.location.search).get("studio") ?? "",
    () => "",
  );
  return raw.replace(/[^\p{L}\p{N}&'’.\- ]/gu, "").trim().slice(0, 36) || "Your Studio";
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

function Range({ label, value, min, max, step = 1, suffix = "", onChange }: { label: string; value: number; min: number; max: number; step?: number; suffix?: string; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-[0.92rem] font-semibold">
        {label}
        <output className="text-lg font-bold text-[var(--gold)]">
          {value.toLocaleString("en-US")}
          {suffix}
        </output>
      </span>
      <input type="range" className="demo-range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function DemoFunnel() {
  const studio = useStudioName();
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ property: "", area: 3000, beds: 3, baths: 3, scope: "", finish: "", start: "", drawings: "", slot: "" });
  const set = (p: Partial<typeof a>) => setA((x) => ({ ...x, ...p }));
  /** Single-question steps move on by themselves, like the real funnel. */
  const pick = (p: Partial<typeof a>) => {
    set(p);
    window.setTimeout(() => setStep((s) => s + 1), 220);
  };

  const scope = SCOPE.find((s) => s.v === a.scope) ?? SCOPE[1];
  const finish = FINISH.find((f) => f.v === a.finish) ?? FINISH[0];
  const low = money(a.area * scope.low * finish.k);
  const high = money(a.area * scope.high * finish.k);
  const ready = [!!a.property, true, !!a.scope, !!a.finish, !!a.start && !!a.drawings, true, !!a.slot][step];
  const done = step === STEPS.length;
  const urgent = a.start === "Within 1 month" || a.start === "1 to 3 months";
  const commercial = a.property === "Commercial";
  const rows: [string, string][] = [
    ["Property", a.property],
    ["Area", `${a.area.toLocaleString("en-US")} sqft`],
    ...(commercial ? [] : ([["Rooms", `${a.beds} bed, ${a.baths} bath`]] as [string, string][])),
    ["Scope", a.scope],
    ["Finish", a.finish],
    ["Start", a.start],
    ["Drawings", a.drawings],
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      <div className="demo overflow-hidden rounded-[1.4rem] shadow-lg">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <p className="min-w-0 truncate text-lg font-semibold tracking-wide text-[var(--gold)]">{studio}</p>
          <p className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-[0.72rem] font-semibold text-white/70">Demo, nothing is sent</p>
        </div>
        <div className="h-1 bg-white/10">
          <div className="h-full bg-[var(--gold)] transition-[width] duration-300" style={{ width: `${(Math.min(step + 1, STEPS.length) / STEPS.length) * 100}%` }} />
        </div>

        <div className="flex min-h-[27rem] flex-col px-5 py-6 sm:px-7">
          {!done ? (
            <p className="text-[0.82rem] font-semibold text-white/55">
              Step {step + 1} of {STEPS.length}: {STEPS[step]}
            </p>
          ) : null}
          <div className="mt-2 flex-1" aria-live="polite">
            {step === 0 && (
              <>
                <h3 className="mb-5 text-2xl font-bold">What are we designing?</h3>
                <Options label="Property type" items={PROPERTY.map((v) => ({ v }))} value={a.property} onPick={(property) => pick({ property })} />
              </>
            )}
            {step === 1 && (
              <>
                <h3 className="mb-5 text-2xl font-bold">Tell us about the space</h3>
                <div className="space-y-5">
                  <Range label="Area" suffix=" sqft" min={500} max={15000} step={250} value={a.area} onChange={(area) => set({ area })} />
                  {!commercial && (
                    <>
                      <Range label="Bedrooms" min={0} max={8} value={a.beds} onChange={(beds) => set({ beds })} />
                      <Range label="Bathrooms" min={1} max={9} value={a.baths} onChange={(baths) => set({ baths })} />
                    </>
                  )}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <h3 className="mb-5 text-2xl font-bold">How much work does it need?</h3>
                <Options label="Project scope" cols={1} items={SCOPE} value={a.scope} onPick={(v) => pick({ scope: v })} />
              </>
            )}
            {step === 3 && (
              <>
                <h3 className="mb-5 text-2xl font-bold">Which finish do you have in mind?</h3>
                <Options label="Finish level" cols={1} items={FINISH} value={a.finish} onPick={(v) => pick({ finish: v })} />
              </>
            )}
            {step === 4 && (
              <>
                <h3 className="mb-4 text-2xl font-bold">When do you want to start?</h3>
                <Options label="Start date" items={START.map((v) => ({ v }))} value={a.start} onPick={(start) => set({ start })} />
                <h3 className="mb-3 mt-6 text-lg font-bold">Do you have drawings?</h3>
                <Options label="Drawings" cols={3} items={DRAWINGS.map((v) => ({ v }))} value={a.drawings} onPick={(drawings) => set({ drawings })} />
              </>
            )}
            {step === 5 && (
              <>
                <h3 className="text-2xl font-bold">Your estimated range</h3>
                <p className="mt-4 text-[clamp(1.7rem,4.6vw,2.6rem)] font-extrabold leading-tight tracking-tight text-[var(--gold)]">
                  {low} to {high}
                </p>
                <p className="mt-2 text-[0.88rem] text-white/60">Sample rates for the demo. In your funnel these are your own prices per sqft.</p>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[0.92rem] sm:grid-cols-3">
                  {rows.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-white/55">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {step === 6 && (
              <>
                <h3 className="text-2xl font-bold">Book your free consultation</h3>
                <p className="mb-5 mt-2 text-white/65">Pick a time and a designer will go through your estimate with you.</p>
                <Options label="Consultation time" items={SLOTS.map((v) => ({ v }))} value={a.slot} onPick={(slot) => pick({ slot })} />
              </>
            )}
            {done && (
              <>
                <h3 className="text-2xl font-bold">This is what reaches your team</h3>
                <p className="mt-2 text-white/65">It lands in your CRM and on your phone the moment they book.</p>
                <div className="mt-5 rounded-2xl bg-white p-5 text-[#0a101c]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-lg font-extrabold">New project inquiry</p>
                    <span className={`rounded-full px-3 py-1 text-[0.78rem] font-bold ${urgent ? "bg-[#dff5ea] text-[#08694a]" : "bg-[#fff1d6] text-[#7a4d00]"}`}>{urgent ? "Call today" : "Email flow, then call"}</span>
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.92rem] sm:grid-cols-3">
                    {[["Contact", "Sample homeowner"] as [string, string], ...rows, ["Estimate seen", `${low} to ${high}`] as [string, string], ["Consultation", a.slot] as [string, string]].map(([k, v]) => (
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
              className="min-h-12 rounded-xl border border-white/15 px-5 font-semibold text-white/80 disabled:invisible"
              disabled={step === 0}
              onClick={() => setStep((s) => (done ? 0 : s - 1))}
            >
              {done ? "Start again" : "Back"}
            </button>
            {done ? (
              <a href="/interior-design#book-call" className="demo-btn inline-flex items-center gap-2">
                Get this for my studio <Icon name="arrow" />
              </a>
            ) : (
              <button type="button" className="demo-btn inline-flex items-center gap-2" disabled={!ready} onClick={() => setStep((s) => s + 1)}>
                {step === 5 ? "Book a consultation" : step === 6 ? "Confirm" : "Continue"} <Icon name="arrow" />
              </button>
            )}
          </div>
        </div>
      </div>

      <aside className="card flex flex-col justify-center p-6 shadow-md sm:p-8" aria-live="polite">
        <p className="font-semibold text-accent">Why this step is here</p>
        <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight">{done ? "Now compare it with your last lead" : WHY[step].t}</h3>
        <p className="mt-3 leading-relaxed text-muted">
          {done
            ? "Open the last lead you got from Instagram. If it has a name and a number, your designer starts from zero. This one starts from a size, a scope, a finish and a meeting."
            : WHY[step].b}
        </p>
      </aside>
    </div>
  );
}
