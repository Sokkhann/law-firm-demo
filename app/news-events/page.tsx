import type { Metadata } from "next";
import NewsEventsPage from "@/components/page/NewsEventsPage";

export const metadata: Metadata = {
  title: "News & Events | ENG & Associates Law Office",
  description: "News, insights, and updates from ENG & Associates Law Office.",
};

export default function NewsEventsRoute() {
  return <NewsEventsPage />;
}
