"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useInView } from "@/animations/useActiveStep";
import { Deferred } from "@/components/perf/Deferred";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import "@/styles/revamp.css";

export type StageStep = { title: string; tag?: string; body: ReactNode };

const HOLD = 5200;

/**
 * A story told on one screen: a short list of moments beside one stage that reacts to them.
 * It plays by itself while in view, pauses under the pointer, and stops for good once the visitor
 * picks a moment. Every body shares one grid cell, so nothing on the page moves when it changes.
 */
export function StageTabs({ label, steps, stage, stageClassName = "", children }: { label: string; steps: StageStep[]; stage: (active: number) => ReactNode; stageClassName?: string; children?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [held, setHeld] = useState(false);
  const reduce = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>("-20% 0px -20% 0px");
  const playing = inView && !picked && !held && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), HOLD);
    return () => clearTimeout(t);
  }, [playing, active, steps.length]);

  return (
    <div ref={ref} className="rv-st" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div className="rv-st-copy">
        <div role="group" aria-label={label} className="rv-st-list">
          {steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-pressed={active === i}
              className={active === i ? "is-on" : ""}
              onClick={() => {
                setPicked(true);
                setActive(i);
              }}
            >
              {s.tag ? <small>{s.tag}</small> : null}
              <span>{s.title}</span>
              <i key={`${active}-${playing}`} className={active === i && playing ? "is-run" : ""} style={{ animationDuration: `${HOLD}ms` }} />
            </button>
          ))}
        </div>
        <div className="rv-st-bodies">
          {steps.map((s, i) => (
            <div key={s.title} className={active === i ? "is-on" : ""}>
              {s.body}
            </div>
          ))}
        </div>
        {children}
      </div>
      <Deferred className={`rv-st-stage ${stageClassName}`} rootMargin="600px 0px">
        {stage(active)}
      </Deferred>
    </div>
  );
}
