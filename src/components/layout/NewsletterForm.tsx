"use client";

import { useState } from "react";
import { klaviyoPublic } from "@/lib/klaviyo";

type State = "idle" | "sending" | "done" | "error";

/** Footer newsletter sign up. Uses Klaviyo's public client endpoint, which is made for the browser. */
export function NewsletterForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return setState("done"); // honeypot
    setState("sending");
    try {
      const res = await fetch(`https://a.klaviyo.com/client/subscriptions?company_id=${klaviyoPublic.companyId}`, {
        method: "POST",
        headers: { "Content-Type": "application/vnd.api+json", revision: klaviyoPublic.revision },
        body: JSON.stringify({
          data: {
            type: "subscription",
            attributes: {
              custom_source: "Website footer newsletter",
              profile: {
                data: {
                  type: "profile",
                  attributes: {
                    email: String(fd.get("email")).trim(),
                    subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
                  },
                },
              },
            },
            relationships: { list: { data: { type: "list", id: klaviyoPublic.newsletterListId } } },
          },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="mt-8 max-w-[420px] text-[15px] text-ink">
        You’re in. The first one is on its way to your inbox.
      </p>
    );
  }
  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-[420px]">
      <label htmlFor="newsletter-email" className="t-label">
        One useful marketing thing, once a week
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="h-12 w-full min-w-0 rounded-full border border-line-strong bg-transparent px-5 text-[16px] text-ink placeholder:text-ink-3"
        />
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={state === "sending"} className="h-12 shrink-0 rounded-full border border-line-strong px-6 text-[15px] font-semibold text-ink disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Sign me up"}
        </button>
      </div>
      <p role={state === "error" ? "alert" : undefined} className="mt-2 text-[12.5px] text-ink-3">
        {state === "error" ? "That didn’t go through. Please check the address and try again." : "Unsubscribe any time."}
      </p>
    </form>
  );
}
