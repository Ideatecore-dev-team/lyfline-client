import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import DoctorClient from "./DoctorClient";
import { supabase } from "@/lib/supabase";
import { mapDbDoctorToDoctor, resolveDoctorByIdOrSlug, getDoctorSlugMap } from "@/app/api/doctors/route";
import { getPartnerSlugMap } from "@/app/api/partners/route";
import { slugify, formatMetaDescription } from "@/lib/utils";

export const revalidate = 14400;

export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

const getDoctorData = cache(async (slug: string) => {
  const doctor = await resolveDoctorByIdOrSlug(slug);

  if (!doctor) {
    return null;
  }

  // Fetch doctor photo file list from storage
  const { data: fileList } = await supabase.storage
    .from("Lyfline Files")
    .list("Doctors");

  const formattedDoctor = mapDbDoctorToDoctor(doctor, fileList || []);
  const slugMap = await getDoctorSlugMap();
  const partnerSlugMap = await getPartnerSlugMap();
  formattedDoctor.slug = slugMap.get(doctor.id) || slugify(doctor.doctor_name);
  formattedDoctor.hospitalSlug = doctor.hospital_id ? partnerSlugMap.get(doctor.hospital_id) : undefined;

  return formattedDoctor;
});

export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { id } = await params;
  const doctor = await getDoctorData(id);

  if (!doctor) {
    return { title: "Doctor Not Found", robots: { index: false, follow: false } };
  }

  const images = doctor.imageUrl ? [{ url: doctor.imageUrl }] : [];
  const fallbackDesc = `Kenali ${doctor.name}, ${doctor.title || "dokter spesialis"} di ${doctor.hospital || "Jaringan LYFLINE"}.`;
  const description = formatMetaDescription(
    doctor.descriptionIndonesia || doctor.description,
    fallbackDesc
  );
  const title = doctor.title ? `${doctor.name} - ${doctor.title}` : doctor.name;

  return {
    title,
    description,
    alternates: { canonical: `/doctors/${doctor.slug}` },
    openGraph: { title: `${title} | LYFLINE`, description, type: "profile", images },
    twitter: { card: "summary_large_image", title: `${title} | LYFLINE`, description },
  };
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { id } = await params;
  const doctor = await getDoctorData(id);

  if (!doctor) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <NavBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            name: doctor.name,
            jobTitle: doctor.title,
            medicalSpecialty: doctor.specialty,
            image: doctor.imageUrl,
            knowsLanguage: doctor.language,
            url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id"}/doctors/${doctor.slug}`,
            ...(doctor.hospital && { worksFor: { "@type": "Hospital", name: doctor.hospital } }),
          }),
        }}
      />
      <DoctorClient doctor={doctor} />
      <Footer />
    </div>
  );
}
