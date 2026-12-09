import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";
import { slugify } from "@/lib/utils";
import { getArticleSlugMap } from "@/app/api/articles/route";
import { getPartnerSlugMap } from "@/app/api/partners/route";
import { getDoctorSlugMap } from "@/app/api/doctors/route";
import { SERVICES } from "@/data/mockData";

export const revalidate = 14400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id";
  const staticRoutes = ["", "/about", "/services", "/doctors", "/partners", "/articles", "/faq"];
  
  const routes: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  SERVICES.forEach((service) =>
    routes.push({ url: `${baseUrl}/services/${service.slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 })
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
        routes.push({
          url: `${baseUrl}/articles/${slug}`,
          lastModified: article.updated_at ? new Date(article.updated_at) : new Date(),
          changeFrequency: "weekly",
          priority: 0.7,
        });
      });
    }

    const partnerSlugMap = await getPartnerSlugMap();
    partnerSlugMap.forEach((slug) =>
      routes.push({ url: `${baseUrl}/partners/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 })
    );

    const doctorSlugMap = await getDoctorSlugMap();
    doctorSlugMap.forEach((slug) =>
      routes.push({ url: `${baseUrl}/doctors/${slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 })
    );
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }

  return routes;
}
