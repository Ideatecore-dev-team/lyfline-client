import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { FaqSection } from "@/sections/FaqSection";
import { FAQ_ITEMS } from "@/data/faqData";
import { buildAlternates, DEFAULT_OG_IMAGE } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const description = "Frequently asked questions about medical treatment abroad with LYFLINE.";
  return {
    title: "FAQ",
    description,
    alternates: buildAlternates("/faq", "en"),
    openGraph: { title: "FAQ | LYFLINE", description, locale: "en_US", images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title: "FAQ | LYFLINE", description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default function EnFaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.en,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFCFF]">
      <NavBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="grow pt-[80px]">
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
