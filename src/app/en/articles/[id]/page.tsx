import { permanentRedirect } from "next/navigation";
import { getArticleData } from "@/lib/pageData";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EnArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = await getArticleData(id);
  const targetSlug = article?.slug || id;
  permanentRedirect(`/articles/${targetSlug}`);
}
