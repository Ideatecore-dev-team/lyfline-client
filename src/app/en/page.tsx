import type { Metadata } from "next";
import HomePage from "@/app/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "LYFLINE | Medical Concierge & Tourism" },
  description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
  alternates: buildAlternates("/", "en"),
  openGraph: {
    title: "LYFLINE | Medical Concierge & Tourism",
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "LYFLINE | Medical Concierge & Tourism",
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default HomePage;
