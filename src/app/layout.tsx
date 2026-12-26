import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { IS_PRODUCTION } from "@/lib/constants";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id"),
  title: {
    template: "%s | LYFLINE",
    default: "LYFLINE | Medical Concierge & Tourism",
  },
  description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
  icons: {
    icon: "/logoIcon.webp",
    shortcut: "/logoIcon.webp",
    apple: "/logoIcon.webp",
  },
  keywords: [
    "LYFLINE",
    "international healthcare",
    "medical facilitator",
    "hospital matching",
    "medical tourism",
    "healthcare journey",
    "medical appointment",
    "international doctors",
  ],
  authors: [{ name: "LYFLINE" }],
  openGraph: {
    title: "LYFLINE | Medical Concierge & Tourism",
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id",
    siteName: "LYFLINE",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/logoBlack.webp",
        width: 1200,
        height: 630,
        alt: "LYFLINE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LYFLINE | Medical Concierge & Tourism",
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
    images: ["/logoBlack.webp"],
  },
  robots: {
    index: IS_PRODUCTION,
    follow: IS_PRODUCTION,
  },
  alternates: {
    canonical: "/",
    languages: {
      id: "/",
      en: "/en",
      "x-default": "/",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: "LYFLINE",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id",
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id"}/logoIcon.webp`,
    description: "LYFLINE simplifies your healthcare journey by providing seamless access to world-class hospitals locally & globally.",
  };

  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LYFLINE",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://lyfline.id",
    inLanguage: ["id", "en"],
  };

  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAFCFF] text-slate-800">
        <Script
          id="google-tag-src"
          src={`https://www.googletagmanager.com/gtm.js?id=${process.env.NEXT_PUBLIC_GTM_ID || "GTM-N3N3B4XR"}`}
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
