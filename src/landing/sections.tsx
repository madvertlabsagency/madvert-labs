import { fallbackTestimonials } from "@/cms/fallback";
import { delay, Heading, Icon } from "./interior/ui";

/** Sections that are the same on every industry landing page. */

export function Voices() {
  const voices = fallbackTestimonials.filter((t) => !t.placeholder);
  return (
    <section aria-labelledby="clients-title" className="section-y">
      <div className="container-x">
        <Heading id="clients-title" title="What clients say about working with us">
          <p>These three run other kinds of businesses, in events, manufacturing and food. We show them because they are real people on camera.</p>
        </Heading>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {voices.map((t, i) => (
            <li key={t.id} data-reveal style={delay(i * 70)}>
              <figure>
                <video controls preload="none" playsInline poster={t.posterUrl} className="aspect-[4/5] w-full rounded-2xl bg-[#05080e] object-cover" aria-label={`Video testimonial from ${t.name}, ${t.business}`}>
                  <source src={t.videoUrl} type="video/mp4" />
                </video>
                <blockquote className="mt-4 text-lg font-semibold leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-2 text-muted">
                  {t.name}, {t.business}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Fit({ title, yes, no }: { title: string; yes: string[]; no: string[] }) {
  return (
    <section aria-labelledby="fit-title" className="section-y border-t border-line bg-bg-2">
      <div className="container-x">
        <Heading id="fit-title" title={title} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { t: "Let’s talk if", icon: "check" as const, c: "text-accent", l: yes },
            { t: "Please do not book if", icon: "x" as const, c: "text-red-600", l: no },
          ].map((g) => (
            <div key={g.t} className="card p-6 sm:p-8" data-reveal>
              <h3 className="text-xl font-extrabold">{g.t}</h3>
              <ul className="mt-5 space-y-3.5">
                {g.l.map((x) => (
                  <li key={x} className="flex gap-3 leading-snug">
                    <Icon name={g.icon} className={`mt-0.5 h-4 w-4 ${g.c}`} stroke={3} /> {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y border-t border-line bg-bg-2">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <Heading id="faq-title" title={title} />
        <div className="divide-y divide-line-strong border-y border-line-strong">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-2xl font-normal text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Numbered in order, so `#source-1` is the first item. The Cite markers link here. */
export function Sources({ items }: { items: { label: string; url: string; note: string }[] }) {
  return (
    <section aria-labelledby="sources-title" className="border-t border-line py-14">
      <div className="container-x">
        <h2 id="sources-title" className="text-xl font-extrabold">Where the numbers come from</h2>
        <ol className="mt-6 grid gap-x-10 gap-y-5 text-[0.92rem] md:grid-cols-2">
          {items.map((s, i) => (
            <li key={s.url} id={`source-${i + 1}`} className="flex scroll-mt-28 gap-3 target:bg-accent-soft">
              <span className="font-bold text-accent">{i + 1}</span>
              <span className="text-muted">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">
                  {s.label}
                </a>
                <br />
                {s.note}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
