import Image from "next/image";
import { Cta } from "@/components/ui/Button";
import "@/styles/revamp.css";

export function BrandShowcase() {
  return (
    <section className="section-tight" aria-labelledby="brand-title">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 id="brand-title" data-reveal className="t-h1 max-w-[760px]">
            People Judge the Brand <span className="t-grad">Before the Product.</span>
          </h2>
          <Cta href="/services/branding-marketing" variant="secondary" track="service_cta_click" trackLabel="home_branding">
            See our branding work
          </Cta>
        </div>
        <div className="rv-brand">
          {[
            ["board", "brand-billys-board", "Billys Custom Patches brand identity kit: logo, colours, type and social templates"],
            ["a", "brand-billys-pvc", "Billys Custom Patches ad for PVC patches"],
            ["b", "brand-billys-stitch", "Billys Custom Patches ad showing artwork turning into a stitched patch"],
            ["c", "brand-billys-types", "Billys Custom Patches ad with five patch types"],
            ["hero", "brand-earthly-hero", "Earthly Elementals Shilajit packaging in front of mountains"],
          ].map(([area, src, alt], i) => (
            <div key={src} data-reveal style={{ gridArea: area, ["--reveal-delay" as string]: i * 60 }}>
              <Image src={`/home/${src}.webp`} alt={alt} fill sizes="(min-width:1024px) 640px, 92vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
