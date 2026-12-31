import { Metadata } from "next";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

const description =
  "Cari dan temukan dokter spesialis terbaik dari jaringan rumah sakit mitra LYFLINE di Indonesia dan mancanegara.";

export const metadata: Metadata = {
  title: { default: "Cari Dokter | LYFLINE", template: "%s | LYFLINE" },
  description,
  alternates: buildAlternates("/doctors", "id"),
  openGraph: {
    title: "Cari Dokter | LYFLINE",
    description,
    locale: "id_ID",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cari Dokter | LYFLINE",
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function DoctorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
