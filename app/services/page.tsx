import type { Metadata } from "next";
import ServicesPage from "@/components/page/ServicesPage";

export const metadata: Metadata = {
  title: "Services | ENG & Associates Law Office",
  description: "Explore corporate, investment, and litigation legal services in Cambodia.",
};

export default function ServicesRoute() {
  return <ServicesPage />;
}
