import { cache } from "react";
import { supabase } from "@/lib/supabase";
import { slugify } from "@/lib/utils";
import { mapDbDoctorToDoctor, resolveDoctorByIdOrSlug, getDoctorSlugMap } from "@/app/api/doctors/route";
import { mapDbPartnerToPartner, resolvePartnerByIdOrSlug, getPartnerSlugMap } from "@/app/api/partners/route";
import { mapDbArticleToArticle, resolveArticleByIdOrSlug, getArticleSlugMap, formatRawDate, type DbArticle } from "@/app/api/articles/route";

export const getDoctorData = cache(async (slug: string) => {
  const doctor = await resolveDoctorByIdOrSlug(slug);
  if (!doctor) return null;

  const { data: fileList } = await supabase.storage.from("Lyfline Files").list("Doctors");
  const formattedDoctor = mapDbDoctorToDoctor(doctor, fileList || []);
  const slugMap = await getDoctorSlugMap();
  const partnerSlugMap = await getPartnerSlugMap();
  formattedDoctor.slug = slugMap.get(doctor.id) || slugify(doctor.doctor_name);
  formattedDoctor.hospitalSlug = doctor.hospital_id ? partnerSlugMap.get(doctor.hospital_id) : undefined;
  return formattedDoctor;
});

export const getPartnerData = cache(async (slug: string) => {
  const partner = await resolvePartnerByIdOrSlug(slug);
  if (!partner) return null;

  const formatted = mapDbPartnerToPartner(partner);
  const slugMap = await getPartnerSlugMap();
  formatted.slug = slugMap.get(formatted.id) || slugify(formatted.name);
  return formatted;
});

const getBannerFileList = cache(async () => {
  const { data: fileList } = await supabase.storage.from("Lyfline Files").list("Articles/Banner");
  return fileList || [];
});

export const getArticleData = cache(async (slug: string) => {
  const article = await resolveArticleByIdOrSlug(slug);
  if (!article) return null;

  const fileList = await getBannerFileList();
  const formatted = mapDbArticleToArticle(article, fileList);
  const slugMap = await getArticleSlugMap();
  formatted.slug = slugMap.get(formatted.id) || slugify(formatted.title);
  return formatted;
});

export const getOtherArticles = cache(async (excludeId: string) => {
  const { data: articles } = await supabase
    .from("articles")
    .select("*")
    .neq("id", excludeId)
    .order("created_at", { ascending: false })
    .limit(3);

  const fileList = await getBannerFileList();
  const slugMap = await getArticleSlugMap();

  return (articles || []).map((art: DbArticle) => {
    const mapped = mapDbArticleToArticle(art, fileList);
    mapped.rawDate = mapped.rawDate || formatRawDate(art.created_at);
    mapped.slug = slugMap.get(mapped.id) || slugify(mapped.title);
    return mapped;
  });
});
