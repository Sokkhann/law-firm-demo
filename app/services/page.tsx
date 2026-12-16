import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "Services | Hawthorne & Vale",
  description: "Explore the legal services provided by Hawthorne & Vale.",
};

export default function ServicesPage() {
  return (
    <DetailPage
      eyebrow="Services"
      title="Counsel for every."
      highlight="Critical matter."
      description="Integrated legal services for businesses, institutions, families, and individuals facing consequential decisions."
      sectionTitle="A multidisciplinary legal partner"
      sectionDescription="Our service teams work together to see the complete picture. We bring the right experience to each matter and keep strategy focused on the result."
      cards={[
        { title: "Corporate & Commercial", description: "Transactions, governance, contracts, and practical advice for businesses at every stage." },
        { title: "Litigation & Disputes", description: "Focused advocacy and sophisticated dispute strategy when the stakes are highest." },
        { title: "Private Client", description: "Thoughtful estate planning, family governance, and long-term wealth protection." },
      ]}
      ctaTitle="Find the right legal team."
      ctaDescription="Tell us about your matter and we will connect you with the right counsel."
    />
  );
}
