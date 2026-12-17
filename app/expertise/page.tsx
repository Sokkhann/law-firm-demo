import type { Metadata } from "next";
import ExpertisePage from "@/components/page/ExpertisePage";

export const metadata: Metadata = {
  title: "Expertise | ENG & Associates Law Office",
  description: "Learn about the firm's corporate, investment, and dispute resolution practice areas.",
};

export default function ExpertiseRoute() {
  return <ExpertisePage />;
}
