import Image from "next/image";
import { Glyph } from "@/components/ui/Icon3D";
import { Cta } from "@/components/ui/Button";
import "@/styles/revamp.css";

const sources = [
  ["Publications", "A mention on a site people already trust lends you some of that trust."],
  ["Press releases", "One clear, dated statement about your business that others can quote."],
  ["Magazines", "Your name sitting next to your category, in the right company."],
  ["Interviews", "Your expertise in your own words, with your name attached."],
  ["Podcasts", "Show notes, transcripts and links that keep getting found."],
];

export function AuthorityStory() {
  return (
    <div className="container-x mt-16 md:mt-20">
      <div data-theme="dark" className="rv-auth">
        <Image src="/home/neon-megaphone.webp" alt="" width={640} height={502} sizes="360px" className="rv-auth-art" />
        <div className="relative max-w-[760px]">
          <h2 data-reveal className="t-h1 !text-[clamp(32px,3.8vw,54px)]">
            But Search Has Changed. <span className="t-grad">AI Recommends the Brands People Talk About.</span>
          </h2>
          <p data-reveal className="t-lead mt-6 max-w-[620px]">
            Your website says you are good. Google and ChatGPT want to hear it from somebody else. So we work on both: your pages and your reputation.
          </p>
        </div>
        <div className="rv-auth-grid">
          <ul>
            {sources.map(([t, b], i) => (
              <li key={t} data-reveal style={{ ["--reveal-delay" as string]: i * 70 }}>
                <b>{t}</b>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 120 400" preserveAspectRatio="none" aria-hidden="true">
            {[40, 120, 200, 280, 360].map((y, i) => (
              <path key={y} d={`M0 ${y} L34 ${y + (200 - y) * 0.2 + 14} L58 ${y + (200 - y) * 0.52 - 16} L84 ${y + (200 - y) * 0.8 + 9} L120 200`} style={{ ["--i" as string]: i }} />
            ))}
          </svg>
          <div data-reveal="fade" className="rv-answer">
            <p className="rv-answer-q">Who should I talk to about this?</p>
            <div className="rv-answer-a">
              <Glyph name="aiSearch" size={22} />
              <p>
                <mark>Your Brand</mark> comes up often. It was featured in an industry magazine, and its founder explained the process on a podcast.
              </p>
            </div>
            <Cta href="/services/ai-seo-aeo" className="mt-7" track="service_cta_click" trackLabel="home_authority">
              See AI SEO
            </Cta>
          </div>
        </div>
      </div>
    </div>
  );
}
