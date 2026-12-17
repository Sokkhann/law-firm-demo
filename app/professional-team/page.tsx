import type { Metadata } from "next";
import ProfessionalPage from "@/components/page/ProfessionalPage";

export const metadata: Metadata = {
  title: "Professional Team | Hawthorne & Vale",
  description: "Meet the attorneys and legal professionals at Hawthorne & Vale.",
};

export default function ProfessionalTeamPage() {
  return <ProfessionalPage />;
}