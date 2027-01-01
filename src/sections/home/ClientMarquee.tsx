/* eslint-disable @next/next/no-img-element -- small pre-sized logo files */
import "@/styles/revamp.css";

type Client = { name: string; logo?: string; w?: number; h?: number; tone?: "light" | "dark" | "mono" };

const clients: Client[] = [
  { name: "Earthly Elementals", logo: "/home/logo-earthly.webp", w: 64, h: 52, tone: "dark" },
  { name: "Billys Custom Patches", logo: "/home/logo-billys.svg", w: 124, h: 40, tone: "light" },
  { name: "Dr. Shahid Qureshi", logo: "/home/logo-dsq.webp", w: 139, h: 36, tone: "light" },
  { name: "Casa Elegance" },
  { name: "Cellsol Energy" },
  { name: "TAP Center" },
  { name: "The Event Planet" },
  { name: "DE Wooden Spoon" },
  { name: "Future PVC Patch" },
  { name: "Custom Patch Lab" },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="rv-mq-row" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name} className={c.logo ? `rv-mq-logo is-${c.tone}` : "rv-mq-word"}>
          {c.logo ? <img src={c.logo} alt={hidden ? "" : c.name} width={c.w} height={c.h} loading="lazy" /> : c.name}
        </li>
      ))}
    </ul>
  );
}

export function ClientMarquee() {
  return (
    <section className="rv-mq" aria-labelledby="clients-title">
      <h2 id="clients-title" className="container-x text-center font-display text-[15px] font-medium text-ink-3">
        Brands we have worked with
      </h2>
      <div className="rv-mq-view">
        <div className="rv-mq-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
