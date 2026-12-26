import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cari Dokter",
  description: "Cari dan temukan dokter spesialis terbaik dari jaringan rumah sakit mitra LYFLINE di Indonesia dan mancanegara.",
  alternates: buildAlternates("/doctors", "id"),
};

export default function DoctorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
