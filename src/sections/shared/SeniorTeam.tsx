import Image from "next/image";
import { MetaLogo } from "@/components/visuals/brand-marks";
import "@/styles/revamp.css";

/** Rabia observes parda, so her card is a drawn, faceless figure by design. Never replace it with a photo. */
function RabiaArt() {
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration of Rabia Khan at her desk">
      <defs>
        <linearGradient id="rk-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#12345a" />
          <stop offset="1" stopColor="#081427" />
        </linearGradient>
        <linearGradient id="rk-veil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1ac4f5" />
          <stop offset="0.55" stopColor="#0a78c2" />
          <stop offset="1" stopColor="#0a4a8c" />
        </linearGradient>
        <linearGradient id="rk-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c5fa6" />
          <stop offset="1" stopColor="#093a70" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#rk-bg)" />
      <circle cx="200" cy="190" r="150" fill="#00b4ff" opacity="0.14" />
      <g stroke="#3fd4ff" strokeOpacity="0.25" fill="none">
        <path d="M40 120h70M40 138h46M298 96h64M298 114h40" strokeWidth="6" strokeLinecap="round" />
        <path d="M300 200l20-22 18 12 26-34" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M66 480c0-96 52-150 134-150s134 54 134 150Z" fill="url(#rk-body)" />
      <path d="M200 84c-62 0-96 48-96 112 0 70-18 108-38 150 42 34 92 46 134 46s92-12 134-46c-20-42-38-80-38-150 0-64-34-112-96-112Z" fill="url(#rk-veil)" />
      <path d="M200 124c-40 0-58 32-58 74 0 46 26 78 58 78s58-32 58-78c0-42-18-74-58-74Z" fill="#0a3c72" />
      <path d="M142 206c18 12 38 16 58 16s40-4 58-16c2 62-24 104-58 120-34-16-60-58-58-120Z" fill="#0f8fd6" />
      <path d="M120 250c8 52 34 90 80 112M280 250c-6 42-20 72-44 96" stroke="#7fe3ff" strokeOpacity="0.35" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="0" y="424" width="400" height="56" fill="#061020" />
      <g transform="translate(118 352)">
        <rect width="164" height="98" rx="10" fill="#dff4ff" />
        <rect x="8" y="8" width="148" height="82" rx="5" fill="#0b1c34" />
        <path d="M20 72h16V50H20Zm24 0h16V38H44Zm24 0h16V46H68Zm24 0h16V28H92Z" fill="#00c8ff" />
        <circle cx="132" cy="48" r="14" fill="none" stroke="#f5b942" strokeWidth="6" strokeDasharray="58 30" />
        <path d="M-16 98h196l-10 12H-6Z" fill="#b8dff2" />
      </g>
    </svg>
  );
}

/** Drawn in hijab with a blank face, at the founder's request. */
function AlihaArt() {
  return (
    <svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration of Aliha Abbasi with a creative board">
      <defs>
        <linearGradient id="aa-bg" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#0d4560" />
          <stop offset="1" stopColor="#081427" />
        </linearGradient>
        <linearGradient id="aa-veil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2fbff" />
          <stop offset="0.6" stopColor="#a9dcf0" />
          <stop offset="1" stopColor="#5ea9cc" />
        </linearGradient>
        <linearGradient id="aa-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c3f6c" />
          <stop offset="1" stopColor="#0d2343" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#aa-bg)" />
      <circle cx="200" cy="190" r="150" fill="#00e5ff" opacity="0.13" />
      <g opacity="0.75">
        <rect x="26" y="78" width="74" height="92" rx="10" fill="#0b2a45" stroke="#3fd4ff" strokeOpacity="0.5" />
        <path d="M54 110v28l24-14Z" fill="#00c8ff" />
        <rect x="300" y="60" width="74" height="74" rx="10" fill="#0b2a45" stroke="#3fd4ff" strokeOpacity="0.5" />
        <path d="M310 124l18-26 14 16 10-10 14 20Z" fill="#f5b942" />
        <rect x="312" y="150" width="62" height="40" rx="10" fill="#00b4ff" />
        <path d="M324 164h38M324 176h24" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M58 480c0-92 54-142 142-142s142 50 142 142Z" fill="url(#aa-body)" />
      <path d="M200 82c-64 0-98 46-98 110 0 64-14 104-26 146 36 40 78 58 124 58s88-18 124-58c-12-42-26-82-26-146 0-64-34-110-98-110Z" fill="url(#aa-veil)" />
      <path d="M200 122c-38 0-58 30-58 74 0 48 26 88 58 88s58-40 58-88c0-44-20-74-58-74Z" fill="#dba983" />
      <path d="M142 190c2-44 22-70 58-70s56 26 58 70c-10-28-30-42-58-42s-48 14-58 42Z" fill="#7fc0dc" />
      <path d="M128 262c26 46 60 64 112 66M272 262c-16 42-52 82-112 96" stroke="#3b86ad" strokeOpacity="0.5" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="0" y="434" width="400" height="46" fill="#061020" />
      <g transform="translate(112 364)">
        <rect width="176" height="80" rx="10" fill="#0b1c34" stroke="#3fd4ff" strokeWidth="3" />
        <rect x="14" y="14" width="40" height="52" rx="5" fill="#00b4ff" />
        <rect x="64" y="14" width="40" height="52" rx="5" fill="#f5b942" />
        <rect x="114" y="14" width="48" height="23" rx="5" fill="#dff4ff" />
        <rect x="114" y="43" width="48" height="23" rx="5" fill="#1ac4f5" />
      </g>
    </svg>
  );
}

const team = [
  { name: "Usama Abbas", role: "Founder", photo: "/images/usama-abbas-dahri-portrait.webp" },
  { name: "Rabia Khan", role: "Accounts and Finance", art: "rabia" },
  { name: "Abdul Rahim Khan", role: "Senior Team", photo: "/home/team-abdul-rahim.webp" },
  { name: "Aliha Abbasi", role: "Creative Strategist and Account Manager", art: "aliha" },
] as const;

const badges = ["Meta Digital Marketing Associate", "Meta Certified Trainer"];

export function SeniorTeam({ tight = false }: { tight?: boolean }) {
  return (
    <section id="team" className={tight ? "section-tight" : "section"} aria-labelledby="team-title">
      <div className="container-x">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <h2 id="team-title" data-reveal className="t-h1 lg:col-span-7">
            Meet Madvert’s <span className="t-grad">Senior Team.</span>
          </h2>
          <p data-reveal className="t-body lg:col-span-4 lg:col-start-9 lg:pb-2">
            They lead strategy, creative, accounts and finance. Editors, designers and developers work with them on every project.
          </p>
        </div>
        <ul className="rv-team">
          {team.map((m, i) => (
            <li key={m.name} data-reveal style={{ ["--reveal-delay" as string]: i * 70 }}>
              <div className="rv-team-pic">
                {"photo" in m ? (
                  <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 300px, 46vw" className="object-cover object-top" />
                ) : m.art === "rabia" ? (
                  <RabiaArt />
                ) : (
                  <AlihaArt />
                )}
              </div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </li>
          ))}
        </ul>
        <ul className="rv-certs" aria-label="Certifications on the team">
          {badges.map((b) => (
            <li key={b} data-reveal>
              <MetaLogo className="h-7 w-auto shrink-0" uid={`c${b.length}`} />
              <span>
                <b>{b}</b>
                <small>On our team</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
