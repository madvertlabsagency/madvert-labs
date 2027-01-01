import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import "@/styles/revamp.css";

const flows = ["Welcome", "Looked, did not buy", "Left the cart or the form", "After the purchase", "Gone quiet"];
const campaigns = ["New launches", "Offers and seasons", "One useful idea a week", "Client stories"];

/* Real emails designed and written by the team. */
const columns: [string, number][][] = [
  [["a2h", 539], ["ci2h", 580], ["f3h", 485], ["e1h", 595]],
  [["ci1h", 469], ["d1h", 518], ["dp1h", 543], ["c2h", 465]],
  [["sys-leak", 527], ["cs-earthly", 470], ["b1h", 541], ["f1h", 586]],
];

const craft = [
  ["Klaviyo, set up properly", "Segments, triggers and tracking, so the right person gets the right email."],
  ["Copy that persuades", "One idea, one reason, one next step. Nothing that reads like a brochure."],
  ["An email design system", "Every email looks like your brand and ships faster than the last."],
];

export function EmailSystem() {
  return (
    <section id="email" className="section overflow-x-clip scroll-mt-20" aria-labelledby="email-title">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 id="email-title" data-reveal className="t-h1 !text-[clamp(32px,3.7vw,52px)]">
            Once They Visit, We Sell Until They Say Yes. <span className="t-grad">Or Unsubscribe.</span>
          </h2>
          <p data-reveal className="t-lead mt-6 max-w-[540px]">
            Most visitors will not buy today. Email keeps you in the room without paying for the same click twice. That is our game.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div data-reveal className="rv-lane is-flow">
              <h3 className="t-h3">Flows</h3>
              <p>Sent by what people do. Built once, working every day.</p>
              <ol>
                {flows.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
            </div>
            <div data-reveal style={{ ["--reveal-delay" as string]: 80 }} className="rv-lane">
              <h3 className="t-h3">Campaigns</h3>
              <p>Sent by what you want to say. Planned, one at a time.</p>
              <ul>
                {campaigns.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal className="rv-bench">
            <p className="font-display text-[15px] font-semibold text-ink">Clicks per email sent</p>
            <div style={{ ["--w" as string]: "100%" }}>
              <span>Flows</span>
              <i className="is-hot" />
              <b>5.58%</b>
            </div>
            <div style={{ ["--w" as string]: "30.3%" }}>
              <span>Campaigns</span>
              <i />
              <b>1.69%</b>
            </div>
            <p className="t-small">Klaviyo 2026 benchmarks, mostly online stores.</p>
          </div>
        </div>

        <div data-reveal="fade" className="rv-mails lg:col-span-6" aria-hidden="true">
          {columns.map((c, i) => (
            <div key={i} className="rv-mails-col" style={{ ["--d" as string]: `${46 + i * 9}s` }}>
              <div>
                {[0, 1].map((k) =>
                  c.map(([m, h]) => <Image key={`${m}${k}`} src={`/home/mail-${m}.webp`} alt="" width={520} height={h} sizes="(min-width:1024px) 200px, 33vw" />),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x mt-14">
        <ul className="rv-craft">
          {craft.map(([t, b], i) => (
            <li key={t} data-reveal style={{ ["--reveal-delay" as string]: i * 70 }}>
              <h3 className="t-h3">{t}</h3>
              <p className="t-body mt-2">{b}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <article data-reveal data-theme="dark" className="rv-why">
            <Image src="/interior-design/dubai-living-room.webp" alt="" fill sizes="(min-width:1024px) 620px, 92vw" className="object-cover" />
            <div>
              <h3 className="t-h2">Homes are not bought in one click.</h3>
              <p>
                Homeowners took 9.6 months on average just to plan a kitchen (Houzz, 2024). The studio that stays in touch is the one they call.
              </p>
              <Link href="/interior-design" className="group/btn">
                See the interior design funnel <Arrow />
              </Link>
            </div>
          </article>
          <article data-reveal data-theme="dark" style={{ ["--reveal-delay" as string]: 80 }} className="rv-why is-shop">
            <div className="rv-fan" aria-hidden="true">
              {["ad-tof", "ad-mof", "ad-risk", "ad-rt"].map((a) => (
                <Image key={a} src={`/home/${a}.webp`} alt="" width={480} height={600} sizes="160px" />
              ))}
            </div>
            <div>
              <h3 className="t-h2">E-commerce runs on volume.</h3>
              <p>One product, four angles, for ads and for email. Earthly Elementals made 162 website purchases while we tested them.</p>
              <Link href="/case-studies/earthly-elementals" className="group/btn">
                Read the case study <Arrow />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
