import DetailPageSectionComponent from "./DetailPageSectionComponent";

export default function ContactPage() {
  return (
    <DetailPageSectionComponent
      eyebrow="Contact"
      title="Connect with"
      highlight="our legal team."
      description="Contact ENG & Associates Law Office to discuss your legal needs."
      sectionTitle="Reach our office"
      sectionDescription="Call or email us with a brief description of your matter and how we can reach you."
      cardsId="contact-methods"
      cards={[
        {
          title: "Email",
          description: "info@eng-associates.biz",
          href: "mailto:info@eng-associates.biz",
        },
        {
          title: "Phone",
          description: "(+855) 78 828 292",
          href: "tel:+85578828292",
        },
        {
          title: "Phone",
          description: "(+855) 86 828 292",
          href: "tel:+85586828292",
        },
        {
          title: "Phone",
          description: "(+855) 98 900 983",
          href: "tel:+85598900983",
        },
      ]}
      ctaTitle="Start a conversation with our office."
      ctaDescription="Choose a contact method above and our team will be ready to hear from you."
      ctaHref="#contact-methods"
      ctaLabel="View contact details"
    />
  );
}
