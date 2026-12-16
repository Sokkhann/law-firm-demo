import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "About Us | Hawthorne & Vale",
  description: "Learn about the principles, history, and approach of Hawthorne & Vale.",
};

export default function AboutUsPage() {
  return (
    <DetailPage
      eyebrow="About Us"
      title="Guided by principle."
      highlight="Driven by purpose."
      description="A trusted legal partner built on rigorous thinking, enduring relationships, and a commitment to every client's most important interests."
      sectionTitle="A firm with a clear point of view"
      sectionDescription="Hawthorne & Vale brings together experienced counsel, thoughtful strategy, and personal attention. We believe the strongest advice is precise, practical, and grounded in a deep understanding of each client's objectives."
      cards={[
        { title: "Our Philosophy", description: "We combine legal depth with commercial perspective to provide advice that is clear, useful, and focused on the outcome." },
        { title: "Our History", description: "For more than two decades, our firm has advised businesses, families, and institutions through pivotal moments." },
        { title: "Our Promise", description: "Every matter receives senior attention, responsive communication, and a strategy tailored to its particular stakes." },
      ]}
      ctaTitle="Learn what we can do for you."
      ctaDescription="Speak with our team about your priorities and the legal questions ahead."
    />
  );
}
