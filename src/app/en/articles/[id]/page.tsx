import { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import ArticleClient from "@/app/articles/[id]/ArticleClient";
import { getArticleData, getOtherArticles } from "@/lib/pageData";
import { buildArticleMetadata } from "@/lib/seo";

export const revalidate = 86400;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticleData(id);
  return buildArticleMetadata(article, "en");
}

export default async function EnArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = await getArticleData(id);
  if (!article) notFound();

  const otherArticles = await getOtherArticles(article.id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <NavBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            image: article.imageUrl ? [article.imageUrl] : undefined,
            datePublished: article.date,
            author: { "@type": "Organization", name: "LYFLINE" },
            publisher: { "@type": "Organization", name: "LYFLINE" },
            url: `${siteUrl}/en/articles/${article.slug || article.id}`,
          }),
        }}
      />
      <ArticleClient article={article} otherArticles={otherArticles} />
      <Footer />
    </div>
  );
}
