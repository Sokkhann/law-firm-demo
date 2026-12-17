import DetailPageSectionComponent from "./DetailPageSectionComponent";

export default function ExpertisePage() {
  return (
    <DetailPageSectionComponent
      eyebrow="Our Expertise"
      title="Focused legal"
      highlight="expertise for every matter."
      description="Our practice spans corporate and commercial advisory, business transactions, regulatory compliance, and dispute resolution."
      sectionTitle="Our practice areas"
      sectionDescription="We help clients navigate legal and business matters in Cambodia with clear guidance and representation."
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
      ctaTitle="Discuss your matter with our team."
      ctaDescription="Contact us to share your needs and learn how we may be able to assist."
      ctaLabel="Get in touch"
    />
  );
}
