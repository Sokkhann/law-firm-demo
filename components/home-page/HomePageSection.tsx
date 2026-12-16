import HeroSection from "./HeroSection";
import LegalSection from "./legal-section/LegalSection";
import ServiceOverviewSection from "./legal-section/ServiceOverviewSection";
import OurTeamSection from "./team-overview-section/OurTeamSection";

export default function HomePageSection() {
  return (
    <>
      <HeroSection />
      <LegalSection />
      <ServiceOverviewSection />
      <OurTeamSection />
    </>
  );
}
