import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Pelajari lebih lanjut tentang LYFLINE, mitra perjalanan kesehatan terpercaya Anda untuk layanan medis lokal dan internasional.",
  alternates: buildAlternates("/about", "id"),
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
