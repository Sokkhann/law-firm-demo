import DetailPageSectionComponent from "./DetailPageSectionComponent";

export default function NewsEventsPage() {
  return (
    <DetailPageSectionComponent
      eyebrow="News & Events"
      title="News, insights"
      highlight="and firm updates."
      description="Updates and announcements from ENG & Associates Law Office."
      sectionTitle="Latest updates"
      sectionDescription="We share firm announcements and legal insights here. Please check back for future updates."
      cards={[
        {
          title: "No updates published yet",
          description:
            "There are no current news or event updates. For questions about a legal matter, please contact our office.",
        },
      ]}
      ctaTitle="Have a question for our team?"
      ctaDescription="Reach out to discuss your matter or ask about our services."
      ctaLabel="Contact us"
    />
  );
}
