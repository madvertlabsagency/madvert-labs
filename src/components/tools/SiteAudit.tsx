"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { track, trackConversion, trackLeadMagnet } from "@/analytics/track";
import { Button, Cta } from "@/components/ui/Button";
import { newEventId, TextField, Turnstile } from "@/forms/Fields";
import { postJson } from "@/forms/submit";
import { groupLabels, SITE_AUDIT_NAME, SITE_AUDIT_SOURCE, type AuditCheck, type AuditGroup, type AuditPreview, type AuditReport, type CheckStatus } from "@/tools/site-audit/types";
import "@/styles/site-audit.css";

/** The popup opens by itself once, after the visitor has had time to read the free results. */
const POPUP_DELAY_MS = 9000;
const groupOrder = Object.keys(groupLabels) as AuditGroup[];
const statusLabel: Record<CheckStatus, string> = { fail: "Fix first", warn: "Improve", pass: "Passed" };
const scoreTone = (n: number) => (n >= 80 ? "pass" : n >= 50 ? "warn" : "fail");

function Status({ status }: { status: CheckStatus }) {
  return <span className={`sa-status is-${status}`}>{statusLabel[status]}</span>;
}

function CheckItem({ check }: { check: AuditCheck }) {
  return (
    <li className="sa-check">
      <Status status={check.status} />
      <div className="min-w-0">
        <p className="font-display text-[16.5px] font-semibold text-ink">{check.title}</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2 [overflow-wrap:anywhere]">{check.finding}</p>
        {check.fix ? (
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
            <strong className="font-semibold text-ink">How to fix it: </strong>
            {check.fix}
          </p>
        ) : null}
      </div>
    </li>
  );
}

