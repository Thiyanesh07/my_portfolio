import { AboutSection } from "./about-section";
import { ContactSection, SiteFooter } from "./contact-section";
import { HeroSection } from "./hero-section";
import { ImpactSection } from "./impact-section";
import { FeaturedProjectsSection, SecondaryProjectsSection } from "./project-sections";
import { TechnicalEcosystemSection } from "./technical-ecosystem-section";

export function ChapterPreview() {
  return (
    <>
    <main id="content" tabIndex={-1}>
      <HeroSection />
      <AboutSection />

      <TechnicalEcosystemSection />

      <FeaturedProjectsSection />

      <SecondaryProjectsSection />

      <ImpactSection />

      <ContactSection />
    </main>
    <SiteFooter />
    </>
  );
}
