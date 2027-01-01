import { Cta } from "@/components/ui/Button";
import { AdClip } from "@/components/visuals/AdClip";
import { GoogleLogo } from "@/components/visuals/brand-marks";
import "@/styles/revamp.css";

export function GoogleMoment() {
  return (
    <section className="section overflow-x-clip !pt-0" aria-labelledby="gm-title">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div data-reveal="fade" className="rv-gm lg:col-span-7" aria-hidden="true">
          <div className="rv-gm-ad">
            <AdClip src="/home/ad-cobra.mp4" poster="/home/ad-cobra.webp" className="h-full w-full object-cover" />
          </div>
          <div className="rv-gm-serp">
            <div className="rv-gm-bar">
              <GoogleLogo className="h-5 w-5" />
              <span className="rv-gm-type">your brand reviews</span>
            </div>
            <div className="rv-gm-res is-you">
              <small>Sponsored</small>
              <b>Your Brand, Official Site</b>
              <span>Reviews, prices and delivery. The answer they came for.</span>
            </div>
            <div className="rv-gm-res is-you">
              <b>Your Brand: is it worth it?</b>
              <span>The organic result, from the SEO running next to it.</span>
            </div>
            <div className="rv-gm-res is-them">
              <b>Another brand, similar offer</b>
              <span>Where the click goes when you are missing.</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <h2 id="gm-title" data-reveal className="t-h1 !text-[clamp(32px,3.7vw,52px)]">
            Your Ad Runs on Meta. <span className="t-grad">Then They Google You.</span>
          </h2>
          <p data-reveal className="t-lead mt-6">
            When campaigns run, people go and check. If you are not there, somebody else is.
          </p>
          <p data-reveal className="t-body mt-4">
            So we run Google on its own, with its own budget: brand search to protect your name, and intent search for buyers who are already looking.
          </p>
          <Cta href="/services/google-ads" variant="secondary" className="mt-8" track="service_cta_click" trackLabel="home_google">
            See how we run Google ads
          </Cta>
        </div>
      </div>
    </section>
  );
}
