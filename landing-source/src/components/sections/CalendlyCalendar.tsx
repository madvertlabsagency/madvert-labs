"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { BOOKING } from "@/lib/site";

export function CalendlyCalendar() {
  const host = useRef<HTMLDivElement>(null);
  const booked = useRef(false);
  useEffect(() => {
    track("CalendarViewed");
    track("calendar_viewed", { calendar_id: "30min" });
    const onMessage = (event: MessageEvent) => {
      const frame = host.current?.querySelector("iframe");
      if (!frame || event.source !== frame.contentWindow || event.origin !== "https://calendly.com") return;
      if (booked.current || event.data?.event !== "calendly.event_scheduled") return;
      booked.current = true;
      track("MeetingBooked", { calendar_id: "30min" });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  function initialize() {
    const el = host.current;
    if (!el || el.querySelector("iframe")) return;
    const calendly = (window as Window & {
      Calendly?: { initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void };
    }).Calendly;
    calendly?.initInlineWidget({ url: BOOKING.calendarUrl, parentElement: el });
    el.querySelector("iframe")?.setAttribute("title", "Book your discovery call with Madvert Labs");
  }
  return (
    <div>
      <div ref={host} className="calendly-inline-widget w-full" data-auto-load="false"
        data-url={BOOKING.calendarUrl} style={{ minWidth: "min(320px, 100%)", height: 700 }} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={initialize} />
      <a href={BOOKING.calendarUrl} target="_blank" rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-semibold text-accent underline"
        onClick={() => track("BookCallCTA", { location: "calendar_fallback" })}>
        Open booking calendar in a new tab
      </a>
    </div>
  );
}
