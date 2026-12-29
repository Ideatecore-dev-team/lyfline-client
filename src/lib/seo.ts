import type { Metadata } from "next";
import { type Doctor } from "@/data/doctorsData";
import { type Partner } from "@/data/partnersData";
import { type Article } from "@/data/articlesData";
import { SERVICES } from "@/data/mockData";
import { formatMetaDescription } from "@/lib/utils";
import { isVideoUrl } from "@/lib/media";

export type SeoLang = "id" | "en";

export const DEFAULT_OG_IMAGE_PATH = "/images/og-default.jpg";
export const DEFAULT_OG_IMAGE = {
  url: DEFAULT_OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: "LYFLINE",
};

/** Pick the first non-empty, non-video image URL for social sharing, or fall back to DEFAULT_OG_IMAGE. */
export function pickOgImages(candidates: Array<string | null | undefined>) {
  const valid = candidates.find((u): u is string => {
    const trimmed = (u || "").trim();
    return Boolean(trimmed) && !isVideoUrl(trimmed);
  });
  return valid ? [{ url: valid.trim() }] : [DEFAULT_OG_IMAGE];
}

const MAX_DOCTOR_TITLE_LEN = 55; // + " | LYFLINE" (10 chars) = 65 chars max

function shortenDoctorName(name: string): string {
  const trimmed = name.trim();
  const commaIdx = trimmed.indexOf(",");
  if (commaIdx === -1) return trimmed;

  const baseName = trimmed.slice(0, commaIdx).trim();
  const rest = trimmed.slice(commaIdx + 1).trim();
  const spMatch = rest.match(/^(Sp\.[A-Za-z0-9-]+(?:\s*\([^)]+\))?)/);
  if (spMatch) {
    const sp = spMatch[1].replace(/\s*\(/g, "(");
    return `${baseName}, ${sp}`;
  }
  return baseName;
}

function truncateAtWord(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen).trim();
  const lastSpace = slice.lastIndexOf(" ");
  return lastSpace > maxLen * 0.5 ? slice.slice(0, lastSpace).replace(/[,\s-]+$/, "") : slice;
}

export function formatDoctorMetaTitle(name: string, specialtyTitle?: string): string {
  const full = specialtyTitle ? `${name} - ${specialtyTitle}` : name;
  if (full.length <= MAX_DOCTOR_TITLE_LEN) return full;

  let shortName = shortenDoctorName(name);
  if (
    shortName.startsWith("Dr. dr. ") &&
    `${shortName}${specialtyTitle ? ` - ${specialtyTitle}` : ""}`.length > MAX_DOCTOR_TITLE_LEN
  ) {
    shortName = shortName.replace(/^Dr\.\s+dr\.\s+/, "dr. ");
  }

  const candidate = specialtyTitle ? `${shortName} - ${specialtyTitle}` : shortName;
  if (candidate.length <= MAX_DOCTOR_TITLE_LEN) return candidate;

  if (specialtyTitle && shortName.length <= MAX_DOCTOR_TITLE_LEN - 6) {
    const remaining = MAX_DOCTOR_TITLE_LEN - shortName.length - 3;
    return `${shortName} - ${truncateAtWord(specialtyTitle, remaining)}`;
  }

  return truncateAtWord(shortName, MAX_DOCTOR_TITLE_LEN);
}

export function buildAlternates(
  path: string,
  lang: SeoLang = "id",
  includeEn = true
): Metadata["alternates"] {
  const idPath = path.startsWith("/") ? path : `/${path}`;
  const enPath = idPath === "/" ? "/en" : `/en${idPath}`;
  return {
    canonical: lang === "en" && includeEn ? enPath : idPath,
    languages: includeEn
      ? { id: idPath, en: enPath, "x-default": idPath }
      : { id: idPath, "x-default": idPath },
  };
}

export function buildDoctorMetadata(doctor: Doctor | null, lang: SeoLang = "id"): Metadata {
  if (!doctor) {
    return {
      title: lang === "en" ? "Doctor Not Found" : "Dokter Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const images = pickOgImages([doctor.imageUrl]);
  const rawBio =
    lang === "en"
      ? doctor.description || doctor.descriptionIndonesia
      : doctor.descriptionIndonesia || doctor.description;
  const fallbackDesc =
    lang === "en"
      ? `Meet ${doctor.name}, ${doctor.title || "specialist"} at ${doctor.hospital || "LYFLINE Network"}.`
      : `Kenali ${doctor.name}, ${doctor.title || "dokter spesialis"} di ${doctor.hospital || "Jaringan LYFLINE"}.`;
  const description = formatMetaDescription(rawBio, fallbackDesc);
  const title = formatDoctorMetaTitle(doctor.name, doctor.title);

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
    twitter: { card: "summary_large_image", title: `${title} | LYFLINE`, description, images },
  };
}

export function buildPartnerMetadata(partner: Partner | null, lang: SeoLang = "id"): Metadata {
  if (!partner) {
    return {
      title: lang === "en" ? "Partner Not Found" : "Mitra Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const images = pickOgImages(partner.images || []);
  const rawDesc =
    lang === "en"
      ? partner.description || partner.descriptionIndonesia
      : partner.descriptionIndonesia || partner.description;
  const fallbackDesc =
    lang === "en"
      ? `Learn more about ${partner.name} healthcare services and specialists with LYFLINE.`
      : `Pelajari layanan kesehatan dan dokter spesialis di ${partner.name} bersama LYFLINE.`;
  const description = formatMetaDescription(rawDesc, fallbackDesc);
  const partnerTitle =
    partner.name.trim().toLowerCase() === "icon cancer centre" && partner.country
      ? `${partner.name} ${partner.country}`
      : partner.name;

  return {
    title: partnerTitle,
    description,
    alternates: buildAlternates(`/partners/${partner.slug}`, lang),
    openGraph: {
      title: `${partnerTitle} | LYFLINE`,
      description,
      locale: lang === "en" ? "en_US" : "id_ID",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${partnerTitle} | LYFLINE`,
      description,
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
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | LYFLINE`,
      description,
      images: [DEFAULT_OG_IMAGE],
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
  const images = pickOgImages([article.imageUrl]);

  return {
    title,
    description,
    alternates: buildAlternates(path, "id", false),
    openGraph: {
      title: `${title} | LYFLINE`,
      description,
      locale: "id_ID",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | LYFLINE`,
      description,
      images,
    },
  };
}
