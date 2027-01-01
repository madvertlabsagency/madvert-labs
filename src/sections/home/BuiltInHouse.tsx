import Image from "next/image";
import { Cta } from "@/components/ui/Button";
import "@/styles/revamp.css";

export function BuiltInHouse() {
  return (
    <section className="section" aria-labelledby="tools-title">
      <div className="container-x">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <h2 id="tools-title" data-reveal className="t-h1 lg:col-span-8">
            When the Right Tool Does Not Exist, <span className="t-grad">We Build It.</span>
          </h2>
          <p data-reveal className="t-body lg:col-span-4 lg:pb-2">
            Our own team designs, codes and runs these. You are not waiting on another vendor.
          </p>
        </div>

        <div className="rv-tools">
          <article data-reveal className="rv-tool is-crm">
            <div>
              <h3 className="t-h2">Every client gets their own CRM.</h3>
              <p className="t-body mt-3">
                Built around how they sell. This one handles admissions for Dr. Shahid Qureshi’s academy: applications, stages, follow up and WhatsApp on one screen.
              </p>
            </div>
            <div className="rv-screen">
              <Image src="/home/tool-gce-crm.webp" alt="CRM built for Dr. Shahid Qureshi’s academy, shown with sample data" width={1400} height={664} sizes="(min-width:1024px) 760px, 92vw" />
            </div>
          </article>

          <article data-reveal className="rv-tool">
            <div>
              <h3 className="t-h3">Madvert Lens</h3>
              <p className="t-body mt-2">Creative analytics. Shows which ad brings the money, not which one looks nice.</p>
            </div>
            <div className="rv-screen">
              <Image src="/home/tool-lens.webp" alt="Madvert Lens, our creative analytics tool, ranking ads by stage" width={1400} height={568} sizes="(min-width:1024px) 620px, 92vw" />
            </div>
          </article>

          <article data-reveal style={{ ["--reveal-delay" as string]: 80 }} className="rv-tool">
            <div>
              <h3 className="t-h3">Madvert Operations</h3>
              <p className="t-body mt-2">The CRM we run our own agency on. Every lead has an owner and a next step.</p>
            </div>
            <div className="rv-screen">
              <Image src="/home/tool-crm.webp" alt="Madvert Operations leads screen, shown with sample data" width={1400} height={777} sizes="(min-width:1024px) 620px, 92vw" />
            </div>
          </article>

          <article data-reveal className="rv-tool is-pages">
            <div>
              <h3 className="t-h2">Funnels and stores that are live right now.</h3>
              <p className="t-body mt-3">An admissions funnel for an academy. A product page for a health brand. Designed for the phone first.</p>
              <Cta href="/services/tech-product-development" className="mt-7" track="service_cta_click" trackLabel="home_tools">
                See what we can build
              </Cta>
            </div>
            <div className="rv-phones">
              <span>
                <Image src="/home/site-gce-m.webp" alt="Admissions funnel for the Global Certificate in Entrepreneurship, on mobile" width={520} height={1125} sizes="230px" />
              </span>
              <span>
                <Image src="/home/site-earthly-m.webp" alt="Earthly Elementals Shilajit product page, on mobile" width={520} height={1125} sizes="230px" />
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
