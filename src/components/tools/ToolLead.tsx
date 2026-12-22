"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { trackConversion, trackLeadMagnet } from "@/analytics/track";
import { Button } from "@/components/ui/Button";
import { newEventId, TextField, Turnstile } from "@/forms/Fields";
import { postJson, type SubmitResult } from "@/forms/submit";
import "@/styles/site-audit.css";

/** The popup every free tool uses: first name and email (WhatsApp optional) in exchange for the full report. */
export function ToolLeadDialog({
  open,
  title,
  text,
  endpoint,
  payload,
  name,
  slug,
  source,
  onClose,
  onDone,
}: {
  open: boolean;
  title: string;
  text: string;
  endpoint: string;
  /** Tool-specific fields sent with the lead. */
  payload: Record<string, unknown>;
  name: string;
  slug: string;
  source: string;
  onClose: () => void;
  onDone: (res: SubmitResult) => void;
}) {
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

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      openedAt.current ||= Date.now();
      eventId.current ||= newEventId();
      d.showModal();
      trackLeadMagnet("lead_magnet_form_start", name);
    } else if (!open && d.open) d.close();
  }, [open, name]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    setErrors({});
    const res = await postJson(endpoint, { ...values, ...payload, website_confirm: trap, startedAt: openedAt.current, eventId: eventId.current, turnstileToken: token });
    setSending(false);
    if (!res.ok) {
      setErrors(res.fields ?? {});
      setError(res.error ?? "Something went wrong. Please try again.");
      return;
    }
    trackConversion("Lead", eventId.current, { content_name: slug });
    trackLeadMagnet("lead_magnet_conversion", name, { lead_source: source });
    onDone(res);
  }

  const field = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [key]: e.target.value })),
    error: errors[key]?.[0],
  });

  return (
    <dialog ref={ref} className="sa-dialog" aria-labelledby={titleId} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} noValidate className="sa-dialog-inner">
        <div className="flex items-start justify-between gap-4">
          <h3 id={titleId} className="t-h3">
            {title}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 flex-none place-items-center rounded-full border border-line text-ink">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{text}</p>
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

/** Builds the PDF in the browser on click. `build` should import its PDF module lazily. */
export function DownloadPdf({ name, filename, build }: { name: string; filename: string; build: () => Promise<Uint8Array> }) {
  const [state, setState] = useState<"idle" | "working" | "failed">("idle");
  async function download() {
    setState("working");
    try {
      const [{ savePdf }, bytes] = await Promise.all([import("@/tools/pdf-kit"), build()]);
      savePdf(bytes, filename);
      trackLeadMagnet("lead_magnet_download", name);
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
