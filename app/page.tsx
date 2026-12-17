import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { PortfolioPreviewSection } from "@/components/home/PortfolioPreviewSection";
import { CompanyIntroVideoSection } from "@/components/home/CompanyIntroVideoSection";
import { CtaSection } from "@/components/home/CtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { WorkInActionSection } from "@/components/home/WorkInActionSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreviewSection />
      <CompanyIntroVideoSection />
      <ServicesSection />
      <BeforeAfterSection />
      <PortfolioPreviewSection />
      <WhyChooseSection />
      <WorkInActionSection />
      <ProcessSection />
      <CtaSection />
    </>
  );
}