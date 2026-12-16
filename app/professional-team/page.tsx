import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "Professional Team | Hawthorne & Vale",
  description: "Meet the attorneys and legal professionals at Hawthorne & Vale.",
};

export default function ProfessionalTeamPage() {
  return (
    <DetailPage
      eyebrow="Professional Team"
      title="Experience with."
      highlight="A personal approach."
      description="A collaborative team of attorneys united by rigor, judgment, and an unwavering commitment to client service."
      sectionTitle="Counsel you can trust"
      sectionDescription="Our professionals combine deep subject-matter experience with the perspective to understand what matters most to each client."
      cards={[
        { title: "James Hawthorne", description: "Managing Partner — Corporate & Commercial. Known for disciplined strategy and long-term client relationships." },
        { title: "Elena Vale", description: "Partner — Litigation & Dispute Resolution. Advises clients through complex, high-stakes disputes." },
        { title: "Marcus Chen", description: "Partner — Private Client. Provides thoughtful counsel on estate planning and family governance." },
      ]}
      ctaTitle="Work with our team."
      ctaDescription="Connect with a lawyer whose experience aligns with your priorities."
    />
  );
}
