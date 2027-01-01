"use client";

import { useEffect, useRef } from "react";

/**
 * Muted, looping ad clip. Nothing but the poster loads until it is on screen, it pauses off
 * screen, and it stays a still under reduced motion.
 */
export function AdClip({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className={className} />;
}
