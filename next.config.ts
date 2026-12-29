import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./src/data/legacyRedirects";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "bymxyrhvntbfyxhvpxek.supabase.co",
      },
      {
        protocol: "https",
        hostname: "api.lyfline.id",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
  },
  async redirects() {
    const staticRedirects = [
      // Must stay first: the generic /id/:path* rule below would otherwise add a second hop.
      ...LEGACY_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/portfolio/:slug*", destination: "/partners", permanent: true },
      { source: "/id/portfolio/:slug*", destination: "/partners", permanent: true },
      {
        source: "/id",
        destination: "/",
        permanent: true,
      },
      {
        source: "/id/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/services",
        has: [{ type: "query", key: "service", value: "1" }],
        destination: "/services/medical-concierge",
        permanent: true,
      },
      {
        source: "/services",
        has: [{ type: "query", key: "service", value: "2" }],
        destination: "/services/medical-tourism",
        permanent: true,
      },
      {
        source: "/services",
        has: [{ type: "query", key: "service", value: "3" }],
        destination: "/services/medical-check-up",
        permanent: true,
      },
      {
        source: "/services",
        has: [{ type: "query", key: "service", value: "4" }],
        destination: "/services/homecare",
        permanent: true,
      },
      {
        source: "/services",
        has: [{ type: "query", key: "service", value: "5" }],
        destination: "/services/medical-evacuation",
        permanent: true,
      },
      {
        source: "/layanan-kami",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/partners/phythai-hospital",
        destination: "/partners/phyathai-hospital",
        permanent: true,
      },
      {
        source: "/en/partners/phythai-hospital",
        destination: "/en/partners/phyathai-hospital",
        permanent: true,
      },
    ];

    const redirectFromHost = process.env.REDIRECT_FROM_HOST;
    const canonicalUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!redirectFromHost || !canonicalUrl) return staticRedirects;

    // Parse host for circular redirect checks
    let canonicalHost = canonicalUrl;
    try {
      canonicalHost = new URL(canonicalUrl).host;
    } catch {
      // Fallback
    }

    if (redirectFromHost === canonicalHost) return staticRedirects;

    return [
      ...staticRedirects,
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: redirectFromHost,
          },
        ],
        destination: `${canonicalUrl}/:path*`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
