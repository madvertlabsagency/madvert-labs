import { StickyBookCTA } from "@/components/MobileCTA";
import { BetaPricing } from "@/components/sections/BetaPricing";
import { BookingSection } from "@/components/sections/BookingSection";
import { Compare } from "@/components/sections/Compare";
import { CRMPreview } from "@/components/sections/CRMPreview";
import { CustomerJourney } from "@/components/sections/CustomerJourney";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { IdealPartner } from "@/components/sections/IdealPartner";
import { LeadDelivery } from "@/components/sections/LeadDelivery";
import { ModelComparison } from "@/components/sections/ModelComparison";
import { Navbar } from "@/components/sections/Navbar";
import { OrderTracking } from "@/components/sections/OrderTracking";
import { QualifiedRFQ } from "@/components/sections/QualifiedRFQ";
import { AdsStep, BuyerStep, EmailStep, FunnelStep } from "@/components/sections/System";
import { SystemStack } from "@/components/sections/SystemStack";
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
        <CustomerJourney />
        <EmailStep />
        <BuyerStep />
        <QualifiedRFQ />
        <LeadDelivery />
        <CRMPreview />
        <OrderTracking />
        <SystemStack />
        <ModelComparison />
        <BetaPricing />
        <Compare />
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
