"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, CalendarCheck, Loader2, Lock, Megaphone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { DISCOVERY_OPTIONS, EMPTY_DISCOVERY, validateDiscovery, type DiscoveryAnswers, type DiscoveryErrors } from "@/lib/application";
import { submitLead } from "@/lib/submit";
import { useBooking, type BookingInstance } from "../BookingContext";
import { EASE } from "../ui/motion";
import { Choice, Multi, Text } from "./Fields";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "error"; message: string };
type Key = keyof DiscoveryAnswers;

const FAIL_MESSAGE = "We couldn’t save your answers just yet. They are still here, so please try again.";

/** One screen per question. `auto` screens move on by themselves once an option is tapped. */
const STEPS: { id: string; keys: Key[]; auto?: boolean }[] = [
  { id: "paid_ads", keys: ["paidAds"], auto: true },
  { id: "manufacturing", keys: ["manufacturing"], auto: true },
  { id: "markets", keys: ["markets"] },
  { id: "volume", keys: ["rfqsPerMonth"], auto: true },
  { id: "revenue", keys: ["monthlyRevenue"], auto: true },
  { id: "business", keys: ["businessName", "website"] },
  { id: "contact", keys: ["fullName", "phone", "email"] },
];
const LAST = STEPS.length - 1;

export function Survey({ instance }: { instance: BookingInstance }) {
  // Field ids must be unique: this form is on the page twice.
  const p = instance === "book-call" ? "d" : "d2";
  const reduce = useReducedMotion();
  const [d, setD] = useState<DiscoveryAnswers>(EMPTY_DISCOVERY);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<DiscoveryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const started = useRef(false);
  const startedAt = useRef(0);
  // Synchronous lock + one id per application attempt: rapid clicks and retries can't create
  // a second application (the server de-duplicates on this id as well).
  const inFlight = useRef(false);
  const submissionId = useRef("");
  const advance = useRef<number | undefined>(undefined);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const { markSaved } = useBooking();
  const notReady = d.paidAds === "No";

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = crypto.randomUUID();
    return () => window.clearTimeout(advance.current);
  }, []);

  // After a move, put keyboard and screen reader focus on the new question.
  useEffect(() => {
    if (!moved.current) return;
    const t = window.setTimeout(() => {
      const el = panel.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      const top = el.getBoundingClientRect().top;
      if (top < 90 || top > window.innerHeight * 0.6) el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }, 260);
    return () => window.clearTimeout(t);
  }, [step, notReady, reduce]);

  const go = useCallback(
    (to: number) => {
      window.clearTimeout(advance.current);
      moved.current = true;
      setStep(to);
      if (to > 0) track("application_step", { step: to, question: STEPS[to].id, form_location: instance });
    },
    [instance],
  );

  const set = <K extends Key>(k: K, v: DiscoveryAnswers[K]) => {
    if (!started.current) {
      started.current = true;
      track("DiscoveryFormStarted");
      track("application_started", { form_location: instance });
    }
    setD((x) => ({ ...x, [k]: v }));
    setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));
  };
  /** Single choice screens: save, show the selection for a moment, then move on. */
  const pick = <K extends Key>(k: K, v: DiscoveryAnswers[K]) => {
    set(k, v);
    window.clearTimeout(advance.current);
    advance.current = window.setTimeout(() => go(step + 1), 280);
  };
  const toggleMarket = (v: string) => set("markets", d.markets.includes(v) ? d.markets.filter((x) => x !== v) : [...d.markets, v]);

  const next = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current || notReady) return;
    const all = validateDiscovery(d);
    const here = STEPS[step].keys.filter((k) => all[k]);
    if (here.length) {
      setErrors(Object.fromEntries(here.map((k) => [k, all[k]])));
      document.getElementById(`f-${p}_${here[0]}`)?.focus();
      return;
    }
    if (step < LAST) return go(step + 1);

    const open = STEPS.findIndex((s) => s.keys.some((k) => all[k]));
    if (open > -1) {
      setErrors(all);
      return go(open);
    }
    inFlight.current = true;
    setStatus({ kind: "submitting" });
    track("application_submitted", { form_location: instance });
    try {
      // Resolves only after the server confirms the application was saved.
      await submitLead("discovery", d, { startedAt: startedAt.current, honeypot, submissionId: submissionId.current });
      track("DiscoveryFormSubmitted");
      track("application_crm_success", { form_location: instance }, { eventId: submissionId.current });
      markSaved({ name: d.fullName, email: d.email, business: d.businessName }, instance);
      // Bring the newly revealed calendar into view once it has rendered.
      window.setTimeout(() => document.getElementById(`${instance}-calendar`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
    } catch {
      track("application_crm_failed", { form_location: instance });
      // Answers stay in the form; the same submission id is reused on retry.
      setStatus({ kind: "error", message: FAIL_MESSAGE });
      inFlight.current = false;
    }
  };

  const busy = status.kind === "submitting";

  return (
    <form noValidate onSubmit={next} className="card relative mx-auto max-w-2xl overflow-hidden shadow-lg">
      <div aria-hidden className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0 [clip:rect(0,0,0,0)]">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} name="website_confirm" />
        </label>
      </div>

      {/* Progress starts after the paid advertising screen */}
      <div
        className="h-1.5 bg-surface-3"
        role="progressbar"
        aria-label="Survey progress"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={step}
        aria-valuetext={step ? `Question ${step} of ${LAST}` : "Before you start"}
      >
        <m.div className="h-full rounded-r-full bg-grad" initial={false} animate={{ width: `${(step / (LAST + 1)) * 100 + 3}%` }} transition={{ duration: 0.45, ease: EASE }} />
      </div>

      <div ref={panel} tabIndex={-1} style={{ outline: "none" }} className="px-5 py-7 outline-none sm:min-h-[20rem] sm:px-9 sm:py-9">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={notReady ? "stop" : step}
            initial={{ opacity: 0, x: reduce ? 0 : 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -28 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            {notReady ? (
              <div className="text-center sm:py-6">
                <p className="text-[1.5rem] font-extrabold leading-tight">Then this is not the right fit today.</p>
                <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                  We only bring customers through paid advertising. When you are ready for it, come back and we will talk. If you would rather be
                  found on Google, start with our free website check.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <button type="button" className="btn btn-secondary" onClick={() => set("paidAds", "")}>
                    <ArrowLeft className="h-4 w-4" aria-hidden /> Change my answer
                  </button>
                  <a href="/tools/free-seo-audit" className="btn btn-primary">
                    Get the free SEO audit
                  </a>
                </div>
              </div>
            ) : step === 0 ? (
              <div>
                <p className="flex items-center gap-2.5 text-[1.4rem] font-extrabold leading-tight sm:text-[1.6rem]">
                  <Megaphone className="h-6 w-6 shrink-0 text-accent" aria-hidden /> Please read this first
                </p>
                <p className="mt-4 text-[1.05rem] leading-relaxed">
                  This is <strong>paid social media advertising</strong>. We run ads on Facebook and Instagram, and patch buyers come to you.
                </p>
                <ul className="mt-4 grid gap-2 text-[1rem] text-muted">
                  {["No cold calling, cold emailing or contact lists", "No free leads or free trial in advance", "No partnerships, commission or share of sales"].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <X className="mt-1 h-4 w-4 shrink-0 text-[#e23350]" strokeWidth={3.5} aria-hidden /> {t}
                    </li>
                  ))}
                </ul>
                <div id={`f-${p}_paidAds`} tabIndex={-1} role="group" aria-label="Are you ready to invest in paid advertising?" className="mt-6 grid gap-3 outline-none">
                  <button type="button" className="btn btn-primary !min-h-16 w-full !justify-between !text-left !text-[1.05rem]" onClick={() => pick("paidAds", "Yes")}>
                    Yes, I am ready to invest in paid advertising
                    <ArrowRight className="arrow h-5 w-5 shrink-0" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary w-full !text-muted"
                    onClick={() => {
                      moved.current = true;
                      set("paidAds", "No");
                      track("application_not_ready", { form_location: instance });
                    }}
                  >
                    No, I am looking for something else
                  </button>
                </div>
              </div>
            ) : STEPS[step].id === "manufacturing" ? (
              <Choice big id={`${p}_manufacturing`} label="Who makes your patches?" options={DISCOVERY_OPTIONS.manufacturing} value={d.manufacturing} onChange={(v) => pick("manufacturing", v)} error={errors.manufacturing} cols={1} />
            ) : STEPS[step].id === "markets" ? (
              <Multi big id={`${p}_markets`} label="Where are your customers?" options={DISCOVERY_OPTIONS.markets} values={d.markets} onToggle={toggleMarket} error={errors.markets} cols={3} />
            ) : STEPS[step].id === "volume" ? (
              <Choice big id={`${p}_rfqsPerMonth`} label="How many quote requests can you handle a month?" options={DISCOVERY_OPTIONS.rfqsPerMonth} value={d.rfqsPerMonth} onChange={(v) => pick("rfqsPerMonth", v)} error={errors.rfqsPerMonth} cols={2} />
            ) : STEPS[step].id === "revenue" ? (
              <Choice big id={`${p}_monthlyRevenue`} label="What does your business make a month?" options={DISCOVERY_OPTIONS.monthlyRevenue} value={d.monthlyRevenue} onChange={(v) => pick("monthlyRevenue", v)} error={errors.monthlyRevenue} cols={2} />
            ) : STEPS[step].id === "business" ? (
              <div className="grid gap-5">
                <p className="text-[1.4rem] font-extrabold leading-tight sm:text-[1.6rem]">Tell us about your business</p>
                <Text id={`${p}_businessName`} label="Business name" value={d.businessName} onChange={(v) => set("businessName", v)} error={errors.businessName} autoComplete="organization" />
                <Text id={`${p}_website`} label="Website" optional inputMode="url" value={d.website} onChange={(v) => set("website", v)} error={errors.website} placeholder="yourcompany.com" autoComplete="url" />
              </div>
            ) : (
              <div className="grid gap-5">
                <p className="text-[1.4rem] font-extrabold leading-tight sm:text-[1.6rem]">Last one. Where do we reach you?</p>
                <Text id={`${p}_fullName`} label="Your name" value={d.fullName} onChange={(v) => set("fullName", v)} error={errors.fullName} autoComplete="name" />
                <Text id={`${p}_phone`} label="WhatsApp number" type="tel" inputMode="tel" value={d.phone} onChange={(v) => set("phone", v)} error={errors.phone} autoComplete="tel" placeholder="With country code, e.g. +92 or +1" />
                <Text id={`${p}_email`} label="Email" type="email" inputMode="email" value={d.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" />
              </div>
            )}
          </m.div>
        </AnimatePresence>

        {status.kind === "error" && (
          <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[0.95rem] font-semibold text-red-600 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {status.message}
          </p>
        )}
      </div>

      {step > 0 && !notReady && (
        <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-9">
          <button type="button" className="btn btn-secondary !px-4" onClick={() => go(step - 1)} disabled={busy}>
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back
          </button>
          <span className="hidden text-[0.85rem] text-subtle sm:block">
            {step === LAST ? (
              <span className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" aria-hidden /> Your details stay private
              </span>
            ) : (
              `${step} of ${LAST}`
            )}
          </span>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Saving…
              </>
            ) : step === LAST ? (
              <>
                <CalendarCheck className="h-4 w-4" aria-hidden /> Pick a time
              </>
            ) : (
              <>
                Next <ArrowRight className="arrow h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
      )}
    </form>
  );
}
