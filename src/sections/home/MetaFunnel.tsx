"use client";

import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/ui/Button";
import { StageTabs } from "@/components/story/StageTabs";
import { AdClip } from "@/components/visuals/AdClip";
import { MetaLogo } from "@/components/visuals/brand-marks";
import "@/styles/revamp.css";

/* Four audiences, four messages. Every clip and email is real work for a client or for ourselves. */
const stages = [
  {
    tag: "Top of funnel",
    who: "Strangers",
    title: "They do not know you. Do not sell yet.",
    body: "Stop the thumb first. This one opens on the patch in a hand, then on a jacket, then on a cap. The buyer sees their own logo there before you ask for anything.",
    audience: "New people. Past buyers are excluded.",
    creative: "Hooks, problems, stories",
    clip: "ad-cobra",
    brand: "American Custom Patch",
    mark: "AC",
    cta: "Learn more",
  },
  {
    tag: "Middle of funnel",
    who: "Interested",
    title: "They clicked, then left.",
    body: "They already raised a hand, so the first ad again is wasted money. Show proof. Here Dr. Shahid Qureshi is in the room, teaching entrepreneurship at KFC Pakistan.",
    audience: "Video viewers, page visitors, people who engaged",
    creative: "Proof, comparison, education",
    clip: "ad-dsq",
    brand: "Dr. Shahid Qureshi",
    mark: "SQ",
    cta: "See the proof",
  },
  {
    tag: "Bottom of funnel",
    who: "Almost bought",
    title: "Something stopped them. Name it.",
    body: "For Earthly Elementals the worry was risk, so the ad asks “Whose risk is it?” and answers it: parcel first, payment after.",
    audience: "Cart, checkout and form starters",
    creative: "Guarantee, offer, reviews",
    clip: "ad-risk",
    brand: "Earthly Elementals",
    mark: null,
    cta: "Order now",
  },
  {
    tag: "After the sale",
    who: "Customers",
    title: "They bought once. Most stop here.",
    body: "You already paid to win this person. Move them onto a list you own, and keep selling for as long as they stay on it.",
    audience: "Buyers, leads, people gone quiet",
    creative: "Refills, launches, useful emails",
    clip: null,
    brand: "",
    mark: null,
    cta: "",
  },
] as const;

/* A mixed wall: patches, real estate, interiors, education, supplements and our own ads. */
const wall: { src: string; w: number; clip?: boolean }[] = [
  { src: "wall-wolf", w: 158 },
  { src: "wall-estate", w: 280 },
  { src: "ad-dsq", w: 224, clip: true },
  { src: "wall-pvc", w: 280 },
  { src: "wall-astro", w: 158 },
  { src: "ad-tof", w: 224, clip: true },
  { src: "wall-oasis", w: 280 },
  { src: "wall-guide", w: 158 },
  { src: "ad-racing", w: 224, clip: true },
  { src: "wall-five", w: 280 },
  { src: "wall-tough", w: 158 },
];

const WIDTHS = [100, 78, 58, 42];

function Stage({ active }: { active: number }) {
  const s = stages[active];
  return (
    <div className="rv-mf" data-stage={active}>
      <div className="rv-mf-glow" />
      <ol className="rv-mf-funnel">
        {stages.map((x, i) => (
          <li key={x.tag} className={i === active ? "is-on" : i < active ? "is-done" : ""} style={{ width: `${WIDTHS[i]}%` }}>
            <span>{x.who}</span>
          </li>
        ))}
      </ol>
      <div className="rv-phone">
        <div className="rv-phone-screen">
          {s.clip ? (
            <div key={s.clip} className="rv-post">
              <div className="rv-post-head">
                <span className="rv-post-ava">
                  {s.mark ?? <Image src="/home/logo-earthly.webp" alt="" width={24} height={19} />}
                </span>
                <span>
                  <b>{s.brand}</b>
                  <small>Sponsored</small>
                </span>
              </div>
              <AdClip src={`/home/${s.clip}.mp4`} poster={`/home/${s.clip}.webp`} className="rv-post-media" />
              <div className="rv-post-cta">
                {s.cta}
                <svg viewBox="0 0 8 12" width="7" height="11">
                  <path d="m1.5 1.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ) : (
            <div key="inbox" className="rv-inbox">
              <b>Inbox</b>
              <Image src="/home/full-c2.webp" alt="" width={520} height={3584} sizes="260px" className="rv-inbox-mail" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function MetaFunnel() {
  return (
    <section id="meta-funnel" className="section overflow-x-clip !pb-0" aria-labelledby="mf-title">
      <div className="container-x">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MetaLogo className="h-9 w-auto" uid="mf" />
            <h2 id="mf-title" data-reveal className="t-h1 mt-6">
              One Message for Everyone Is How <span className="t-grad">Meta Budgets Leak.</span>
            </h2>
          </div>
          <p data-reveal className="t-body lg:col-span-4 lg:pb-2">
            A stranger and someone who almost bought are two different audiences. Here is what each one should see, in ads we made.
          </p>
        </div>
        <div className="mt-10">
          <StageTabs
            label="Four audiences"
            stage={(a) => <Stage active={a} />}
            steps={stages.map((s) => ({
              tag: s.tag,
              title: s.title,
              body: (
                <>
                  <p className="t-body">{s.body}</p>
                  <dl className="rv-facts">
                    <div>
                      <dt>Audience</dt>
                      <dd>{s.audience}</dd>
                    </div>
                    <div>
                      <dt>Creative</dt>
                      <dd>{s.creative}</dd>
                    </div>
                  </dl>
                </>
              ),
            }))}
          />
        </div>
      </div>

      <div className="rv-wall" aria-hidden="true">
        <div>
          {[0, 1].map((k) =>
            wall.map((c) => (
              <span key={`${c.src}${k}`} style={{ width: c.w }}>
                {c.clip ? (
                  <AdClip src={`/home/${c.src}.mp4`} poster={`/home/${c.src}.webp`} className="h-full w-full object-cover" />
                ) : (
                  <Image src={`/home/${c.src}.webp`} alt="" fill sizes="280px" className="object-cover" />
                )}
              </span>
            )),
          )}
        </div>
      </div>

      <div className="container-x mt-14">
        <figure data-theme="dark" data-reveal className="rv-quote">
          <div className="rv-quote-art" aria-hidden="true">
            <Image src="/home/neon-funnel.webp" alt="" width={640} height={727} sizes="(min-width:1024px) 400px, 70vw" />
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} className="rv-coin" style={{ ["--i" as string]: i }} />
            ))}
          </div>
          <div className="rv-quote-copy">
            <blockquote>
              <p className="t-h2">
                As a founder, I have learned this. Brands spend the whole Meta budget chasing new people.{" "}
                <span className="t-grad">Nobody goes back for the ones who already showed interest. That is the leak.</span>
              </p>
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-4">
              <Image src="/images/usama-abbas-dahri-portrait.webp" alt="" width={96} height={96} className="h-12 w-12 rounded-full object-cover object-top" />
              <span>
                <b className="block font-display text-[15px] text-ink">Usama Abbas Dahri</b>
                <span className="text-[14px] text-ink-3">Founder, Madvert Labs</span>
              </span>
            </figcaption>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Cta href="/services/meta-ads" variant="secondary" track="service_cta_click" trackLabel="home_meta_funnel">
              See how we run Meta ads
            </Cta>
            <Link href="/about/usama-abbas-dahri" className="inline-flex min-h-11 items-center text-[15px] font-medium text-accent-text underline-offset-4 hover:underline">
              Meet Usama
            </Link>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
