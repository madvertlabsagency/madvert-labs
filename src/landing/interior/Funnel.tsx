"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ZodType } from "zod";
import { MadvertBookingCalendar } from "@/components/booking/MadvertBookingCalendar";
import { setEnhancedConversionData, track, trackConversion } from "@/analytics/track";
import { getAttribution } from "@/lib/attribution";
import { booking } from "@/lib/site";
import { applicationSchema, BUDGETS, BUSINESS_TYPES, MARKETS, NEEDS, popupSchema, PROBLEMS, PROJECT_VALUES, ROLES } from "./options";
import { Icon } from "./ui";

type Contact = { fullName: string; email: string; phone: string };
type Values = Record<string, string | string[]>;
type Errors = Record<string, string | undefined>;

/* ── Shared state: once either form is saved, the booking section shows the calendar ── */

const Ctx = createContext<{ saved: Contact | null; save: (c: Contact) => void }>({ saved: null, save: () => {} });

export function FunnelProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<Contact | null>(null);
  const save = useCallback((c: Contact) => {
    setSaved(c);
    window.setTimeout(() => document.getElementById("book-call")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  }, []);
  return <Ctx.Provider value={{ saved, save }}>{children}</Ctx.Provider>;
}

/* ── Submission: resolves only when the server confirms the lead was saved ── */

const FAIL = "We could not save your details just now. Your answers are still here, so please try again.";

