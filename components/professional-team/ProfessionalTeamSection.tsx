import OurTeamSection from "@/components/home-page/team-overview-section/OurTeamSection";
import HeroSectionComponent from "../hero-components/HeroSectionComponent";

export default function ProfessionalTeamSection() {
  return (
    <main className="detail-page">
      <HeroSectionComponent
        eyebrow="Professional Team"
        title="The people behind"
        highlight="your legal counsel."
        description="Our attorneys bring experience in corporate law and litigation, with a thoughtful, client-focused approach to every matter."
      />
      <OurTeamSection showViewLink={false} />
    </main>
  );
}
