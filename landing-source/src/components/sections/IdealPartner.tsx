import { Check, Minus } from "lucide-react";
import { Reveal } from "../ui/motion";

const GOOD = [
  "You make custom patches, or reliably get them made.",
  "You sell to U.S. customers, or can ship to them.",
  "You have room for more orders.",
  "You can send a quote the same day.",
  "You are ready to invest in paid advertising.",
];
const NOT = [
  "You are just starting and have no production yet.",
  "You only want two or three leads now and then.",
  "You want cold calling, cold email or a contact list.",
  "You want to pay by commission or a share of sales.",
  "You expect us to guarantee sales.",
];

export function IdealPartner() {
  return (
    <section id="who-its-for" aria-labelledby="fit-title" className="section-y relative border-t border-line bg-bg-2">
      <div className="container-x">
        <div className="max-w-4xl">
          <Reveal delay={0.05}>
            <h2 id="fit-title" className="display h2">
              Built for patch businesses that can <span className="text-grad">actually handle more orders.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Reveal className="card border-[var(--accent-line)] p-6 shadow-md sm:p-8">
            <p className="flex items-center gap-2.5 text-lg font-extrabold uppercase">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-grad text-navy">
                <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
              </span>
              Good fit
            </p>
            <ul className="mt-6 grid gap-3">
              {GOOD.map((g) => (
                <li key={g} className="flex items-start gap-3 text-[0.98rem] font-medium leading-snug">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="card p-6 sm:p-8">
            <p className="flex items-center gap-2.5 text-lg font-extrabold uppercase text-muted">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-surface-3 text-subtle">
                <Minus className="h-4 w-4" strokeWidth={3} aria-hidden />
              </span>
              Not a fit
            </p>
            <ul className="mt-6 grid gap-3">
              {NOT.map((g) => (
                <li key={g} className="flex items-start gap-3 text-[0.98rem] leading-snug text-muted">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-subtle" strokeWidth={3} aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
