import { NavBar } from "@/components/layout/NavBar";
import { HeroSection } from "@/components/marketing/HeroSection";
import { StatsSection } from "@/components/marketing/StatsSection";
import { ValuesSection } from "@/components/marketing/ValuesSection";
import { ProgramsSection } from "@/components/marketing/ProgramsSection";
import { ImpactSection } from "@/components/marketing/ImpactSection";
import { PartnersSection } from "@/components/marketing/PartnersSection";
import { CTASection } from "@/components/marketing/CTASection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <HeroSection />
      <StatsSection />
      <ValuesSection />
      <ProgramsSection />
      <ImpactSection />
      <PartnersSection />
      <CTASection />
      <Footer />
    </main>
  );
}