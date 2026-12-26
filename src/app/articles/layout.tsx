import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Artikel & Wawasan Kesehatan",
  description: "Baca artikel medis, tips kesehatan, dan berita terbaru dari para ahli bersama LYFLINE.",
  alternates: buildAlternates("/articles", "id"),
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
