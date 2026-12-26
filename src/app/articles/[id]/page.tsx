import { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import ArticleClient from "./ArticleClient";
import { getArticleData, getOtherArticles } from "@/lib/pageData";
import { buildArticleMetadata } from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticleData(id);
  return buildArticleMetadata(article, "id");
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params;

  const article = await getArticleData(id);
  if (!article) {
    notFound();
  }

  const otherArticles = await getOtherArticles(article.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    image: article.imageUrl ? [article.imageUrl] : [],
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: "LYFLINE",
      url: process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id",
    },
    publisher: {
      "@type": "Organization",
      name: "LYFLINE",
      logo: {
        "@type": "ImageObject",
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id"}/logoIcon.webp`,
      },
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <ArticleClient article={article} otherArticles={otherArticles} />
      <Footer />
    </div>
  );
}
