import type { Metadata } from "next";
import DoctorsPage from "@/app/doctors/page";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export const revalidate = 14400;

export const metadata: Metadata = {
  title: "Find a Doctor",
  description: "Search and match with top international medical specialists across our global hospital network.",
  alternates: buildAlternates("/doctors", "en"),
  openGraph: {
    title: "Find a Doctor | LYFLINE",
    description: "Search and match with top international medical specialists across our global hospital network.",
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Find a Doctor | LYFLINE",
    description: "Search and match with top international medical specialists across our global hospital network.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default DoctorsPage;
