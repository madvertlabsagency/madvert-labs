import { Check, X } from "lucide-react";
import { Reveal } from "../ui/motion";

const ROWS = [
  ["Made for patches", "You explain your trade", "Patches are what we build for"],
  ["Where buyers come from", "A bit of everything", "One channel: paid ads on Meta"],
  ["What you receive", "A name and a number", "Patch type, artwork, deadline"],
  ["Who else gets the lead", "Often several shops", "Only you"],
  ["A lead that misses the rules", "You paid for it anyway", "You do not pay for it"],
  ["Ad budget and retainer", "Both on top", "Both inside one price"],
] as const;

export function Compare() {
  return (
    <section aria-labelledby="compare-title" className="section-y relative border-t border-line bg-bg-2">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <h2 id="compare-title" className="display h2">
            Why patch shops <span className="text-grad">pick us.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-md">
          <table className="w-full border-collapse text-left">
            <thead className="sr-only sm:not-sr-only sm:table-header-group">
              <tr className="text-[1rem]">
                <td className="p-5" />
                <th scope="col" className="p-5 font-bold text-muted">A typical agency or lead list</th>
                <th scope="col" className="bg-[#05080e] p-5 font-extrabold text-white">Madvert Labs</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([k, them, us]) => (
                <tr key={k} className="grid grid-cols-2 border-t border-line first:border-t-0 sm:table-row sm:first:border-t">
                  <th scope="row" className="col-span-2 px-4 pt-4 text-[1rem] font-bold sm:w-[30%] sm:p-5">{k}</th>
                  <td className="px-4 pb-4 pt-2 text-[0.95rem] text-muted sm:p-5 sm:text-[1rem]">
                    <span className="flex items-start gap-2">
                      <X className="mt-1 h-4 w-4 shrink-0 text-[#e23350]" strokeWidth={3} aria-hidden /> {them}
                    </span>
                  </td>
                  <td className="px-4 pb-4 pt-2 text-[0.95rem] font-semibold sm:bg-[#05080e] sm:p-5 sm:text-[1rem] sm:text-white">
                    <span className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent sm:text-[#3fd2ff]" strokeWidth={3.5} aria-hidden /> {us}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
