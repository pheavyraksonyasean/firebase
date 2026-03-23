"use client";

import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { GettingStarted } from "@/components/GettingStart";
import { UseCases } from "@/components/UseCases";
import { PricingSection } from "@/components/PricingSection";
import { SummarySection } from "@/components/SummarySection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-background via-background to-card min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <BenefitsSection />
      <GettingStarted />
      <UseCases />
      <PricingSection />
      <SummarySection />
      <Footer />
    </div>
  );
}
