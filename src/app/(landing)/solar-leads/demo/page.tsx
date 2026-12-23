import type { Metadata } from "next";
import Image from "next/image";
import { DemoFunnel } from "@/landing/solar/DemoFunnel";
import { pageMetadata } from "@/lib/seo";

// Shared by link in outreach, not a search landing page.
export const metadata: Metadata = pageMetadata({
  title: "Live Demo: Solar Lead Funnel | Madvert Labs",
  description: "Click through a working solar qualification funnel, from home ownership to a booked survey.",
  path: "/solar-leads/demo",
  noindex: true,
});

export default function DemoPage() {
  return (
    <main className="container-x min-h-dvh py-6 sm:py-10">
      <header className="mb-8 flex items-center justify-between gap-4">
        <a href="/solar-leads" aria-label="Madvert Labs, solar leads page">
          <Image src="/custom-patches/brand/logo-on-light-nav.webp" alt="Madvert Labs" width={1217} height={258} priority className="h-7 w-auto" />
        </a>
        <a href="/solar-leads#book-call" className="btn btn-primary btn-sm" data-track="strategy_call_click" data-track-label="solar demo">
          Book a call
        </a>
      </header>
      <h1 className="display h2 max-w-3xl">Be your own customer for one minute</h1>
      <p className="lead mb-8 mt-4 max-w-2xl">Answer as if you want solar on your own roof. At the end you will see exactly what your sales team would receive.</p>
      <DemoFunnel />
    </main>
  );
}
