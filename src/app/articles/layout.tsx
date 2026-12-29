import { Metadata } from "next";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

const description =
  "Baca artikel medis, tips kesehatan, dan berita terbaru dari para ahli bersama LYFLINE.";

export const metadata: Metadata = {
  title: { default: "Artikel & Wawasan Kesehatan | LYFLINE", template: "%s | LYFLINE" },
  description,
  alternates: buildAlternates("/articles", "id"),
  openGraph: {
    title: "Artikel & Wawasan Kesehatan | LYFLINE",
    description,
    locale: "id_ID",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artikel & Wawasan Kesehatan | LYFLINE",
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
