import type { Metadata } from "next";
import ArticlesPage from "@/app/articles/page";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Healthcare Articles & Insights",
  description: "Read the latest medical insights, health tips, and news from our healthcare experts.",
  alternates: buildAlternates("/articles", "en"),
  openGraph: {
    title: "Healthcare Articles & Insights | LYFLINE",
    description: "Read the latest medical insights, health tips, and news from our healthcare experts.",
    locale: "en_US",
  },
};

export default ArticlesPage;
