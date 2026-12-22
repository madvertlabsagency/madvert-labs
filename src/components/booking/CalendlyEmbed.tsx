"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { booking } from "@/lib/site";

type CalendlyWindow = Window & {
  Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };
};

export function CalendlyEmbed({ url = booking.url, title, onBooked }: {
  url?: string;
  title: string;
  onBooked?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const confirmed = useRef(false);
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const frame = host.current?.querySelector("iframe");
      if (!frame || event.source !== frame.contentWindow || event.origin !== "https://calendly.com") return;
      if (event.data?.event !== "calendly.event_scheduled" || confirmed.current) return;
      confirmed.current = true;
      onBooked?.();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onBooked]);

  function initialize() {
    const el = host.current;
    if (!el || el.querySelector("iframe")) return;
    (window as CalendlyWindow).Calendly?.initInlineWidget({ url, parentElement: el });
    el.querySelector("iframe")?.setAttribute("title", title);
  }

  return (
    <>
      <div ref={host} className="calendly-inline-widget w-full" data-auto-load="false"
        data-url={url} style={{ minWidth: "min(320px, 100%)", height: 700 }} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={initialize} />
      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block p-3 text-sm underline">
        Open booking calendar in a new tab
      </a>
    </>
  );
}
