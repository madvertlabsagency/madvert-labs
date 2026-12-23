import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { FunnelProvider, StickyCta } from "@/landing/Funnel";
import { CreativeBars, FormVsFunnel, LateReplyScene, MediaBuying, Stack } from "@/landing/interior/Scenes";
import { Faq, Fit, Sources, Voices } from "@/landing/sections";
import { DemoFunnel } from "@/landing/solar/DemoFunnel";
import { Emails } from "@/landing/solar/Emails";
import { BookingPanel, LeadPopup } from "@/landing/solar/Funnel";
import {
  BillScene,
  CostScene,
  CreditScene,
  DayNightHome,
  DecisionTimeline,
  EmptyFormScene,
  Journey,
  OfferScene,
  RentersScene,
  RetargetAds,
  S3D,
  SharedLeadScene,
  TexasDots,
  VideoAd,
} from "@/landing/solar/Scenes";
import { FAQS, SOURCE_KEYS, SOURCES } from "@/landing/solar/sources";
import { BookButton, Cite, delay, Heading, Icon } from "@/landing/solar/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site, whatsapp } from "@/lib/site";

const PATH = "/solar-leads";
const TITLE = "Exclusive Solar Leads for Installers | Madvert Labs";
const DESCRIPTION =
  "Exclusive solar leads from your own ads and funnel: homeowners who share their bill, roof and start date. 136 applications at $13.72 each in Texas.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const TEXAS = "/case-studies/texas-solar";
const CELLSOL = "/case-studies/cellsol-energy";

const NAV = [
  ["#problem", "The problem"],
  ["#system", "How it works"],
  ["#live-funnel", "Live funnel"],
  ["#case-study", "Results"],
  ["#emails", "Emails"],
  ["#faq", "FAQ"],
] as const;

const BRIEF = [
  ["Home", "Owner"],
  ["Power bill", "$280 a month"],
  ["Roof", "Shingle, 8 years"],
  ["Shade", "None"],
  ["Wants", "Lower bill, backup"],
  ["Survey", "Thursday, 4:00 pm"],
];

const link = "font-semibold text-accent underline underline-offset-4";

