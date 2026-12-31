import { Metadata } from "next";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

const description =
  "Temukan layanan kesehatan menyeluruh dari LYFLINE, mulai dari Medical Concierge hingga evakuasi medis darurat.";

export const metadata: Metadata = {
  title: { default: "Layanan Kami | LYFLINE", template: "%s | LYFLINE" },
  description,
  alternates: buildAlternates("/services", "id"),
  openGraph: {
    title: "Layanan Kami | LYFLINE",
    description,
    locale: "id_ID",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Layanan Kami | LYFLINE",
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
