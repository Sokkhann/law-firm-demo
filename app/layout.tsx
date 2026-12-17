import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import NavbarComponent from "@/components/NavbarComponent";
import Footer from "@/components/footer/Footer";
import GetInTouchComponent from "@/components/get-in-touch/GetInTouchComponent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hawthorne & Vale | Attorneys at Law",
  description: "Strategic legal counsel for businesses, institutions, and individuals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavbarComponent />
        <div className="flex-1">{children}</div>
        <Footer />
        <GetInTouchComponent />
      </body>
    </html>
  );
}
