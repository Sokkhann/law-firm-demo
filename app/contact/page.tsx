import type { Metadata } from "next";
import DetailPage from "@/components/page/DetailPage";

export const metadata: Metadata = {
  title: "Contact Us | Hawthorne & Vale",
  description: "Contact Hawthorne & Vale to arrange a confidential consultation.",
};

export default function ContactPage() {
  return (
    <DetailPage
      eyebrow="Contact Us"
      title="Let us discuss."
      highlight="What matters next."
      description="A confidential conversation is the first step toward clear advice and a practical way forward."
      sectionTitle="Start with a conversation"
      sectionDescription="Tell us briefly about your matter, and the appropriate member of our team will respond to arrange a consultation."
      cards={[
        { title: "General Inquiries", description: "Contact our firm for information about our services, attorneys, and current availability." },
        { title: "New Matters", description: "Share your priorities with us so we can connect you with the right legal team." },
        { title: "Confidential Consultation", description: "Every initial conversation is handled with discretion and care." },
      ]}
      ctaTitle="Ready to begin?"
      ctaDescription="Email contact@hawthornevale.com to arrange a confidential consultation."
      ctaHref="mailto:contact@hawthornevale.com"
      ctaLabel="Email the firm"
    />
  );
}
