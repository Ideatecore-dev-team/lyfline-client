import { Metadata } from "next";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

const description =
  "Pelajari lebih lanjut tentang LYFLINE, mitra perjalanan kesehatan terpercaya Anda untuk layanan medis lokal dan internasional.";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description,
  alternates: buildAlternates("/about", "id"),
  openGraph: {
    title: "Tentang Kami | LYFLINE",
    description,
    locale: "id_ID",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Kami | LYFLINE",
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
