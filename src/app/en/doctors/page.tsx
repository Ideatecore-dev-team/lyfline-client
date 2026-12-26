import type { Metadata } from "next";
import DoctorsPage from "@/app/doctors/page";
import { buildAlternates } from "@/lib/seo";

export const revalidate = 14400;

export const metadata: Metadata = {
  title: "Find a Doctor",
  description: "Search and match with top international medical specialists across our global hospital network.",
  alternates: buildAlternates("/doctors", "en"),
  openGraph: {
    title: "Find a Doctor | LYFLINE",
    description: "Search and match with top international medical specialists across our global hospital network.",
    locale: "en_US",
  },
};

export default DoctorsPage;
