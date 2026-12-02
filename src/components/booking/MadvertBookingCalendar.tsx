"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/analytics/track";
import { notifyEvent } from "@/analytics/hooks";
import { booking } from "@/lib/site";
import { CalendlyEmbed } from "./CalendlyEmbed";

/**
 * The single Madvert booking calendar. Lazy: the widget iframe only mounts when it nears the viewport.
 * Tracks calendar_open once per page view, and calendar_booking_complete when the widget reports it
 * (best effort: the widget's own confirmation is the source of truth for CRM).
 */
export function MadvertBookingCalendar({
  context,
  eager = false,
  title = "Book a Business Strategy Call with Madvert Labs",
}: {
  context?: string;
  eager?: boolean;
  title?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(eager);
  useEffect(() => {
    if (show) return;
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  useEffect(() => {
    if (!show) return;
    track("calendar_open", { context, page: window.location.pathname });
    notifyEvent("calendar_opened", { context });
  }, [show, context]);

  function handleBooked() {
    track("calendar_booking_complete", { context, page: window.location.pathname });
    notifyEvent("calendar_booked", { context });
  }

  return (
    <div ref={wrap} className="relative w-full">
      {show ? (
        <CalendlyEmbed title={title} onBooked={handleBooked} />
      ) : (
        <div className="grid min-h-[820px] place-items-center rounded-[20px] bg-white/70 text-[14px] text-[#475569]">
          <a className="p-3 underline" href={booking.url} target="_blank" rel="noopener noreferrer">Open booking calendar</a>
        </div>
      )}
    </div>
  );
}
