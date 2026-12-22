import type { Metadata } from "next";
import Image from "next/image";
import { fallbackTestimonials } from "@/cms/fallback";
import { JsonLd } from "@/components/seo/JsonLd";
import { DemoFunnel } from "@/landing/interior/DemoFunnel";
import { Emails } from "@/landing/interior/Emails";
import { BookingPanel, FunnelProvider, LeadPopup, StickyCta } from "@/landing/interior/Funnel";
import { FAQS, SOURCE_KEYS, SOURCES, sourceNumber } from "@/landing/interior/sources";
import { BookButton, Cite, delay, Heading, Icon } from "@/landing/interior/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site, whatsapp } from "@/lib/site";

const PATH = "/interior-design";
const TITLE = "Interior Design Leads for Studios and Fit-Out Firms | Madvert Labs";
const DESCRIPTION =
  "We build the ads, funnel, retargeting and email follow-up that bring interior design firms qualified project inquiries. 111 inquiries at AED 93 each in Dubai.";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const CASE = "/case-studies/dubai-interior-design";
const img = (n: string) => `/interior-design/${n}.webp`;

const NAV = [
  ["#problem", "The problem"],
  ["#system", "How it works"],
  ["#live-funnel", "Live funnel"],
  ["#case-study", "Case study"],
  ["#emails", "Emails"],
  ["#faq", "FAQ"],
] as const;

const BRIEF = [
  ["Property", "Villa, 6,550 sqft"],
  ["Rooms", "4 bed, 3 bath"],
  ["Scope", "Full turnkey fit-out"],
  ["Finish", "Premium"],
  ["Start", "1 to 3 months"],
  ["Consultation", "Thursday, 4:00 pm"],
];

const FUNNEL_SHOTS = [
  ["Property type", "Property type step: apartment, villa, townhouse or commercial"],
  ["Property details", "Property details step: area, bedrooms and bathrooms"],
  ["Project scope", "Project scope step: light upgrade, standard renovation or full turnkey fit-out"],
  ["Finish level", "Finish level step: essential, premium or signature"],
  ["Estimate review", "Estimate review step listing every answer"],
  ["Free consultation", "Consultation booking calendar"],
];

const RETARGET = [
  { who: "Watched the video, did not click", see: "A finished project and what it cost per sqft", ask: "Get your own estimate" },
  { who: "Opened the page, did not start", see: "A designer answering the question they are afraid to ask", ask: "Answer one question" },
  { who: "Started the form, did not finish", see: "“Your estimate is two questions away”", ask: "Finish the estimate" },
  { who: "Finished, did not book a meeting", see: "A site walk-through with your team", ask: "Pick a time" },
];

const STACK = [
  ["Offer and positioning", "One clear reason to choose you, for the projects you want more of."],
  ["Video ads", "Script, shoot direction, editing and variations every month."],
  ["Meta and Google Ads", "Media buying across Instagram, Facebook, Search and YouTube."],
  ["Landing page and funnel", "Built in your brand, with your price ranges and your rules."],
  ["Retargeting", "Separate ads for each point where people stop."],
  ["Email and WhatsApp flows", "Follow-up that runs until they book, reply or say no."],
  ["SEO and AI search", "So you also show up when they search or ask ChatGPT."],
  ["CRM and reporting", "Every inquiry in one pipeline, tracked from the ad to the signed project."],
];

