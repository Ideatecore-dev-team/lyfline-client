import type { Metadata } from "next";
import ServicesPage from "@/app/services/page";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Discover our comprehensive healthcare services, from medical appointments to travel arrangements.",
  alternates: buildAlternates("/services", "en"),
  openGraph: {
    title: "Our Services | LYFLINE",
    description: "Discover our comprehensive healthcare services, from medical appointments to travel arrangements.",
    locale: "en_US",
  },
};

export default ServicesPage;
