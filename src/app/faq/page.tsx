import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { FaqSection } from "@/sections/FaqSection";
import { FAQ_ITEMS } from "@/data/faqData";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const description = "Pertanyaan yang sering diajukan seputar layanan fasilitasi medis dan berobat ke luar negeri bersama LYFLINE.";
  return {
    title: "FAQ",
    description,
    alternates: buildAlternates("/faq", "id"),
    openGraph: { title: "FAQ | LYFLINE", description, locale: "id_ID", images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title: "FAQ | LYFLINE", description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default function FaqPage() {
  // JSON-LD uses Indonesian text, the default language of the site.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question.id,
      acceptedAnswer: { "@type": "Answer", text: item.answer.id },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NavBar />
      <main className="grow pt-20 w-full bg-primary-light flex flex-col justify-start items-center relative overflow-x-hidden">
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
