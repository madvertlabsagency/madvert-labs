"use client";

import { useEffect, useRef } from "react";
import "@/styles/revamp.css";

/** Deterministic jagged bolt so server and client markup match. */
function bolt(length: number, step: number, amp: number, seed: number) {
  let r = seed;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const pts: [number, number][] = [[0, 0]];
  for (let d = step; d < length; d += step * (0.7 + Math.abs(rnd()) * 0.6)) pts.push([d, rnd() * amp]);
  pts.push([length, 0]);
  return pts;
}
const path = (pts: [number, number][], vertical = false) => pts.map(([a, b], i) => `${i ? "L" : "M"}${(vertical ? b : a).toFixed(1)} ${(vertical ? a : b).toFixed(1)}`).join("");

/** A current that runs across the page where one chapter ends and the next begins. */
export function ElectricSeam({ seed = 7 }: { seed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-live", e.isIntersecting), { rootMargin: "-12% 0px -18% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const main = bolt(1200, 34, 15, seed * 7919);
  const fork = bolt(260, 26, 11, seed * 104729);
  const at = main[Math.floor(main.length * 0.62)];
  return (
    <div ref={ref} className="rv-seam" aria-hidden="true">
      <svg viewBox="0 -60 1200 120" preserveAspectRatio="none">
        <path d={path(main)} pathLength={1} className="rv-bolt rv-bolt-glow" />
        <path d={path(main)} pathLength={1} className="rv-bolt" />
        <g transform={`translate(${at[0].toFixed(1)} ${at[1].toFixed(1)}) rotate(9)`}>
          <path d={path(fork)} pathLength={1} className="rv-bolt rv-bolt-fork" />
        </g>
      </svg>
    </div>
  );
}

const RAIL = bolt(1000, 22, 7, 424243);

/** Scroll progress as a charged line down the right edge. Wide screens only. */
export function ScrollCurrent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = window.scrollY;
    let idle = 0;
    const draw = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      el.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
      if (Math.abs(y - last) > 4) {
        el.classList.add("is-hot");
        window.clearTimeout(idle);
        idle = window.setTimeout(() => el.classList.remove("is-hot"), 260);
      }
      last = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
  }, []);
  return (
    <div ref={ref} className="rv-rail" aria-hidden="true">
      <div className="rv-rail-fill">
        <svg viewBox="-12 0 24 1000" preserveAspectRatio="none">
          <path d={path(RAIL, true)} className="rv-rail-bolt" />
        </svg>
      </div>
      <span className="rv-rail-tip" />
    </div>
  );
}
