import type { Metadata } from "next";
import ArticlesPage from "@/app/articles/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Healthcare Articles & Insights",
  description: "Read the latest medical insights, health tips, and news from our healthcare experts.",
  alternates: buildAlternates("/articles", "en"),
  openGraph: {
    title: "Healthcare Articles & Insights | LYFLINE",
    description: "Read the latest medical insights, health tips, and news from our healthcare experts.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Articles & Insights | LYFLINE",
    description: "Read the latest medical insights, health tips, and news from our healthcare experts.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default ArticlesPage;
