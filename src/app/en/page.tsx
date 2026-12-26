import type { Metadata } from "next";
import HomePage from "@/app/page";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "LYFLINE | Medical Concierge & Tourism",
  description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
  alternates: buildAlternates("/", "en"),
  openGraph: {
    title: "LYFLINE | Medical Concierge & Tourism",
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
    locale: "en_US",
  },
};

export default HomePage;
