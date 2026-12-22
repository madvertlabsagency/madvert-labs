"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { track } from "@/analytics/track";
import { Button, Cta } from "@/components/ui/Button";
import { postJson } from "@/forms/submit";
import { DownloadPdf, ToolLeadDialog } from "./ToolLead";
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
          {report ? (
            <DownloadPdf
              name={SITE_AUDIT_NAME}
              filename={`madvert-labs-audit-${report.host.replace(/[^a-z\d.-]/gi, "-")}.pdf`}
              build={() => import("@/tools/site-audit/pdf").then((m) => m.auditPdf(report))}
            />
          ) : null}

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
            <ToolLeadDialog
              key={preview.checkedAt}
              open={popup}
              title={preview.locked.length ? `See the other ${preview.locked.length} ${preview.locked.length === 1 ? "problem" : "problems"} and how to fix them` : "Open your full report"}
              text={`The full report for ${preview.host} opens here straight away, with the fix for each problem and a PDF you can download.`}
              endpoint="/api/tools/site-audit/report"
              payload={{ url: preview.url }}
              name={SITE_AUDIT_NAME}
              slug="free-seo-audit"
              source={SITE_AUDIT_SOURCE}
              onClose={closePopup}
              onDone={(res) => {
                setPopup(false);
                setReport(res.report as AuditReport);
              }}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
