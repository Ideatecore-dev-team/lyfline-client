import type { Metadata } from "next";
import PartnersPage from "@/app/partners/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const revalidate = 14400;

export const metadata: Metadata = {
  title: "Our Partner Hospitals",
  description: "Explore our network of world-class partner hospitals across multiple countries.",
  alternates: buildAlternates("/partners", "en"),
  openGraph: {
    title: "Our Partner Hospitals | LYFLINE",
    description: "Explore our network of world-class partner hospitals across multiple countries.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Partner Hospitals | LYFLINE",
    description: "Explore our network of world-class partner hospitals across multiple countries.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default PartnersPage;
