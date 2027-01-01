import Image from "next/image";
import { MetaLogo } from "@/components/visuals/brand-marks";
import "@/styles/revamp.css";

/* Rabia and Aliha appear from behind, with no face shown. Founder decision. Never swap in a face photo. */
const team = [
  { name: "Usama Abbas", role: "Founder", photo: "/images/usama-abbas-dahri-portrait.webp" },
  { name: "Rabia Khan", role: "Accounts and Finance", photo: "/home/team-rabia.webp", away: true },
  { name: "Abdul Rahim Khan", role: "Account Manager", photo: "/home/team-abdul-rahim.webp" },
  { name: "Aliha Abbasi", role: "Creative Strategist", photo: "/home/team-aliha.webp", away: true },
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
                <Image
                  src={m.photo}
                  alt={"away" in m ? "" : m.name}
                  fill
                  sizes="(min-width:1024px) 300px, 46vw"
                  className="object-cover object-top"
                />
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
