import type { Metadata } from "next";
import PartnersPage from "@/app/partners/page";
import { buildAlternates } from "@/lib/seo";

export const revalidate = 14400;

export const metadata: Metadata = {
  title: "Our Partner Hospitals",
  description: "Explore our network of world-class partner hospitals across multiple countries.",
  alternates: buildAlternates("/partners", "en"),
  openGraph: {
    title: "Our Partner Hospitals | LYFLINE",
    description: "Explore our network of world-class partner hospitals across multiple countries.",
    locale: "en_US",
  },
};

export default PartnersPage;
