"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useInView } from "@/animations/useActiveStep";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import "@/styles/revamp.css";

/* Real, complete emails from our own flows, top to footer. */
const mails = [
  { src: "a2", h: 3386, name: "Welcome email: The Click Is Not the Client" },
  { src: "a1", h: 3348, name: "Welcome email: How Many No’s?" },
  { src: "c2", h: 3584, name: "Lead email: Three Numbers" },
  { src: "ci1", h: 3094, name: "Interior design email: Got It" },
];

/** Four tall emails standing together: one in front, one each side, one behind. They trade places. */
export function EmailStand() {
  const [front, setFront] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>("-15% 0px -15% 0px");
  useEffect(() => {
    if (!inView || held || reduce) return;
    const t = setTimeout(() => setFront((f) => (f + 1) % mails.length), 5200);
    return () => clearTimeout(t);
  }, [inView, held, reduce, front]);
  return (
    <div ref={ref} className="rv-stand" role="group" aria-label="Emails we designed" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      {mails.map((m, i) => (
        <button key={m.src} type="button" aria-label={m.name} aria-pressed={i === front} data-pos={(i - front + mails.length) % mails.length} onClick={() => setFront(i)}>
          <Image src={`/home/full-${m.src}.webp`} alt="" width={520} height={m.h} sizes="(min-width:1024px) 300px, 52vw" className={inView ? "is-run" : ""} />
        </button>
      ))}
      <span className="rv-stand-floor" />
    </div>
  );
}
