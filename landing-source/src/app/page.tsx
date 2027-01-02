import { StickyBookCTA } from "@/components/MobileCTA";
import { BetaPricing } from "@/components/sections/BetaPricing";
import { BookingSection } from "@/components/sections/BookingSection";
import { Compare } from "@/components/sections/Compare";
import { CRMPreview } from "@/components/sections/CRMPreview";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { IdealPartner } from "@/components/sections/IdealPartner";
import { Navbar } from "@/components/sections/Navbar";
import { AdsStep, BuyerStep, EmailStep, FunnelStep } from "@/components/sections/System";
import { WhyYouStarted } from "@/components/sections/WhyYouStarted";
import { FAQS } from "@/lib/faqs";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <BookingSection instance="book-call" />
        <WhyYouStarted />
        <AdsStep />
        <FunnelStep />
        <EmailStep />
        <BuyerStep />
        <CRMPreview />
        <Compare />
        <BetaPricing />
        <IdealPartner />
        <FAQ />
        <BookingSection instance="book-call-2" />
      </main>
      <Footer />
      <StickyBookCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