function useLeadForm(kind: "application" | "popup", initial: Values) {
  const { save } = useContext(Ctx);
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [trap, setTrap] = useState("");
  const startedAt = useRef(0);
  const id = useRef("");

  const set = (k: string, value: string | string[]) => {
    if (!startedAt.current) {
      startedAt.current = Date.now();
      id.current = crypto.randomUUID();
      track("contact_form_start", { form: `interior-design-${kind}` });
    }
    setV((p) => ({ ...p, [k]: value }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (k: string, item: string) => {
    const list = v[k] as string[];
    set(k, list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };
  /** Validates only `keys`; focuses the first problem. */
  const check = (schema: ZodType, keys: string[]) => {
    const r = schema.safeParse(v);
    const found: Errors = {};
    if (!r.success) for (const i of r.error.issues) if (keys.includes(String(i.path[0]))) found[String(i.path[0])] ??= i.message;
    setErrors(found);
    const first = keys.find((k) => found[k]);
    if (first) document.getElementById(`${kind}-${first}`)?.focus();
    return !first;
  };
  const send = async () => {
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/interior-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, submissionId: id.current, startedAt: startedAt.current, website_confirm: trap, attribution: getAttribution(), answers: v }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error();
      const contact = { fullName: String(v.fullName), email: String(v.email), phone: String(v.phone) };
      setEnhancedConversionData(contact);
      trackConversion("Lead", id.current, { content_name: `interior-design-${kind}` });
      track("contact_form_complete", { form: `interior-design-${kind}` });
      save(contact);
    } catch {
      setStatus("failed");
    }
  };
  return { v, errors, status, set, toggle, check, send, trap, setTrap, kind };
}
type Form = ReturnType<typeof useLeadForm>;

/* ── Fields ── */

function Trap({ f }: { f: Form }) {
  return (
    <label className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden>
      Leave this empty
      <input tabIndex={-1} autoComplete="off" value={f.trap} onChange={(e) => f.setTrap(e.target.value)} name="website_confirm" />
    </label>
  );
}

function ErrorText({ f, k }: { f: Form; k: string }) {
  return f.errors[k] ? (
    <p id={`${f.kind}-${k}-error`} role="alert" className="mt-1.5 text-[0.85rem] font-semibold text-red-600">
      {f.errors[k]}
    </p>
  ) : null;
}

function Text({ f, k, label, ...input }: { f: Form; k: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={`${f.kind}-${k}`} className="mb-2 block text-[0.92rem] font-bold">
        {label}
      </label>
      <input
        {...input}
        id={`${f.kind}-${k}`}
        className="field-input"
        value={f.v[k] as string}
        onChange={(e) => f.set(k, e.target.value)}
        aria-invalid={!!f.errors[k]}
        aria-describedby={f.errors[k] ? `${f.kind}-${k}-error` : undefined}
      />
      <ErrorText f={f} k={k} />
    </div>
  );
}

function Pick({ f, k, label, options, multi = false, cols = "sm:grid-cols-2" }: { f: Form; k: string; label: string; options: readonly string[]; multi?: boolean; cols?: string }) {
  const value = f.v[k];
  return (
    <div>
      <p id={`${f.kind}-${k}-label`} className="mb-2.5 text-[0.92rem] font-bold">
        {label} {multi ? <span className="font-normal text-subtle">(choose all that apply)</span> : null}
      </p>
      <div id={`${f.kind}-${k}`} tabIndex={-1} role={multi ? "group" : "radiogroup"} aria-labelledby={`${f.kind}-${k}-label`} className={`grid gap-2 outline-none ${cols}`}>
        {options.map((o) => {
          const on = multi ? (value as string[]).includes(o) : value === o;
          return (
            <button
              key={o}
              type="button"
              role={multi ? "checkbox" : "radio"}
              aria-checked={on}
              onClick={() => (multi ? f.toggle(k, o) : f.set(k, o))}
              className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-[0.92rem] font-semibold leading-tight transition-colors ${
                on ? "border-accent bg-accent-soft text-fg" : "border-line-strong bg-surface text-muted hover:border-accent hover:text-fg"
              }`}
            >
              <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center border ${multi ? "rounded-[5px]" : "rounded-full"} ${on ? "border-transparent bg-grad text-navy" : "border-line-strong"}`}>
                {on ? <Icon name="check" className="h-3 w-3" stroke={3.5} /> : null}
              </span>
              {o}
            </button>
          );
        })}
      </div>
      <ErrorText f={f} k={k} />
    </div>
  );
}

function Failed({ f }: { f: Form }) {
  return f.status === "failed" ? (
    <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[0.92rem] font-semibold text-red-700">
      {FAIL}
    </p>
  ) : null;
}

/* ── Booking section: 3 short steps, then the calendar ── */

const FORM_STEPS = [
  { title: "Your business", keys: ["businessTypes", "markets"] },
  { title: "Your projects", keys: ["projectValue", "problem", "adBudget"] },
  { title: "Your details", keys: ["fullName", "role", "businessName", "website", "email", "phone"] },
];

export function BookingPanel() {
  const { saved } = useContext(Ctx);
  return saved ? <Calendar contact={saved} /> : <ApplicationForm />;
}

function ApplicationForm() {
  const f = useLeadForm("application", { businessTypes: [], markets: [], projectValue: "", problem: "", adBudget: "", fullName: "", role: "", businessName: "", website: "", email: "", phone: "" });
  const [step, setStep] = useState(0);
  const last = step === FORM_STEPS.length - 1;
  const top = useRef<HTMLFormElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.check(applicationSchema, FORM_STEPS[step].keys)) return;
    if (last) return void f.send();
    setStep(step + 1);
    top.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <form ref={top} noValidate onSubmit={submit} className="card relative scroll-mt-24 shadow-lg">
      <Trap f={f} />
      <div className="border-b border-line px-5 py-4 sm:px-8">
        <p className="flex justify-between gap-3 text-[0.9rem] font-semibold">
          <span>{FORM_STEPS[step].title}</span>
          <span className="text-subtle">
            {step + 1} of {FORM_STEPS.length}, then pick a time
          </span>
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-3">
          <div className="h-full rounded-full bg-grad transition-[width] duration-300" style={{ width: `${((step + 1) / (FORM_STEPS.length + 1)) * 100}%` }} />
        </div>
      </div>

      <div className="grid gap-6 px-5 py-6 sm:px-8 sm:py-8">
        {step === 0 && (
          <>
            <Pick f={f} k="businessTypes" label="What kind of interior design business do you run?" options={BUSINESS_TYPES} multi />
            <Pick f={f} k="markets" label="Where are your clients?" options={MARKETS} multi cols="grid-cols-2 sm:grid-cols-3" />
          </>
        )}
        {step === 1 && (
          <>
            <Pick f={f} k="projectValue" label="What is a usual project worth to you?" options={PROJECT_VALUES} cols="grid-cols-2 sm:grid-cols-3" />
            <Pick f={f} k="problem" label="What is the biggest problem right now?" options={PROBLEMS} />
            <Pick f={f} k="adBudget" label="What do you spend on ads per month?" options={BUDGETS} cols="grid-cols-2 sm:grid-cols-3" />
          </>
        )}
        {last && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Text f={f} k="fullName" label="Your name" autoComplete="name" />
              <Text f={f} k="businessName" label="Business name" autoComplete="organization" />
              <Text f={f} k="email" label="Work email" type="email" autoComplete="email" />
              <Text f={f} k="phone" label="Phone or WhatsApp, with country code" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" />
            </div>
            <Text f={f} k="website" label="Website or Instagram" placeholder="yourstudio.com or @yourstudio" />
            <Pick f={f} k="role" label="Your role" options={ROLES} cols="grid-cols-2" />
          </>
        )}
        <Failed f={f} />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-5 sm:px-8">
        {step > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>
            Back
          </button>
        ) : (
          <p className="flex items-center gap-1.5 text-[0.85rem] text-subtle">
            <Icon name="lock" className="h-3.5 w-3.5" /> Takes about a minute
          </p>
        )}
        <button type="submit" className="btn btn-primary" disabled={f.status === "sending"}>
          {f.status === "sending" ? "Saving…" : last ? "See available times" : "Continue"} <Icon name="arrow" className="arrow h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function Calendar({ contact }: { contact: Contact }) {
  const [first, ...rest] = contact.fullName.trim().split(/\s+/);
  const q = new URLSearchParams({ first_name: first, last_name: rest.join(" "), email: contact.email, phone: contact.phone });
  return (
    <div className="card p-2 shadow-lg sm:p-4">
      <div className="px-3 pb-5 pt-5 text-center" role="status">
        <h3 className="display h3">Thanks, {first}. Now pick your time.</h3>
        <p className="mx-auto mt-3 max-w-xl text-muted">Your answers are saved, so we will come prepared. Choose a slot below to confirm the call.</p>
      </div>
      <MadvertBookingCalendar eager context="interior-design" url={`${booking.url}?${q}`} title="Book your interior design strategy call with Madvert Labs" />
      <p className="py-3 text-center text-[0.9rem] text-muted">
        Calendar not showing?{" "}
        <a className="font-semibold text-accent underline underline-offset-4" href={booking.url} target="_blank" rel="noopener noreferrer">
          Open it in a new tab
        </a>
      </p>
    </div>
  );
}

