import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Mitra Rumah Sakit",
  description: "Jelajahi jaringan rumah sakit dan klinik mitra kelas dunia LYFLINE di 9 negara.",
  alternates: buildAlternates("/partners", "id"),
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
