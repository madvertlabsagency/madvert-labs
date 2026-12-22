import type { Metadata } from "next";
import Image from "next/image";
import { DemoFunnel } from "@/landing/interior/DemoFunnel";
import { pageMetadata } from "@/lib/seo";

// Shared by link in outreach, not a search landing page.
export const metadata: Metadata = pageMetadata({
  title: "Live Demo: Interior Design Lead Funnel | Madvert Labs",
  description: "Click through a working interior design qualification funnel, from property type to a booked consultation.",
  path: "/interior-design/demo",
  noindex: true,
});

export default function DemoPage() {
  return (
    <main className="container-x min-h-dvh py-6 sm:py-10">
      <header className="mb-8 flex items-center justify-between gap-4">
        <a href="/interior-design" aria-label="Madvert Labs, interior design page">
          <Image src="/custom-patches/brand/logo-on-light-nav.webp" alt="Madvert Labs" width={1217} height={258} priority className="h-7 w-auto" />
        </a>
        <a href="/interior-design#book-call" className="btn btn-primary btn-sm" data-track="strategy_call_click" data-track-label="interior-design demo">
          Book a call
        </a>
      </header>
      <h1 className="display h2 max-w-3xl">Be your own customer for two minutes</h1>
      <p className="lead mb-8 mt-4 max-w-2xl">Answer as if you want your home designed. At the end you will see exactly what your sales team would receive.</p>
      <DemoFunnel />
    </main>
  );
}
