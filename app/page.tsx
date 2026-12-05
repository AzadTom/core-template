import { EstimateSection } from "@/components/sections/estimate";
import { FaqSection } from "@/components/sections/faq";
import { SiteFooter } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { WorkSection } from "@/components/sections/work";
import { PageMotion } from "@/components/motion/page-motion";
import { focusOutline } from "@/components/ui/styles";

export default function HomePage() {
  return (
    <>
      <a
        className={`sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-9999 focus:bg-bg-white focus:px-4 focus:py-3 focus:text-text-primary ${focusOutline}`}
        href="#main-content"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ServicesSection />
        <EstimateSection />
        <WorkSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <PageMotion />
    </>
  );
}
