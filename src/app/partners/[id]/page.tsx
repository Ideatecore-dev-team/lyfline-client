import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import PartnerClient from "./PartnerClient";
import { mapDbPartnerToPartner, resolvePartnerByIdOrSlug, getPartnerSlugMap } from "@/app/api/partners/route";
import { queryDoctors } from "@/lib/doctorsQuery";
import { slugify, formatMetaDescription } from "@/lib/utils";

export const revalidate = 14400;

export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

const getPartnerData = cache(async (slug: string) => {
  const partner = await resolvePartnerByIdOrSlug(slug);

  if (!partner) {
    return null;
  }

  const formatted = mapDbPartnerToPartner(partner);
  const slugMap = await getPartnerSlugMap();
  formatted.slug = slugMap.get(formatted.id) || slugify(formatted.name);
  return formatted;
});

export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { id } = await params;
  const partner = await getPartnerData(id);

  if (!partner) {
    return { title: "Partner Not Found", robots: { index: false, follow: false } };
  }

  const images = partner.images && partner.images.length > 0
    ? [{ url: partner.images[0] }]
    : [];

  const description = formatMetaDescription(
    partner.descriptionIndonesia || partner.description,
    `Pelajari layanan kesehatan dan dokter spesialis di ${partner.name} bersama LYFLINE.`
  );

  return {
    title: partner.name,
    description,
    alternates: { canonical: `/partners/${partner.slug}` },
    openGraph: {
      title: `${partner.name} | LYFLINE`,
      description,
      images,
    },
  };
}

export default async function PartnerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const partner = await getPartnerData(id);

  if (!partner) {
    notFound();
  }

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
            url: `${siteUrl}/partners/${partner.slug}`,
            ...(initialDoctors.length > 0 && {
              employee: initialDoctors.map((doc) => ({
                "@type": "Physician",
                name: doc.name,
                url: `${siteUrl}/doctors/${doc.slug || slugify(doc.name)}`,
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
