import type { Metadata } from "next";
import ServicesPage from "@/app/services/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Discover our comprehensive healthcare services, from medical appointments to travel arrangements.",
  alternates: buildAlternates("/services", "en"),
  openGraph: {
    title: "Our Services | LYFLINE",
    description: "Discover our comprehensive healthcare services, from medical appointments to travel arrangements.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | LYFLINE",
    description: "Discover our comprehensive healthcare services, from medical appointments to travel arrangements.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default ServicesPage;
