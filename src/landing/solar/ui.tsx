import { Icon } from "../interior/ui";
import { SOURCES, sourceNumber, type SourceKey } from "./sources";

export { delay, Heading, Icon } from "../interior/ui";

/** Footnote marker that links to the numbered source list at the end of the page. */
export function Cite({ k }: { k: SourceKey }) {
  return (
    <a href={`#source-${sourceNumber(k)}`} className="ml-0.5 align-super text-[0.65em] font-bold text-accent no-underline hover:underline" aria-label={`Source ${sourceNumber(k)}: ${SOURCES[k].label}`}>
      [{sourceNumber(k)}]
    </a>
  );
}

export function BookButton({ label = "Book my strategy call", className = "", from }: { label?: string; className?: string; from: string }) {
  return (
    <a href="#book-call" className={`btn btn-primary ${className}`} data-track="strategy_call_click" data-track-label={`solar ${from}`}>
      <Icon name="calendar" />
      {label}
    </a>
  );
}
