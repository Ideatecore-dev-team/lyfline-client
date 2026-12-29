import { Metadata } from "next";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

const description =
  "Jelajahi jaringan rumah sakit dan klinik mitra kelas dunia LYFLINE di 9 negara.";

export const metadata: Metadata = {
  title: { default: "Mitra Rumah Sakit | LYFLINE", template: "%s | LYFLINE" },
  description,
  alternates: buildAlternates("/partners", "id"),
  openGraph: {
    title: "Mitra Rumah Sakit | LYFLINE",
    description,
    locale: "id_ID",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitra Rumah Sakit | LYFLINE",
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
