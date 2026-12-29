import { AuditForm } from "@/components/AuditForm";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { MobileQuoteBar } from "@/components/MobileQuoteBar";
import { Pricing } from "@/components/Pricing";
import { Samples } from "@/components/Samples";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StarterServices } from "@/components/StarterServices";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <StarterServices />
        <HowItWorks />
        <Samples />
        <Pricing />
        <AuditForm />
      </main>
      <SiteFooter />
      <MobileQuoteBar />
    </>
  );
}
