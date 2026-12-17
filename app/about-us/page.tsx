import type { Metadata } from "next";
import AboutUsPage from "@/components/page/AboutUsPage";

export const metadata: Metadata = {
  title: "About Us | ENG & Associates Law Office",
  description: "Learn about ENG & Associates Law Office and its client-focused legal practice in Cambodia.",
};

export default function AboutUsRoute() {
  return <AboutUsPage />;
}
