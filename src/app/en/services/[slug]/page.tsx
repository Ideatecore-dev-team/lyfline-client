import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/mockData";
import { buildServiceMetadata } from "@/lib/seo";
import ServicesView from "@/app/services/ServicesView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildServiceMetadata(slug, "en");
}

export default async function EnServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (!SERVICES.some((s) => s.slug === slug)) notFound();
  return <ServicesView activeSlug={slug} />;
}
