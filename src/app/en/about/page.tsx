import type { Metadata } from "next";
import AboutPage from "@/app/about/page";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about LYFLINE, your trusted medical facilitator providing comprehensive healthcare journeys.",
  alternates: buildAlternates("/about", "en"),
  openGraph: {
    title: "About Us | LYFLINE",
    description: "Learn more about LYFLINE, your trusted medical facilitator providing comprehensive healthcare journeys.",
    locale: "en_US",
  },
};

export default AboutPage;
