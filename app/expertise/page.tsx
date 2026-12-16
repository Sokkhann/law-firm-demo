import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "Expertise | Hawthorne & Vale",
  description: "Explore the specialized legal expertise of Hawthorne & Vale.",
};

export default function ExpertisePage() {
  return (
    <DetailPage
      eyebrow="Expertise"
      title="Specialized knowledge."
      highlight="Decisive perspective."
      description="Deep expertise across the legal, commercial, and regulatory questions that shape consequential decisions."
      sectionTitle="Insight applied to action"
      sectionDescription="Our expertise is built for the realities of modern business and private life. We translate complexity into a clear path forward."
      cards={[
        { title: "Mergers & Acquisitions", description: "Strategic guidance for acquisitions, dispositions, joint ventures, and complex negotiations." },
        { title: "Complex Litigation", description: "Experienced courtroom advocacy for commercial, fiduciary, and high-value disputes." },
        { title: "Estate & Legacy Planning", description: "Integrated planning for family, philanthropy, succession, and long-term wealth preservation." },
      ]}
      ctaTitle="Discuss your legal challenge."
      ctaDescription="Our specialists will help clarify your options and next steps."
    />
  );
}