/* ── Sticky call button: hidden while the booking section is on screen ── */

function useBookingVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = document.getElementById("book-call");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return visible;
}

export function StickyCta() {
  const booking = useBookingVisible();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const show = scrolled && !booking;
  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[var(--nav-bg)] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 md:inset-x-auto md:bottom-6 md:right-6 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none ${show ? "" : "translate-y-[200%]"}`}
    >
      <a href="#book-call" className="btn btn-primary cta-glow w-full md:!rounded-full md:!px-7" data-track="strategy_call_click" data-track-label="interior-design sticky">
        <Icon name="calendar" /> Book my strategy call
      </a>
    </div>
  );
}

/* ── Popup: exit intent on desktop, deep scroll or time on any device. Once every 7 days. ── */

const POPUP_KEY = "mv_interior_popup";
const WEEK = 7 * 864e5;

export function LeadPopup() {
  const { saved } = useContext(Ctx);
  const ref = useRef<HTMLDialogElement>(null);
  const f = useLeadForm("popup", { fullName: "", email: "", phone: "", needs: [] });

  useEffect(() => {
    if (saved) {
      ref.current?.close();
      return;
    }
    try {
      if (Date.now() - Number(localStorage.getItem(POPUP_KEY) ?? 0) < WEEK) return;
    } catch {}
    let shown = false;
    const open = () => {
      const book = document.getElementById("book-call")?.getBoundingClientRect();
      const busy = (book && book.top < window.innerHeight && book.bottom > 0) || document.activeElement?.matches("input");
      if (shown || busy || !ref.current || ref.current.open) return;
      shown = true;
      try {
        localStorage.setItem(POPUP_KEY, String(Date.now()));
      } catch {}
      ref.current.showModal();
      track("lead_magnet_view", { lead_magnet_name: "interior-design-popup" });
    };
    const onLeave = (e: MouseEvent) => e.clientY <= 0 && !e.relatedTarget && open();
    const onScroll = () => window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) > 0.55 && open();
    const t = window.setTimeout(open, 45_000);
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [saved]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="popup-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[min(56rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-[1.4rem] bg-surface p-0 text-fg shadow-lg backdrop:bg-[#03060b]/70 backdrop:backdrop-blur-sm"
    >
      <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-[1fr_1.25fr]">
        <div className="relative hidden bg-[url(/interior-design/dubai-living-room.webp)] bg-cover bg-[72%_50%] md:block" aria-hidden />
        <form
          noValidate
          className="relative p-5 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (f.check(popupSchema, ["fullName", "email", "phone", "needs"])) void f.send();
          }}
        >
          <Trap f={f} />
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-muted hover:bg-surface-2">
            <Icon name="x" className="h-5 w-5" />
          </button>
          <h2 id="popup-title" className="display pr-10 text-[clamp(1.5rem,3.2vw,2.1rem)]">
            Build your client acquisition funnel with Madvert Labs
          </h2>
          <p className="mt-3 text-muted">Tell us which part you need. We will show you what it looks like for your studio on a free call.</p>
          <div className="mt-5 grid gap-4">
            <Pick f={f} k="needs" label="What do you need?" options={NEEDS} multi cols="grid-cols-2" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Text f={f} k="fullName" label="Your name" autoComplete="name" />
              <Text f={f} k="phone" label="WhatsApp" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" />
            </div>
            <Text f={f} k="email" label="Work email" type="email" autoComplete="email" />
            <Failed f={f} />
            <button type="submit" className="btn btn-primary w-full" disabled={f.status === "sending"}>
              {f.status === "sending" ? "Saving…" : "Continue to the calendar"} <Icon name="arrow" className="arrow h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
