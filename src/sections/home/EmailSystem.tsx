import Image from "next/image";
import Link from "next/link";
import { EmailStand } from "@/sections/home/EmailStand";
import { Arrow } from "@/components/ui/Button";
import "@/styles/revamp.css";

const flows = ["Welcome", "Looked, did not buy", "Left the cart or the form", "After the purchase", "Gone quiet"];
const campaigns = ["New launches", "Offers and seasons", "One useful idea a week", "Client stories"];

export function EmailSystem() {
  return (
    <section id="email" className="section overflow-x-clip scroll-mt-20" aria-labelledby="email-title">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 id="email-title" data-reveal className="t-h1 !text-[clamp(32px,3.7vw,52px)]">
            Once They Visit, We Sell Until They Say Yes. <span className="t-grad">Or Unsubscribe.</span>
          </h2>
          <p data-reveal className="t-lead mt-6 max-w-[540px]">
            Most visitors will not buy today. Email keeps you in the room without paying for the same click twice. We build it in Klaviyo: the strategy, the copy, the design and the sending.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div data-reveal className="rv-lane is-flow">
              <h3 className="t-h3">Flows</h3>
              <p>Sent by what people do. 5.58% get a click.</p>
              <ol>
                {flows.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
            </div>
            <div data-reveal style={{ ["--reveal-delay" as string]: 80 }} className="rv-lane">
              <h3 className="t-h3">Campaigns</h3>
              <p>Sent by what you want to say. 1.69% get a click.</p>
              <ul>
                {campaigns.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="t-small mt-4">Click rates: Klaviyo 2026 benchmarks, mostly online stores.</p>
        </div>

        <div data-reveal="fade" className="lg:col-span-6">
          <EmailStand />
        </div>
      </div>

      <div className="container-x mt-10">
        <div className="grid gap-5 lg:grid-cols-2">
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
              {["ad-cobra", "ad-tof", "wall-astro", "ad-racing"].map((a) => (
                <Image key={a} src={`/home/${a}.webp`} alt="" width={480} height={600} sizes="160px" />
              ))}
            </div>
            <div>
              <h3 className="t-h2">E-commerce runs on volume.</h3>
              <p>New ideas have to keep coming, for ads and for email. Earthly Elementals made 162 website purchases while we tested four ad angles.</p>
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
