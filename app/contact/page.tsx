import type { Metadata } from "next";
import ContactPage from "@/components/page/ContactPage";

export const metadata: Metadata = {
  title: "Contact | ENG & Associates Law Office",
  description: "Contact ENG & Associates Law Office by phone or email.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
