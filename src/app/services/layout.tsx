import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Layanan Kami",
  description: "Temukan layanan kesehatan menyeluruh dari LYFLINE, mulai dari Medical Concierge hingga evakuasi medis darurat.",
  alternates: buildAlternates("/services", "id"),
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
