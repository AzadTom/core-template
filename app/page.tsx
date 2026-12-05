import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LandingBehavior } from "@/components/landing-behavior";
import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Insights } from "@/components/sections/insights";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { ThemeStyles } from "@/components/theme-styles";

import "@/styles/tokens.css";
import "@/styles/landing-overrides.css";

export default function HomePage() {
  return (
    <>
      <ThemeStyles />
      <Header />
      <main id="maincontent" className="page-main">
        <div className="content">
          <Hero />
          <FeaturedProjects />
          <Approach />
          <Services />
          <Industries />
          <Team />
          <Insights />
          <Contact />
        </div>
      </main>
      <Footer />
      <LandingBehavior />
    </>
  );
}
