import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";
import { getArticleSlugMap } from "@/app/api/articles/route";
import { getPartnerSlugMap } from "@/app/api/partners/route";
import { getDoctorSlugMap } from "@/app/api/doctors/route";
import { SERVICES } from "@/data/mockData";

export const revalidate = 14400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id").replace(/\/+$/, "");
  const staticRoutes = ["", "/about", "/services", "/doctors", "/partners", "/articles", "/faq"];

  const buildEntry = (
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified = new Date()
  ): MetadataRoute.Sitemap[number][] => {
    const idUrl = `${baseUrl}${path}`;
    const enUrl = `${baseUrl}${path === "" ? "/en" : `/en${path}`}`;
    const alternates = { languages: { id: idUrl, en: enUrl } };
    return [
      { url: idUrl, lastModified, changeFrequency, priority, alternates },
      { url: enUrl, lastModified, changeFrequency, priority, alternates },
    ];
  };

  const routes: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
    buildEntry(route, "weekly", route === "" ? 1.0 : 0.8)
  );

  SERVICES.forEach((service) =>
    routes.push(...buildEntry(`/services/${service.slug}`, "monthly", 0.7))
  );

  try {
    const [{ data: articles }, articleSlugMap] = await Promise.all([
      supabase.from("articles").select("id, updated_at"),
      getArticleSlugMap(),
    ]);
    const articleUpdatedMap = new Map(
      (articles || []).map((a) => [a.id, a.updated_at ? new Date(a.updated_at) : new Date()])
    );
    articleSlugMap.forEach((slug, id) => {
      routes.push({
        url: `${baseUrl}/articles/${slug}`,
        lastModified: articleUpdatedMap.get(id) || new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });

    const partnerSlugMap = await getPartnerSlugMap();
    partnerSlugMap.forEach((slug) =>
      routes.push(...buildEntry(`/partners/${slug}`, "monthly", 0.6))
    );

    const doctorSlugMap = await getDoctorSlugMap();
    doctorSlugMap.forEach((slug) =>
      routes.push(...buildEntry(`/doctors/${slug}`, "monthly", 0.6))
    );
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }

  return routes;
}
