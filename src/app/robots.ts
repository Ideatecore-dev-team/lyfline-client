import { MetadataRoute } from "next";
import { IS_PRODUCTION } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id").replace(/\/+$/, "");
  if (!IS_PRODUCTION) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] },
      { userAgent: ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-Web", "Google-Extended", "PerplexityBot"], allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
