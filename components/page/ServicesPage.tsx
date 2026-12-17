import DetailPageSectionComponent from "./DetailPageSectionComponent";

export default function ServicesPage() {
  return (
    <DetailPageSectionComponent
      eyebrow="Our Services"
      title="Legal strategy,"
      highlight="counsel and execution."
      description="We counsel, represent, and document with urgency, priority, and focus."
      sectionTitle="Practical support for your legal needs"
      sectionDescription="Our services support businesses, investors, entrepreneurs, organizations, and individuals through key legal decisions and disputes."
      cards={[
        {
          title: "Corporate Secretary",
          description:
            "Company records, authorizations, and ongoing corporate support for businesses in Cambodia.",
        },
        {
          title: "Investment & Corporate",
          description:
            "Counsel for investment and corporate decisions aligned with Cambodian legal frameworks.",
        },
        {
          title: "Litigation & Dispute Settlement",
          description:
            "Representation in criminal, civil, and commercial cases at all levels of court in Cambodia.",
        },
      ]}
      ctaTitle="Let’s discuss your legal needs."
      ctaDescription="Tell us about your matter and our team can help you identify a practical next step."
      ctaLabel="Contact our team"
    />
  );
}