export default function InteriorDesignPage() {
  const voices = fallbackTestimonials.filter((t) => !t.placeholder);
  return (
    <FunnelProvider>
      <header className="sticky top-0 z-30 border-b border-line bg-[var(--nav-bg)] backdrop-blur-xl">
        <div className="container-x flex h-[68px] items-center justify-between gap-4">
          <a href="#top" aria-label="Madvert Labs, back to top" className="shrink-0">
            <Image src="/custom-patches/brand/logo-on-light-nav.webp" alt="Madvert Labs" width={1217} height={258} priority className="h-[26px] w-auto sm:h-7" />
          </a>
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
          <div className="container-x grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
            <div>
              <h1 id="hero-title" className="display text-[clamp(2.15rem,4.6vw,4.1rem)]">
                Interior design leads that come with <span className="text-grad">a brief, not just a phone number</span>
              </h1>
              <p className="lead mt-6 max-w-xl">
                We build and run the full funnel for interior design and fit-out firms. By the time a homeowner reaches your team, you know the property, the size, the scope, the finish and the start date.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookButton from="hero" className="cta-glow" />
                <a href="#live-funnel" className="btn btn-secondary">
                  Try the live funnel
                </a>
              </div>
              <p className="mt-6 text-[0.95rem] text-muted">
                <b className="text-fg">111 qualified inquiries at AED 93 each</b> for Casa Elegance Interiors, Dubai.{" "}
                <a href="#case-study" className="font-semibold text-accent underline underline-offset-4">
                  See how
                </a>
              </p>
            </div>

            <div className="relative pb-24 sm:pb-20">
              <div className="visual-frame">
                <Image src={img("dubai-living-room")} alt="Luxury living room overlooking the Dubai skyline" width={1000} height={521} priority sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] w-full rounded-[0.85rem] object-cover object-[68%_50%]" />
              </div>
              <div className="card absolute inset-x-3 bottom-0 p-4 shadow-lg sm:inset-x-8 sm:p-5">
                <p className="flex items-center justify-between gap-3">
                  <b className="text-[1.05rem]">New project inquiry</b>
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

        {/* Problem */}
        <section id="problem" aria-labelledby="problem-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x">
            <Heading id="problem-title" title="You are getting leads. You are not getting projects.">
              <p>
                Your designer replies in five minutes. The answer is “price?”. Then “send me some designs first”. Then nothing. Your team is busy all day, and the pipeline is still empty.
              </p>
              <p>
                You are not alone in this. When Houzz asked U.S. interior designers about their top business challenges, 43% said finding prospective customers. It came ahead of the economy and rising costs.
                <Cite k="houzzIndustry" />
              </p>
            </Heading>

            <div className="mt-12 grid gap-5 lg:grid-cols-2" data-reveal>
              <div className="card p-6 sm:p-8">
                <h3 className="text-xl font-bold">What most agencies send you</h3>
                <div className="mt-5 space-y-2.5" role="img" aria-label="Example chat: hi, price? How much for a full villa? Can you send designs first? Then no reply.">
                  {["Hi", "Price?", "How much for full villa", "Can you send designs first"].map((t) => (
                    <p key={t} className="w-fit rounded-2xl rounded-bl-md bg-surface-3 px-4 py-2.5">
                      {t}
                    </p>
                  ))}
                  <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-[#d5f5e3] px-4 py-2.5">Sure! May I know the area and location please?</p>
                  <p className="pt-1 text-[0.92rem] font-semibold text-subtle">Seen 4 days ago</p>
                </div>
              </div>
              <div className="card border-accent p-6 shadow-md sm:p-8">
                <h3 className="text-xl font-bold">What your team should be opening</h3>
                <dl className="mt-5 divide-y divide-line">
                  {BRIEF.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Why quality is low */}
        <section aria-labelledby="why-title" className="section-y border-t border-line">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Heading id="why-title" title="Why the leads are bad, and why it is not your sales team">
                <p>Bad leads are usually built in before the first call. These are the four places where it happens.</p>
              </Heading>
            </div>
            <ol className="divide-y divide-line-strong border-y border-line-strong">
              {[
                {
                  t: "The form is too easy to send",
                  b: (
                    <>
                      Meta&rsquo;s instant form is set to “More Volume” by default, and it fills in the name and number from the person&rsquo;s profile. Two taps and you have a “lead” who does not remember you.
                      <Cite k="metaForms" />
                    </>
                  ),
                  f: "We ask about the project first and the phone number last.",
                },
                {
                  t: "The ad attracts everyone",
                  b: "“Free 3D design” brings people who want a free 3D design. An ad with no price, no scope and no project type tells Meta to find anybody.",
                  f: "The offer and the script call out the exact project you want.",
                },
                {
                  t: "Nobody asked the hard questions",
                  b: "Your designer finds out on the phone that it is one bedroom, a rented flat, or a project for 2029. That call cost you an hour.",
                  f: "Size, scope, finish and start date are answered before you see the lead.",
                },
                {
                  t: "The reply came too late, or only once",
                  b: (
                    <>
                      Companies that contacted a lead within an hour were nearly 7 times as likely to qualify it as those that waited longer. In the same research, 23% of companies never replied at all.
                      <Cite k="hbr" />
                    </>
                  ),
                  f: "The calendar opens on the same page, and the follow-up runs by itself.",
                },
              ].map((x) => (
                <li key={x.t} className="py-7" data-reveal>
                  <h3 className="text-[1.35rem] font-extrabold tracking-tight">{x.t}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{x.b}</p>
                  <p className="mt-3 flex items-start gap-2.5 font-semibold">
                    <Icon name="check" className="mt-1 h-4 w-4 text-accent" stroke={3} /> {x.f}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* System */}
        <section id="system" aria-labelledby="system-title" className="theme-dark section-y">
          <div className="container-x">
            <Heading id="system-title" title="How a stranger on Instagram becomes a site visit">
              <p>Performance marketing means every step is measured, and each step does one job. This is the order we build it in.</p>
            </Heading>

            <div className="mt-14 space-y-16 lg:space-y-24">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14" data-reveal>
                <div>
                  <h3 className="display h3">First, an offer worth answering</h3>
                  <p className="lead mt-4">
                    “Contact us for a quote” is not an offer. For Casa Elegance it was <b className="text-fg">“Get your interior design cost in 2 minutes”</b>. It gives the homeowner the one thing nobody wants to tell them, and it gives you their project details in return.
                  </p>
                </div>
                <blockquote className="card p-7 sm:p-9">
                  <p className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold leading-[1.1] tracking-tight">“Planning to renovate your home in Dubai, Sharjah, or Ajman?”</p>
                  <footer className="mt-4 text-muted">Opening line of the Casa Elegance video ad</footer>
                </blockquote>
              </div>

              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14" data-reveal>
                <div className="visual-frame lg:order-2">
                  <Image src={img("casa-ad-creatives")} alt="Real video ad creatives from the Casa Elegance campaign: a site engineer in a hard hat speaking to camera, and the estimate screen" width={1264} height={730} sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full rounded-[0.85rem]" />
                </div>
                <div>
                  <h3 className="display h3">Then a video ad that filters while it plays</h3>
                  <p className="lead mt-4">
                    We write the script, direct the shoot, edit it and cut several versions. A person on site in a hard hat, talking about real costs, stops a homeowner and gets skipped by everyone else.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted">
                    We put this much work into the video because creative drove 49% of the sales lift in a study of nearly 450 ad campaigns. Targeting drove 11%. Those were consumer goods, but the lesson carries over: the ad does most of the targeting.
                    <Cite k="ncs" />
                  </p>
                </div>
              </div>

              <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14" data-reveal>
                <div>
                  <h3 className="display h3">Then media buying that follows the project, not the click</h3>
                  <p className="lead mt-4">A cheap lead is easy to buy. We decide where the money goes by who finishes the funnel and who books.</p>
                </div>
                <dl className="card divide-y divide-line px-6 sm:px-8">
                  {[
                    ["Test", "Different hooks, offers and property types run side by side on a small budget."],
                    ["Cut", "Ads that bring names but no finished forms are switched off, even when the cost per lead looks good."],
                    ["Scale", "Budget moves to the ads that bring the right scope and size."],
                    ["Feed back", "We send your booked and signed projects back to Meta, so it looks for more people like them."],
                  ].map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                      <dt className="text-lg font-extrabold text-accent">{k}</dt>
                      <dd className="text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-reveal>
                <div className="max-w-3xl">
                  <h3 className="display h3">Then a landing page that does the first meeting for you</h3>
                  <p className="lead mt-4">These are the screens from the Casa Elegance funnel. Six steps, from property type to a booked consultation.</p>
                </div>
                <ol className="no-scrollbar -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:px-0">
                  {FUNNEL_SHOTS.map(([t, alt], i) => (
                    <li key={t} className="w-[17rem] shrink-0 snap-center overflow-hidden rounded-2xl border border-line lg:w-auto">
                      <Image src={img(`casa-funnel-${i + 1}`)} alt={alt} width={365} height={i < 3 ? 416 : 463} sizes="(min-width: 1024px) 390px, 272px" className="aspect-[9/10] h-auto w-full object-cover object-top" />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Live funnel */}
        <section id="live-funnel" aria-labelledby="live-title" className="section-y">
          <div className="container-x">
            <Heading id="live-title" title={<>Do not take our word for it. <span className="text-grad">Be the homeowner.</span></>}>
              <p>This is a working version of the funnel. Click through it as if you want your own home designed, and see what your team would receive at the end.</p>
            </Heading>
            <div className="mt-10">
              <DemoFunnel />
            </div>
            <p className="mt-5 text-muted">
              Want to show your partner?{" "}
              <a href="/interior-design/demo" className="font-semibold text-accent underline underline-offset-4">
                Open the funnel on its own page
              </a>
            </p>
          </div>
        </section>

        {/* Case study */}
        <section id="case-study" aria-labelledby="case-title" className="section-y border-y border-line bg-bg-2">
          <div className="container-x">
            <Heading id="case-title" title="Casa Elegance Interiors, Dubai">
              <p>
                They were struggling to generate leads, and they did not want a list of names. They wanted people with a real property and a real project. We built the offer, the video ads, the funnel and the booking step.
              </p>
            </Heading>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-line-strong bg-[var(--line-strong)] sm:grid-cols-3" data-reveal>
              {[
                ["111", "qualified inquiries"],
                ["AED 93.02", "per inquiry, about US$25"],
                ["AED 10,325", "total ad spend, about US$2,800"],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse justify-end bg-surface p-6 sm:p-8">
                  <dt className="mt-2 text-muted">{l}</dt>
                  <dd className="text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold leading-none tracking-tighter">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12" data-reveal>
              <div className="visual-frame">
                <Image src={img("casa-performance")} alt="Meta performance overview: Leads (Form) 111, per lead 93.02 dirhams, amount spent 10,325.19 dirhams, with cost per lead falling from July to September" width={1045} height={438} sizes="(min-width: 1024px) 740px, 100vw" className="h-auto w-full rounded-[0.85rem]" />
              </div>
              <div>
                <p className="text-lg leading-relaxed">
                  All 111 came through the website funnel. Each one arrived with the property type, area, bedrooms and bathrooms, drawings, scope, finish level and start date.
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">The case study counts inquiries. It does not report how many became signed projects, so we do not claim a number.</p>
                <a href={CASE} className="btn btn-secondary mt-6" data-track="case_study_open" data-track-label="interior-design">
                  Read the full case study <Icon name="arrow" className="arrow h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Instant forms */}
        <section aria-labelledby="forms-title" className="section-y">
          <div className="container-x">
            <Heading id="forms-title" title="Why we do not recommend Meta lead forms">
              <p>Meta is a great place to find homeowners. Its built-in form is a poor place to qualify them. It is made to be quick, and a project worth six figures is not a quick decision.</p>
            </Heading>
            <div className="mt-10 overflow-hidden rounded-[1.25rem] border border-line-strong bg-surface" data-reveal>
              <table className="block w-full text-left md:table">
                <thead className="block md:table-header-group">
                  <tr className="grid grid-cols-2 border-b border-line-strong md:table-row">
                    <th scope="col" className="hidden md:table-cell md:w-[24%] md:p-5"><span className="sr-only">Compared on</span></th>
                    <th scope="col" className="p-4 font-semibold md:w-[36%] md:p-5 text-muted">Meta instant form</th>
                    <th scope="col" className="bg-accent-soft p-4 font-extrabold md:p-5">Your own funnel</th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">
                  {[
                    ["First thing they do", "Confirm a pre-filled name and number", "Answer a question about their property"],
                    ["What they see of you", "One ad and a form", "Your work, your prices, your team"],
                    ["What you learn", "Contact details, unless you add questions", "Size, scope, finish, start date, drawings"],
                    ["If they stop halfway", "You can show them the ad again", "You know which step they left, and answer that doubt"],
                    ["What happens next", "Someone has to call them", "They pick a consultation time themselves"],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="grid grid-cols-2 border-b border-line last:border-0 md:table-row">
                      <th scope="row" className="col-span-2 px-4 pt-4 align-top font-bold md:p-5">{k}</th>
                      <td className="p-4 align-top text-muted md:p-5">{a}</td>
                      <td className="bg-accent-soft p-4 align-top md:p-5 font-semibold">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-3xl text-muted">
              Casa Elegance is the proof. <b className="text-fg">All 111 inquiries came through the website funnel</b>, not a Meta form. The ad did its job on Instagram, and the qualifying happened on the page.
            </p>
          </div>
        </section>

        {/* Retargeting */}
        <section aria-labelledby="retarget-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x">
            <Heading id="retarget-title" title="Most people will not book on day one. We bring them back.">
              <p>
                A kitchen takes 9.6 months to plan on average, and a living room 8.1 months.
                <Cite k="houzzHome" /> Somebody who leaves your page today may still sign with a studio in spring. Retargeting makes sure they remember yours.
              </p>
            </Heading>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {RETARGET.map((r, i) => (
                <li key={r.who} className="card p-6 sm:p-7" data-reveal style={delay(i * 60)}>
                  <h3 className="text-lg font-extrabold">{r.who}</h3>
                  <p className="mt-2 text-muted">They see: {r.see}</p>
                  <p className="mt-4 inline-block rounded-lg bg-accent-soft px-3 py-1.5 text-[0.92rem] font-bold text-accent">{r.ask}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed" data-reveal>
              Does it work? In a controlled experiment with an online home improvement seller, retargeting brought <b>14.6% more visitors</b> back to the site within four weeks.
              <Cite k="retargeting" />
            </p>
          </div>
        </section>

        {/* Emails */}
        <section id="emails" aria-labelledby="emails-title" className="section-y border-t border-line">
          <div className="container-x">
            <Heading id="emails-title" title="They stopped replying. The emails did not.">
              <p>A lead who goes quiet has not said no. They are waiting for a handover, a salary, or for two people to agree on a tile. So we keep emailing until they book, reply or say no.</p>
              <p>These are not “just following up” emails. Each one helps them plan the project, in your brand.</p>
            </Heading>
            <Emails />
            <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
              <div data-reveal>
                <h3 className="display h3">Why email, in 2026?</h3>
                <p className="lead mt-4">Because you own the list. Instagram decides who sees your post. Nobody decides who gets your email.</p>
                <ul className="mt-6 divide-y divide-line-strong border-y border-line-strong">
                  <li className="py-5">
                    <b>It pays back.</b> 35% of marketing leaders report $10 to $36 for every $1 spent on email. Another 30% report $36 to $50.
                    <Cite k="litmus" />
                  </li>
                  <li className="py-5">
                    <b>Automated beats one-off.</b> Flows got a 5.58% click rate against 1.69% for single campaigns, across Klaviyo&rsquo;s customers, mostly online stores.
                    <Cite k="klaviyo" />
                  </li>
                  <li className="py-5">
                    <b>It matches how people renovate.</b> When planning takes eight or nine months, one phone call is not a follow-up plan.
                    <Cite k="houzzHome" />
                  </li>
                </ul>
              </div>
              <div className="demo self-start overflow-hidden rounded-[1.4rem] shadow-lg" data-reveal>
                <div className="p-6 sm:p-9">
                  <p className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold leading-[1.04] tracking-tight">What does a villa fit-out really cost in Dubai?</p>
                  <p className="mt-4 text-white/70">Get the 2-page price guide: cost per sqft for each finish, what quotes leave out, and what to ask before you sign.</p>
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-[1fr_auto]" aria-hidden>
                    <span className="rounded-xl border border-white/20 px-4 py-3.5 text-white/55">Email address</span>
                    <span className="demo-btn grid place-items-center">Send me the guide</span>
                  </div>
                </div>
                <p className="border-t border-white/10 px-6 py-4 text-[0.92rem] text-white/65 sm:px-9">
                  Example of the sign-up we add to your website. It catches people who are not ready for an estimate yet, and puts them in the email flow.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Full stack */}
        <section aria-labelledby="stack-title" className="theme-dark section-y">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <Heading id="stack-title" title="One team for all of it">
                <p>When the ad agency, the web developer and the email person are three companies, each one blames the other two. We run the full stack, so there is one number to look at and one team to call.</p>
              </Heading>
              <BookButton from="stack" className="mt-8" />
            </div>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {STACK.map(([k, v]) => (
                <div key={k} className="border-t border-line-strong py-5" data-reveal>
                  <dt className="text-lg font-bold">{k}</dt>
                  <dd className="mt-1.5 text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Clients */}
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

        {/* Fit */}
        <section aria-labelledby="fit-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x">
            <Heading id="fit-title" title="We are not right for every studio" />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {[
                { t: "Let’s talk if", icon: "check" as const, c: "text-accent", l: ["You have finished projects you are proud to show", "Someone on your team can take a consultation this week", "You want bigger or better projects, not only more messages", "You will tell us which inquiries were good and which were not"] },
                { t: "Please do not book if", icon: "x" as const, c: "text-red-600", l: ["You want the cheapest cost per lead, whatever the quality", "Nobody can answer the phone or attend the meeting", "You need a signed project by next week", "You want a guarantee on how many projects you will sign"] },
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

        {/* Booking */}
        <section id="book-call" aria-labelledby="book-title" className="section-y scroll-mt-10 border-t border-line">
          <div className="container-x">
            <Heading id="book-title" center title={<>Let&rsquo;s map <span className="text-grad">your funnel</span></>}>
              <p>Tell us about your studio, then pick a time. On the call we will sketch the offer, the ad and the questions we would use for your market. The call is free.</p>
            </Heading>
            <div className="mx-auto mt-10 max-w-3xl">
              <BookingPanel />
              <p className="mt-5 text-center text-muted">
                Prefer to write first?{" "}
                <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
                  Message us on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="section-y border-t border-line bg-bg-2">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.7fr]">
            <Heading id="faq-title" title="Questions founders ask us" />
            <div className="divide-y divide-line-strong border-y border-line-strong">
              {FAQS.map((f) => (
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

        {/* Sources */}
        <section aria-labelledby="sources-title" className="border-t border-line py-14">
          <div className="container-x">
            <h2 id="sources-title" className="text-xl font-extrabold">Where the numbers come from</h2>
            <ol className="mt-6 grid gap-x-10 gap-y-5 text-[0.92rem] md:grid-cols-2">
              {SOURCE_KEYS.map((k) => (
                <li key={k} id={`source-${sourceNumber(k)}`} className="flex scroll-mt-28 gap-3 target:bg-accent-soft">
                  <span className="font-bold text-accent">{sourceNumber(k)}</span>
                  <span className="text-muted">
                    <a href={SOURCES[k].url} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">
                      {SOURCES[k].label}
                    </a>
                    <br />
                    {SOURCES[k].note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="theme-dark border-t border-line pb-28 pt-12 md:pb-12">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Image src="/custom-patches/brand/logo-on-dark.webp" alt="Madvert Labs" width={1161} height={282} className="h-8 w-auto self-start md:self-auto" />
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-muted">
            {[["/", "Main website"], [CASE, "Case study"], ["/services/meta-ads", "Meta Ads"], ["/privacy", "Privacy"]].map(([href, label]) => (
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
            name: "Interior design lead generation",
            serviceType: "Lead generation for interior design and fit-out companies",
            description: DESCRIPTION,
            url: absoluteUrl(PATH),
            provider: { "@id": `${site.url}/#organization` },
            areaServed: ["AE", "SA", "US", "GB", "CA", "PK"],
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Interior design leads", item: absoluteUrl(PATH) },
            ],
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
    </FunnelProvider>
  );
}
