import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "News & Events | Hawthorne & Vale",
  description: "Read the latest legal insights and event updates from Hawthorne & Vale.",
};

export default function NewsEventsPage() {
  return (
    <DetailPage
      eyebrow="News & Events"
      title="Perspective for."
      highlight="What comes next."
      description="Timely analysis, firm news, and practical perspectives on the legal issues shaping business and society."
      sectionTitle="Latest from the firm"
      sectionDescription="Our lawyers share informed commentary designed to help clients anticipate change and respond with confidence."
      cards={[
        { title: "Cross-Border Transactions", description: "Key considerations for navigating evolving regulatory and commercial landscapes." },
        { title: "When Disputes Become Opportunities", description: "A strategic approach to resolving conflict while protecting long-term interests." },
        { title: "The Future of Private Wealth", description: "Planning considerations for families navigating succession and changing obligations." },
      ]}
      ctaTitle="Stay informed."
      ctaDescription="Speak with our team about the legal developments affecting your organization."
    />
  );
}
