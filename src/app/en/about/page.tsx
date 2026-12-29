import type { Metadata } from "next";
import AboutPage from "@/app/about/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about LYFLINE, your trusted medical facilitator providing comprehensive healthcare journeys.",
  alternates: buildAlternates("/about", "en"),
  openGraph: {
    title: "About Us | LYFLINE",
    description: "Learn more about LYFLINE, your trusted medical facilitator providing comprehensive healthcare journeys.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | LYFLINE",
    description: "Learn more about LYFLINE, your trusted medical facilitator providing comprehensive healthcare journeys.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default AboutPage;
