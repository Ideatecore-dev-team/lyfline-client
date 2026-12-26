import type { Metadata } from "next";
import { type Doctor } from "@/data/doctorsData";
import { type Partner } from "@/data/partnersData";
import { type Article } from "@/data/articlesData";
import { SERVICES } from "@/data/mockData";
import { formatMetaDescription } from "@/lib/utils";

export type SeoLang = "id" | "en";

export function buildAlternates(path: string, lang: SeoLang = "id"): Metadata["alternates"] {
  const idPath = path.startsWith("/") ? path : `/${path}`;
  const enPath = idPath === "/" ? "/en" : `/en${idPath}`;
  return {
    canonical: lang === "en" ? enPath : idPath,
    languages: {
      id: idPath,
      en: enPath,
      "x-default": idPath,
    },
  };
}

export function buildDoctorMetadata(doctor: Doctor | null, lang: SeoLang = "id"): Metadata {
  if (!doctor) {
    return {
      title: lang === "en" ? "Doctor Not Found" : "Dokter Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const images = doctor.imageUrl ? [{ url: doctor.imageUrl }] : [];
  const rawBio =
    lang === "en"
      ? doctor.description || doctor.descriptionIndonesia
      : doctor.descriptionIndonesia || doctor.description;
  const fallbackDesc =
    lang === "en"
      ? `Meet ${doctor.name}, ${doctor.title || "specialist"} at ${doctor.hospital || "LYFLINE Network"}.`
      : `Kenali ${doctor.name}, ${doctor.title || "dokter spesialis"} di ${doctor.hospital || "Jaringan LYFLINE"}.`;
  const description = formatMetaDescription(rawBio, fallbackDesc);
  const title = doctor.title ? `${doctor.name} - ${doctor.title}` : doctor.name;

  return {
    title,
    description,
    alternates: buildAlternates(`/doctors/${doctor.slug}`, lang),
    openGraph: {
      title: `${title} | LYFLINE`,
      description,
      type: "profile",
      locale: lang === "en" ? "en_US" : "id_ID",
      images,
    },
    twitter: { card: "summary_large_image", title: `${title} | LYFLINE`, description },
  };
}

export function buildPartnerMetadata(partner: Partner | null, lang: SeoLang = "id"): Metadata {
  if (!partner) {
    return {
      title: lang === "en" ? "Partner Not Found" : "Mitra Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const images = partner.images && partner.images.length > 0 ? [{ url: partner.images[0] }] : [];
  const rawDesc =
    lang === "en"
      ? partner.description || partner.descriptionIndonesia
      : partner.descriptionIndonesia || partner.description;
  const fallbackDesc =
    lang === "en"
      ? `Learn more about ${partner.name} healthcare services and specialists with LYFLINE.`
      : `Pelajari layanan kesehatan dan dokter spesialis di ${partner.name} bersama LYFLINE.`;
  const description = formatMetaDescription(rawDesc, fallbackDesc);

  return {
    title: partner.name,
    description,
    alternates: buildAlternates(`/partners/${partner.slug}`, lang),
    openGraph: {
      title: `${partner.name} | LYFLINE`,
      description,
      locale: lang === "en" ? "en_US" : "id_ID",
      images,
    },
  };
}

export function buildServiceMetadata(slug: string, lang: SeoLang = "id"): Metadata {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  const title = lang === "en" ? service.title : service.title_id || service.title;
  const description = formatMetaDescription(
    lang === "en" ? service.description : service.description_id || service.description,
    title
  );
  return {
    title,
    description,
    alternates: buildAlternates(`/services/${service.slug}`, lang),
    openGraph: {
      title: `${title} | LYFLINE`,
      description,
      locale: lang === "en" ? "en_US" : "id_ID",
    },
  };
}

export function buildArticleMetadata(article: Article | null, lang: SeoLang = "id"): Metadata {
  if (!article) {
    return {
      title: lang === "en" ? "Article Not Found" : "Artikel Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const title = lang === "en" ? article.title : article.titleIndonesia || article.title;
  const rawIntro =
    lang === "en"
      ? article.intro?.[0] || article.introId?.[0]
      : article.introId?.[0] || article.intro?.[0];
  const description = formatMetaDescription(rawIntro, title);
  const path = `/articles/${article.slug || article.id}`;

  return {
    title,
    description,
    alternates: buildAlternates(path, lang),
    openGraph: {
      title: `${title} | LYFLINE`,
      description,
      locale: lang === "en" ? "en_US" : "id_ID",
      images: article.imageUrl ? [{ url: article.imageUrl }] : [],
    },
  };
}