function Scores({ data }: { data: Pick<AuditPreview, "score" | "groups" | "host"> }) {
  return (
    <div className="sa-scores">
      <div className={`sa-total is-${scoreTone(data.score)}`}>
        <p className="text-[14px] text-ink-3 [overflow-wrap:anywhere]">{data.host}</p>
        <p className="sa-total-value">
          {data.score}
          <span> / 100</span>
        </p>
      </div>
      <ul className="grid content-center gap-5">
        {data.groups.map((g) => (
          <li key={g.id}>
            <p className="flex items-baseline justify-between gap-4 text-[15px] text-ink">
              <span>{g.label}</span>
              <span className="font-display font-semibold tabular-nums">{g.score}</span>
            </p>
            <div className={`sa-bar is-${scoreTone(g.score)}`} aria-hidden="true">
              <span style={{ width: `${g.score}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UnlockDialog({ open, preview, onClose, onUnlock }: { open: boolean; preview: AuditPreview; onClose: () => void; onUnlock: (r: AuditReport) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const openedAt = useRef(0);
  const eventId = useRef("");
  const titleId = useId();
  const [values, setValues] = useState({ firstName: "", email: "", phone: "" });
  const [trap, setTrap] = useState("");
  const [token, setToken] = useState<string>();
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const count = preview.locked.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      openedAt.current ||= Date.now();
      eventId.current ||= newEventId();
      d.showModal();
      trackLeadMagnet("lead_magnet_form_start", SITE_AUDIT_NAME);
    } else if (!open && d.open) d.close();
  }, [open]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    setErrors({});
    const res = await postJson("/api/tools/site-audit/report", { ...values, url: preview.url, website_confirm: trap, startedAt: openedAt.current, eventId: eventId.current, turnstileToken: token });
    setSending(false);
    if (!res.ok || !res.report) {
      setErrors(res.fields ?? {});
      setError(res.error ?? "Something went wrong. Please try again.");
      return;
    }
    trackConversion("Lead", eventId.current, { content_name: "free-seo-audit" });
    trackLeadMagnet("lead_magnet_conversion", SITE_AUDIT_NAME, { lead_source: SITE_AUDIT_SOURCE });
    onUnlock(res.report as AuditReport);
  }

  const field = (name: keyof typeof values) => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [name]: e.target.value })),
    error: errors[name]?.[0],
  });

  return (
    <dialog ref={ref} className="sa-dialog" aria-labelledby={titleId} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} noValidate className="sa-dialog-inner">
        <div className="flex items-start justify-between gap-4">
          <h3 id={titleId} className="t-h3">
            {count ? `See the other ${count} ${count === 1 ? "problem" : "problems"} and how to fix them` : "Open your full report"}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line text-ink">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">The full report for {preview.host} opens here straight away, with the fix for each problem and a PDF you can download.</p>
        <div className="mt-6 grid gap-4">
          <TextField label="First name" autoComplete="given-name" {...field("firstName")} />
          <TextField label="Email address" type="email" inputMode="email" autoComplete="email" {...field("email")} />
          <TextField label="WhatsApp number" type="tel" autoComplete="tel" optional {...field("phone")} />
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
          <label>
            Leave this field empty
            <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>
        {open ? <Turnstile onToken={setToken} /> : null}
        {error ? (
          <p role="alert" className="mt-4 text-[14px] text-danger">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" arrow disabled={sending} className="mt-6 w-full">
          {sending ? "Opening your report" : "Open My Full Report"}
        </Button>
        <p className="mt-4 text-[13px] text-ink-3">
          We may follow up about your results. Unsubscribe any time. <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link>
        </p>
      </form>
    </dialog>
  );
}

function DownloadPdf({ report }: { report: AuditReport }) {
  const [state, setState] = useState<"idle" | "working" | "failed">("idle");
  async function download() {
    setState("working");
    try {
      const { auditPdf } = await import("@/tools/site-audit/pdf");
      const href = URL.createObjectURL(new Blob([(await auditPdf(report)) as BlobPart], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = href;
      a.download = `madvert-labs-audit-${report.host.replace(/[^a-z\d.-]/gi, "-")}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 60_000);
      trackLeadMagnet("lead_magnet_download", SITE_AUDIT_NAME);
      setState("idle");
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="mt-6">
      <Button type="button" size="lg" onClick={download} disabled={state === "working"}>
        {state === "working" ? "Preparing your PDF" : "Download the PDF Report"}
      </Button>
      {state === "failed" ? (
        <p role="alert" className="mt-3 text-[14px] text-danger">
          The PDF could not be created. Please try again.
        </p>
      ) : null}
    </div>
  );
}

/** Client island for the free audit: address → free results → popup → full report → matching service. */
export function SiteAudit() {
  const [url, setUrl] = useState("");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<AuditPreview | null>(null);
  const [report, setReport] = useState<AuditReport | null>(null);
  const [popup, setPopup] = useState(false);
  const popupSeen = useRef(false);
  const results = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const openPopup = useCallback(() => {
    popupSeen.current = true;
    setPopup(true);
  }, []);
  const closePopup = useCallback(() => setPopup(false), []);

  useEffect(() => {
    if (preview || report) results.current?.focus();
  }, [preview, report]);

  useEffect(() => {
    if (!preview || report || popupSeen.current) return;
    const t = setTimeout(() => {
      // Never interrupt someone who has already opened the booking calendar or is typing.
      if (!popupSeen.current && !document.querySelector('[role="dialog"][aria-modal="true"]') && !(document.activeElement instanceof HTMLInputElement)) openPopup();
    }, POPUP_DELAY_MS);
    return () => clearTimeout(t);
  }, [preview, report, openPopup]);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (running) return;
    if (!url.trim()) {
      setError("Enter a website address, for example yourbusiness.com.");
      return;
    }
    setRunning(true);
    setError(null);
    setPreview(null);
    setReport(null);
    popupSeen.current = false;
    const res = await postJson("/api/tools/site-audit", { url });
    setRunning(false);
    if (!res.ok || !res.preview) {
      setError(res.error ?? "The audit could not finish. Please try again.");
      return;
    }
    const p = res.preview as AuditPreview;
    track("site_audit_run", { score: p.score, recommended_service: p.recommended.key });
    setPreview(p);
  }

  const shown = report ?? preview;

  return (
    <section id="audit" className="panel scroll-mt-28 p-5 sm:p-8" aria-labelledby={`${inputId}-title`}>
      <h2 id={`${inputId}-title`} className="t-h3">
        Check your website
      </h2>
      <form onSubmit={run} noValidate className="mt-6">
        <label htmlFor={inputId} className="block text-[14px] font-medium text-ink">
          Website address
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id={inputId}
            className="sa-input"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="yourbusiness.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
          />
          <Button type="submit" size="lg" disabled={running} className="sm:flex-none">
            {running ? "Checking" : "Run the Free Audit"}
          </Button>
        </div>
        {error ? (
          <p id={`${inputId}-error`} role="alert" className="mt-3 text-[14.5px] text-danger">
            {error}
          </p>
        ) : null}
        {running ? (
          <div role="status" className="mt-6">
            <p className="text-[15px] text-ink-2">Reading your page, robots.txt and sitemap. This can take up to 30 seconds.</p>
            <div className="sa-progress" aria-hidden="true">
              <span />
            </div>
          </div>
        ) : null}
      </form>

      {shown ? (
        <div ref={results} tabIndex={-1} className="mt-10 outline-none" aria-label={`Audit results for ${shown.host}`} role="region">
          <Scores data={shown} />
          {report ? <DownloadPdf report={report} /> : null}

          {report ? (
            groupOrder.map((g) => {
              const rank: Record<CheckStatus, number> = { fail: 0, warn: 1, pass: 2 };
              const items = report.checks.filter((c) => c.group === g).sort((a, b) => rank[a.status] - rank[b.status]);
              return (
                <div key={g} className="mt-10">
                  <h3 className="t-h3">{groupLabels[g]}</h3>
                  <ul className="mt-3">
                    {items.map((c) => (
                      <CheckItem key={c.id} check={c} />
                    ))}
                  </ul>
                </div>
              );
            })
          ) : preview ? (
            <>
              <h3 className="t-h3 mt-10">{preview.top.length ? "Your biggest leaks" : "No problems found on this page"}</h3>
              <ul className="mt-3">
                {preview.top.map((c) => (
                  <CheckItem key={c.id} check={c} />
                ))}
              </ul>
              <div className="sa-locked">
                <p className="font-display text-[18px] font-semibold text-ink">
                  {preview.locked.length ? `${preview.locked.length} more to fix` : "See everything we checked"}
                </p>
                {preview.locked.length ? (
                  <ul className="mt-4 grid gap-3">
                    {preview.locked.map((c) => (
                      <li key={c.id} className="flex items-start gap-3 text-[15.5px] leading-[1.7] text-ink sm:gap-4">
                        <Status status={c.status} />
                        {c.title}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="mt-4 text-[15px] text-ink-2">
                  {preview.passed} of {preview.total} checks passed. The full report explains every result and gives the fix for each problem.
                </p>
                <Button type="button" size="lg" arrow onClick={openPopup} className="mt-5">
                  Open the Full Report
                </Button>
              </div>
            </>
          ) : null}

          <div className="sa-pitch">
            <p className="font-display text-[20px] font-semibold text-ink">Where to start: {shown.recommended.name}</p>
            <p className="mt-2 max-w-[640px] text-[16px] leading-relaxed text-ink-2">{shown.recommended.reason} Bring this report to a free call and we will go through what to fix first.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Cta href="#book" track="lead_magnet_calendar_click" trackLabel="free-seo-audit">
                Book a Free Strategy Call
              </Cta>
              <Cta href={shown.recommended.path} variant="secondary" arrow={false} track="service_cta_click" trackLabel={`site_audit_${shown.recommended.key}`}>
                See the Service
              </Cta>
            </div>
          </div>
          {preview && !report ? (
            <UnlockDialog
              key={preview.checkedAt}
              open={popup}
              preview={preview}
              onClose={closePopup}
              onUnlock={(r) => {
                setPopup(false);
                setReport(r);
              }}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
