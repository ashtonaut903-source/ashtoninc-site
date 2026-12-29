import { AuditForm } from "@/components/AuditForm";
import { Automations } from "@/components/Automations";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { ProblemCalculator } from "@/components/ProblemCalculator";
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
        <ProblemCalculator />
        <Automations />
        <HowItWorks />
        <Pricing />
        <AuditForm />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
