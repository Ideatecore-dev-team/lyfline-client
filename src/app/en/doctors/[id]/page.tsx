import { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import DoctorClient from "@/app/doctors/[id]/DoctorClient";
import { getDoctorData } from "@/lib/pageData";
import { buildDoctorMetadata } from "@/lib/seo";

export const revalidate = 14400;

export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const doctor = await getDoctorData(id);
  return buildDoctorMetadata(doctor, "en");
}

export default async function EnDoctorDetailPage({ params }: PageProps) {
  const { id } = await params;
  const doctor = await getDoctorData(id);
  if (!doctor) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id";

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
            url: `${siteUrl}/en/doctors/${doctor.slug}`,
            ...(doctor.hospital && { worksFor: { "@type": "Hospital", name: doctor.hospital } }),
          }),
        }}
      />
      <DoctorClient doctor={doctor} />
      <Footer />
    </div>
  );
}
