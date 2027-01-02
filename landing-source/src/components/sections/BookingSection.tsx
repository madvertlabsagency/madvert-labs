"use client";

import { AnimatePresence, m } from "framer-motion";
import { CalendarCheck, Check } from "lucide-react";
import { BOOKING_SECTION_IDS, scrollToBooking, useBooking, type BookingInstance } from "../BookingContext";
import { EASE, Reveal } from "../ui/motion";
import { Survey } from "../forms/Survey";
import { GhlCalendar } from "./GhlCalendar";

export function BookingSection({ instance = "book-call" }: { instance?: BookingInstance }) {
  const { calendarIn } = useBooking();
  const here = calendarIn === instance;
  const elsewhere = calendarIn !== null && !here;
  const step2 = calendarIn !== null;
  const top = instance === "book-call";

  return (
    <section
      id={instance}
      aria-labelledby={`${instance}-title`}
      className={`section-y relative overflow-clip ${top ? "" : "border-t border-line"} bg-bg-2`}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--glow),transparent_65%)]" />
      </div>
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 id={`${instance}-title`} className="display h2">
              {step2 ? (
                <>
                  Now <span className="text-grad">pick a time.</span>
                </>
              ) : top ? (
                <>
                  Want this <span className="text-grad">for your shop?</span>
                </>
              ) : (
                <>
                  Ready for <span className="text-grad">more patch orders?</span>
                </>
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="lead mx-auto mt-4 max-w-xl">{step2 ? "Your answers are saved." : "Answer a few quick questions, then pick a time to talk to us."}</p>
          </Reveal>
        </div>

        <div className="mx-auto mt-8 max-w-4xl">
          <AnimatePresence mode="wait" initial={false}>
            {here ? (
              <m.div
                key="calendar"
                id={`${instance}-calendar`}
                className="card scroll-mt-24 p-2 shadow-lg sm:p-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className="px-3 pb-5 pt-4 text-center sm:pt-3">
                  <p className="chip chip-accent mx-auto !text-[0.66rem] uppercase !tracking-[0.16em]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> Application received
                  </p>
                  <h3 className="display mt-4 text-[clamp(1.35rem,3.2vw,2.1rem)]">
                    One Last Step: <span className="text-grad">Book Your Discovery Call</span>
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-[0.95rem] leading-relaxed text-muted">
                    Choose a time that works for you and we will walk through your shop together.
                  </p>
                </div>
                <GhlCalendar />
              </m.div>
            ) : elsewhere ? (
              // The calendar is already open in the other booking section; don't load it twice.
              <m.div key="elsewhere" className="card p-6 text-center shadow-md sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-lg font-bold">You&rsquo;re one step away. Pick a time for your call.</p>
                <button
                  type="button"
                  className="btn btn-primary mt-5"
                  onClick={() => scrollToBooking(BOOKING_SECTION_IDS.find((id) => id !== instance))}
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden /> Go to the calendar
                </button>
              </m.div>
            ) : (
              <m.div key="form" initial={false} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                <Survey instance={instance} />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

