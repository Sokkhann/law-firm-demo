import DetailPageSectionComponent from "./DetailPageSectionComponent";

export default function AboutUsPage() {
  return (
    <DetailPageSectionComponent
      eyebrow="About Us"
      title="A legal partner"
      highlight="rooted in Cambodia."
      description="ENG & Associates Law Office is a Cambodia-based firm focused on corporate law and litigation."
      sectionTitle="Experienced counsel, personal attention"
      sectionDescription="We work with businesses, investors, entrepreneurs, organizations, and individuals, combining legal expertise with a practical understanding of each client’s needs."
      cards={[
        {
          title: "Client-focused counsel",
          description:
            "We take time to understand each matter and provide thoughtful guidance tailored to the client’s needs.",
        },
        {
          title: "Corporate law",
          description:
            "We support corporate and commercial matters, including business transactions and regulatory compliance.",
        },
        {
          title: "Litigation",
          description:
            "We represent clients in civil, commercial, and criminal proceedings in Cambodia.",
        },
      ]}
      ctaTitle="Meet the people behind your counsel."
      ctaDescription="Learn more about the attorneys and professionals who work with our clients."
      ctaHref="/professional-team"
      ctaLabel="Meet our team"
    />
  );
}