export default function SolarLeadsPage() {
  return (
    <FunnelProvider niche="solar" api="solar-lead">
      <header className="sticky top-0 z-30 border-b border-line bg-[var(--nav-bg)] backdrop-blur-xl">
        <div className="container-x flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label="Madvert Labs home page" className="shrink-0">
            <Image src="/custom-patches/brand/logo-on-light-nav.webp" alt="Madvert Labs" width={1217} height={258} priority className="h-[26px] w-auto sm:h-7" />
          </Link>
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="flex gap-1">
              {NAV.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="block whitespace-nowrap rounded-lg px-3 py-2 text-[0.9rem] font-medium text-muted hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <BookButton label="Book a call" from="nav" className="btn-sm" />
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" aria-labelledby="hero-title" className="relative overflow-clip">
          <div aria-hidden className="grid-texture absolute inset-0 -z-10" />
          <div className="container-x grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
            <div>
              <h1 id="hero-title" className="display text-[clamp(2.3rem,4.9vw,4.4rem)]">
                Solar leads that come with <span className="text-grad">a roof, a bill and a date</span>
              </h1>
              <p className="lead mt-6 max-w-xl">
                We build and run the ads, the funnel and the follow-up for solar companies. Every lead is yours alone, and your team knows the home before they call.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookButton from="hero" className="cta-glow" />
                <a href="#live-funnel" className="btn btn-secondary">
                  Try the live funnel
                </a>
              </div>
              <p className="mt-6 text-[0.95rem] text-muted">
                <b className="text-fg">136 applications at $13.72 each</b> for a Texas solar company, July 2025.{" "}
                <a href="#case-study" className={link}>
                  See how
                </a>
              </p>
            </div>

            <div className="relative pb-20 sm:pb-16">
              <DayNightHome />
              <div className="card absolute inset-x-3 bottom-0 p-4 shadow-lg sm:inset-x-8 sm:p-5">
                <p className="flex items-center justify-between gap-3">
                  <b className="text-[1.05rem]">New home survey</b>
                  <span className="text-[0.8rem] text-subtle">Example</span>
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2.5 text-[0.88rem] sm:grid-cols-3">
                  {BRIEF.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-subtle">{k}</dt>
                      <dd className="font-bold leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* What changed */}
        <section aria-labelledby="change-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x">
            <Heading id="change-title" title="The tax credit is gone. The power bill is not.">
              <p>Solar got harder to sell in the U.S. this year. The reason to buy it got stronger.</p>
            </Heading>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                { s: <CreditScene />, t: "The easy pitch ended", b: <>Homeowners lost the federal credit after 2025.<Cite k="irs" /></> },
                { s: <CostScene />, t: "A customer costs more", b: <>40% more per watt in 2026, by forecast.<Cite k="woodmac" /></> },
                { s: <BillScene />, t: "The bill keeps rising", b: <>U.S. home power prices, 2026 against 2025.<Cite k="eia" /></> },
              ].map((x, i) => (
                <li key={x.t} className="card overflow-hidden shadow-md" data-reveal style={delay(i * 80)}>
                  {x.s}
                  <div className="p-6">
                    <h3 className="text-[1.35rem] font-extrabold leading-tight tracking-tight">{x.t}</h3>
                    <p className="mt-2 text-muted">{x.b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-2xl text-2xl font-extrabold leading-tight tracking-tight" data-reveal>
              So we sell the bill, not the credit. And we stop paying for people who cannot buy.
            </p>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" aria-labelledby="problem-title" className="section-y border-t border-line">
          <div className="container-x">
            <Heading id="problem-title" title="Why your closers hate the leads">
              <p>It goes wrong in four places, all before the first call.</p>
            </Heading>
            <ol className="mt-12 grid gap-5 md:grid-cols-2">
              {[
                { s: <SharedLeadScene />, t: "You bought a shared lead", b: <>On EnergySage, one shopper sees up to 4 quotes. It used to be 7.<Cite k="energysage" /></>, f: "Your ads, your page, your lead." },
                { s: <RentersScene />, t: "The ad attracts everyone", b: "“Free solar” brings people who want free solar.", f: "Our ads call out owners with a real bill." },
                { s: <EmptyFormScene />, t: "The form is too easy", b: <>Meta fills in the name and number for them.<Cite k="metaForms" /></>, f: "We ask about the home first." },
                { s: <LateReplyScene />, t: "The call came too late", b: <>Within an hour, you are nearly 7 times as likely to qualify them.<Cite k="hbr" /></>, f: "They book a time on the same page." },
              ].map((x, i) => (
                <li key={x.t} className="card overflow-hidden shadow-md" data-reveal style={delay((i % 2) * 80)}>
                  {x.s}
                  <div className="p-6 sm:p-7">
                    <h3 className="text-[1.45rem] font-extrabold leading-tight tracking-tight">{x.t}</h3>
                    <p className="mt-2 text-muted">{x.b}</p>
                    <p className="mt-4 flex items-start gap-2.5 text-[1.05rem] font-bold">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0a8a5a] text-white">
                        <Icon name="check" className="h-3.5 w-3.5" stroke={3.5} />
                      </span>
                      {x.f}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* System */}
        <section id="system" aria-labelledby="system-title" className="theme-dark section-y">
          <div className="container-x">
            <Heading id="system-title" title="How a stranger becomes a home survey" />
            <Journey />
            <div className="mt-20 space-y-20 lg:mt-28 lg:space-y-28">
              <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14" data-reveal>
                <div>
                  <h3 className="display h3">An offer worth answering</h3>
                  <p className="lead mt-4">They get a number for their own roof. You get their bill.</p>
                </div>
                <OfferScene />
              </div>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14" data-reveal>
                <VideoAd />
                <div>
                  <h3 className="display h3">A video ad that sends renters away</h3>
                  <p className="lead mt-4">Owners stop. Everyone else scrolls on.</p>
                  <div className="mt-6">
                    <CreativeBars />
                    <p className="mt-3 text-[0.9rem] text-muted">
                      Share of sales lift, across nearly 450 consumer goods campaigns.
                      <Cite k="ncs" />
                    </p>
                  </div>
                </div>
              </div>
              <div data-reveal>
                <h3 className="display h3 max-w-3xl">Media buying that follows the install, not the click</h3>
                <MediaBuying cut="Names but no surveys? Off." feedback="Signed installs teach Meta who to find next." goal={<S3D name="home" className="absolute -right-1 top-6 h-20 w-20" />} />
              </div>
            </div>
          </div>
        </section>

        {/* Live funnel */}
        <section id="live-funnel" aria-labelledby="live-title" className="section-y">
          <div className="container-x">
            <Heading id="live-title" title={<>Do not take our word for it. <span className="text-grad">Be the homeowner.</span></>}>
              <p>This funnel works. Click through it, then try it again as a renter.</p>
            </Heading>
            <div className="mt-10">
              <DemoFunnel />
            </div>
            <p className="mt-5 text-muted">
              Want to show your partner?{" "}
              <a href="/solar-leads/demo" className={link}>
                Open the funnel on its own page
              </a>
            </p>
          </div>
        </section>

        {/* Case studies */}
        <section id="case-study" aria-labelledby="case-title" className="section-y border-y border-line bg-bg-2">
          <div className="container-x">
            <Heading id="case-title" title="Same company. Same month. Two ways.">
              <p>For a Texas solar company we ran our own funnel next to a Meta form, July 2025. Each dot is one result.</p>
            </Heading>
            <TexasDots />
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14" data-reveal>
              <div className="visual-frame mx-auto w-full max-w-[21rem]">
                <Image src="/solar-leads/texas-ads-manager.webp" alt="Ads Manager, July 1 to 31, 2025. Funnel Form Texas: 136 website submit applications, $13.72 each, $1,866.50 spent. Lead Form Texas: 36 Meta leads, $15.09 each, $543.10 spent" width={560} height={830} sizes="336px" className="h-auto w-full rounded-[0.85rem]" />
              </div>
              <div>
                <p className="text-2xl font-extrabold leading-tight tracking-tight">We asked about the bill, the property and the plan to install. It still cost less.</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">The budgets were different, so this is a real result and not a lab test. The case study counts applications and leads. It does not report installs, so we do not claim a number.</p>
                <a href={TEXAS} className="btn btn-secondary mt-6" data-track="case_study_open" data-track-label="texas-solar">
                  Read the Texas case study <Icon name="arrow" className="arrow h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="sc-gold mt-14 grid items-center gap-8 rounded-[1.25rem] p-6 shadow-lg sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12" data-reveal>
              <div>
                <h3 className="text-xl font-extrabold">Cellsol Energy, Pakistan</h3>
                <p className="mt-4 text-[clamp(3.6rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-tighter text-[#ffd98a]">200+</p>
                <p className="mt-2 text-xl font-bold">qualified leads a day, at about Rs. 10 each</p>
                <p className="mt-4 text-white/80">The leads were good enough that they expanded their sales team.</p>
                <a href={CELLSOL} className="demo-btn mt-6 inline-flex items-center gap-2" data-track="case_study_open" data-track-label="cellsol-energy">
                  Read the Cellsol case study <Icon name="arrow" />
                </a>
              </div>
              <figure>
                <Image src="/solar-leads/cellsol-ads-manager.webp" alt="Ads Manager, Agricultural Solar Campaign: 569 Meta leads, PKR 9.12 per lead, PKR 5,186.94 spent" width={1012} height={342} sizes="(min-width: 1024px) 600px, 92vw" className="h-auto w-full rounded-2xl shadow-lg" />
                <figcaption className="mt-3 text-[0.92rem] text-white/75">One sample campaign, for farm solar.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Meta forms */}
        <section aria-labelledby="forms-title" className="section-y">
          <div className="container-x">
            <Heading id="forms-title" title="Why we do not start with Meta lead forms">
              <p>Meta is a great place to find homeowners. Its form is a poor place to qualify them.</p>
            </Heading>
            <FormVsFunnel brief={BRIEF} unknown={["Owner?", "Power bill", "Roof", "Survey"]} person={["Mike R.", "(512) 555-01…"]} />
            <p className="mt-8 max-w-3xl text-lg" data-reveal>
              <b>They can still work.</b> Cellsol used them, with a strong offer and quick follow-up. If your team cannot call everyone the same day, let the page do the asking.
            </p>
          </div>
        </section>

        {/* Retargeting */}
        <section aria-labelledby="retarget-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x">
            <Heading id="retarget-title" title="Most people will not book on day one. We bring them back." />
            <DecisionTimeline />
            <p className="mt-3 text-[0.9rem] text-muted">
              U.S. homeowners who asked for a solar quote online.
              <Cite k="shopper" />
              <Cite k="beacn" />
            </p>
            <div className="mt-14">
              <RetargetAds />
            </div>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7" data-reveal>
              <b className="text-grad text-[clamp(3.4rem,7vw,5.5rem)] font-extrabold leading-none tracking-tighter">+14.6%</b>
              <p className="max-w-md text-lg">
                more visitors came back within four weeks, in a controlled test with a home improvement store.
                <Cite k="retargeting" />
              </p>
            </div>
          </div>
        </section>

        {/* Emails */}
        <section id="emails" aria-labelledby="emails-title" className="section-y border-t border-line">
          <div className="container-x">
            <Heading id="emails-title" title="They stopped picking up. The emails did not.">
              <p>We email until they book, reply or say no. In your brand, with something useful each time.</p>
            </Heading>
            <Emails />
            <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div data-reveal>
                <h3 className="display h3">Quiet is not a no</h3>
                <p className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <b className="text-grad text-[clamp(3.6rem,8vw,6rem)] font-extrabold leading-none tracking-tighter">68%</b>
                  <span className="text-lg">
                    of homeowners who asked for a quote and had not installed yet were still interested.
                    <Cite k="beacn" />
                  </span>
                </p>
              </div>
              <div className="font-bold" data-reveal>
                <div className="space-y-4">
                  {([["Automated emails", 5.58, "from-[#0057e0] to-[#00b4ff]"], ["One-off campaigns", 1.69, "from-[#5c7694] to-[#8fa6bf]"]] as const).map(([l, n, c]) => (
                    <div key={l}>
                      <p className="flex justify-between">
                        <span>{l}</span>
                        <span>{n}% click</span>
                      </p>
                      <p className="mt-1.5 h-6 overflow-hidden rounded-full bg-surface-3">
                        <span className={`sc-once block h-full rounded-full bg-gradient-to-r ${c}`} style={{ width: `${(n / 5.58) * 100}%` }} />
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.9rem] font-normal text-muted">
                  Across Klaviyo&rsquo;s customers, mostly online stores.
                  <Cite k="klaviyo" />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full stack */}
        <section aria-labelledby="stack-title" className="theme-dark stack-grad section-y">
          <div className="container-x">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <Heading id="stack-title" title="One team for all of it">
                <p className="text-white/85">One number to look at. One team to call.</p>
              </Heading>
              <BookButton from="stack" className="shrink-0 self-start !bg-none !bg-white lg:self-auto" />
            </div>
            <Stack />
          </div>
        </section>

        <Voices />

        <Fit
          title="We are not right for every solar company"
          yes={["You install, or you have a crew you trust", "Someone can take a survey this week", "You are tired of racing other companies for the same name", "You will tell us which leads were good and which were not"]}
          no={["You want the cheapest lead, whatever the quality", "You want ads that promise free solar", "Nobody can call or visit", "You want a guarantee on installs"]}
        />

        {/* Booking */}
        <section id="book-call" aria-labelledby="book-title" className="section-y scroll-mt-10 border-t border-line">
          <div className="container-x">
            <Heading id="book-title" center title={<>Let&rsquo;s map <span className="text-grad">your funnel</span></>}>
              <p>Tell us about your company, then pick a time. On the call we will sketch the offer, the ad and the questions for your area. The call is free.</p>
            </Heading>
            <div className="mx-auto mt-10 max-w-3xl">
              <BookingPanel />
              <p className="mt-5 text-center text-muted">
                Prefer to write first?{" "}
                <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" className={link}>
                  Message us on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </section>

        <Faq title="Questions solar owners ask us" items={FAQS} />

        {/* Read next */}
        <section aria-labelledby="more-title" className="border-t border-line py-14">
          <div className="container-x">
            <h2 id="more-title" className="text-xl font-extrabold">Read more on solar leads</h2>
            <ul className="mt-5 grid gap-x-10 gap-y-1 md:grid-cols-2">
              {[
                ["/insights/solar-lead-qualification-questions", "Which questions qualify a solar lead before a site visit?"],
                ["/insights/solar-quote-follow-up-emails", "Solar quote follow-up emails: what to send"],
                ["/insights/facebook-lead-forms-vs-landing-pages", "Facebook lead forms vs landing pages"],
                ["/industries/solar-energy", "Solar lead generation: the full guide"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={`inline-flex min-h-11 items-center ${link}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Sources items={SOURCE_KEYS.map((k) => SOURCES[k])} />
      </main>

      <footer className="theme-dark border-t border-line pb-28 pt-12 md:pb-12">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" aria-label="Madvert Labs home page" className="self-start md:self-auto">
            <Image src="/custom-patches/brand/logo-on-dark.webp" alt="Madvert Labs" width={1161} height={282} className="h-8 w-auto" />
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-muted">
            {[["/", "Main website"], [TEXAS, "Texas case study"], [CELLSOL, "Cellsol case study"], ["/services/meta-ads", "Meta Ads"], ["/privacy", "Privacy"]].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-fg">{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <StickyCta />
      <LeadPopup />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${absoluteUrl(PATH)}#service`,
            name: "Solar lead generation funnel",
            serviceType: "Exclusive solar leads for installers",
            description: DESCRIPTION,
            url: absoluteUrl(PATH),
            provider: { "@id": `${site.url}/#organization` },
            areaServed: ["US", "PK"],
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Solar leads", item: absoluteUrl(PATH) },
            ],
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
    </FunnelProvider>
  );
}
