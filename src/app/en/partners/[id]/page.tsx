import { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import PartnerClient from "@/app/partners/[id]/PartnerClient";
import { queryDoctors } from "@/lib/doctorsQuery";
import { getPartnerData } from "@/lib/pageData";
import { slugify } from "@/lib/utils";
import { buildPartnerMetadata } from "@/lib/seo";

export const revalidate = 14400;

export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const partner = await getPartnerData(id);
  return buildPartnerMetadata(partner, "en");
}

export default async function EnPartnerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const partner = await getPartnerData(id);
  if (!partner) notFound();

  const doctorsRes = await queryDoctors({ hospital_id: partner.id });
  const initialDoctors = Array.isArray(doctorsRes) ? doctorsRes : doctorsRes.data || [];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <NavBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Hospital",
            name: partner.name,
            description: partner.description,
            image: partner.logoUrl || partner.images?.[0],
            telephone: partner.phone || undefined,
            email: partner.email || undefined,
            address: partner.address,
            url: `${siteUrl}/en/partners/${partner.slug}`,
            ...(initialDoctors.length > 0 && {
              employee: initialDoctors.map((doc) => ({
                "@type": "Physician",
                name: doc.name,
                url: `${siteUrl}/en/doctors/${doc.slug || slugify(doc.name)}`,
              })),
            }),
          }),
        }}
      />
      <PartnerClient partner={partner} initialDoctors={initialDoctors} />
      <Footer />
    </div>
  );
}
