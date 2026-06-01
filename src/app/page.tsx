import { Navigation } from "@/components/sections/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { CostSection } from "@/components/sections/CostSection";
import { ShiftSection } from "@/components/sections/ShiftSection";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import { WhyItWorksSection } from "@/components/sections/WhyItWorksSection";
import { SystemSection } from "@/components/sections/SystemSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { ObjectionSection } from "@/components/sections/ObjectionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        {/* 1 — Hook */}
        <HeroSection />
        {/* 2 — Identify the problem */}
        <ProblemSection />
        {/* 3 — Dramatize the cost */}
        <CostSection />
        {/* 4 — Show the opportunity */}
        <ShiftSection />
        {/* 5 — Proof */}
        <CaseStudySection />
        {/* 6 — Educate + sell */}
        <WhyItWorksSection />
        {/* 7 — What they get */}
        <SystemSection />
        {/* 8 — Why us */}
        <WhyUsSection />
        {/* 9 — Offer */}
        <OfferSection />
        {/* 10 — Objection handling */}
        <ObjectionSection />
        {/* 11 — Emotional close */}
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
