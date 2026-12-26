import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";
import { slugify } from "@/lib/utils";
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
    const { data: articles } = await supabase
      .from("articles")
      .select("id, article_title, updated_at")
      .eq("is_published", true);

    const articleSlugMap = await getArticleSlugMap();
    if (articles) {
      articles.forEach((article) => {
        const slug = articleSlugMap.get(article.id) || slugify(article.article_title);
        const mod = article.updated_at ? new Date(article.updated_at) : new Date();
        routes.push(...buildEntry(`/articles/${slug}`, "weekly", 0.7, mod));
      });
    }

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
