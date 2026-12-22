import type { CSSProperties, ReactNode } from "react";
import { SOURCES, sourceNumber, type SourceKey } from "./sources";

const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  calendar: "M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 14l2 2 4-4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  play: "M8 5.5v13l10.5-6.5z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
} as const;

export function Icon({ name, className = "h-4 w-4", stroke = 2.2 }: { name: keyof typeof PATHS; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

export const delay = (ms: number) => ({ "--reveal-delay": ms }) as CSSProperties;

/** Footnote marker that links to the numbered source list at the end of the page. */
export function Cite({ k }: { k: SourceKey }) {
  return (
    <a href={`#source-${sourceNumber(k)}`} className="ml-0.5 align-super text-[0.65em] font-bold text-accent no-underline hover:underline" aria-label={`Source ${sourceNumber(k)}: ${SOURCES[k].label}`}>
      [{sourceNumber(k)}]
    </a>
  );
}

export function Heading({ id, title, children, center = false }: { id?: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <div data-reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} className="display h2">
        {title}
      </h2>
      {children ? <div className={`lead mt-5 space-y-4 ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{children}</div> : null}
    </div>
  );
}

export function BookButton({ label = "Book my strategy call", className = "", from }: { label?: string; className?: string; from: string }) {
  return (
    <a href="#book-call" className={`btn btn-primary ${className}`} data-track="strategy_call_click" data-track-label={`interior-design ${from}`}>
      <Icon name="calendar" />
      {label}
    </a>
  );
}
