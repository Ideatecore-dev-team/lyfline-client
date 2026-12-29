import { describe, it } from "node:test";
import assert from "node:assert/strict";

// --- src/lib/utils.ts --------------------------------------------------------

import {
  escapeIlike,
  normalizeBrandCasing,
  formatMetaDescription,
} from "@/lib/utils";

describe("escapeIlike", () => {
  it("escapes %, _, and \\", () => {
    assert.equal(escapeIlike("a%b"), "a\\%b");
    assert.equal(escapeIlike("a_b"), "a\\_b");
    assert.equal(escapeIlike("a\\b"), "a\\\\b");
  });
  it("escapes all three in one string", () => {
    assert.equal(escapeIlike("%_\\"), "\\%\\_\\\\");
  });
  it("leaves other characters untouched", () => {
    assert.equal(escapeIlike("hello world"), "hello world");
  });
  it("handles empty string", () => {
    assert.equal(escapeIlike(""), "");
  });
});

describe("normalizeBrandCasing", () => {
  it("converts prose 'lyfline' to 'LYFLINE'", () => {
    assert.equal(normalizeBrandCasing("Welcome to lyfline"), "Welcome to LYFLINE");
  });
  it("leaves a URL https://lyfline.id intact", () => {
    assert.equal(
      normalizeBrandCasing("Visit https://lyfline.id now"),
      "Visit https://lyfline.id now"
    );
  });
  it("leaves an email info@lyfline.id intact", () => {
    assert.equal(
      normalizeBrandCasing("Contact info@lyfline.id"),
      "Contact info@lyfline.id"
    );
    assert.equal(
      normalizeBrandCasing("Contact <info@lyfline.id>"),
      "Contact <info@lyfline.id>"
    );
  });
  it("handles empty string", () => {
    assert.equal(normalizeBrandCasing(""), "");
    assert.equal(normalizeBrandCasing("   "), "   ");
  });
});

describe("formatMetaDescription", () => {
  it("returns text unchanged when under maxLength", () => {
    const text = "A short description.";
    assert.equal(formatMetaDescription(text, "fb"), text);
  });
  it("uses fallback when raw is empty", () => {
    assert.equal(formatMetaDescription("", "fallback text"), "fallback text");
    assert.equal(formatMetaDescription(null, "fallback text"), "fallback text");
    assert.equal(formatMetaDescription(undefined, "fallback text"), "fallback text");
  });
  it("strips HTML tags", () => {
    assert.equal(
      formatMetaDescription("<p>Hello <b>world</b></p>", "fb"),
      "Hello world"
    );
  });
  it("decodes named entities &amp; &nbsp; and numeric &#39; and &#x27;", () => {
    assert.equal(
      formatMetaDescription("Tom & Jerry", "fb"),
      "Tom & Jerry"
    );
    assert.equal(
      formatMetaDescription("a&nbsp;b", "fb"),
      "a b"
    );
    assert.equal(
      formatMetaDescription("it&#39;s", "fb"),
      "it's"
    );
    assert.equal(
      formatMetaDescription("it&#x27;s", "fb"),
      "it's"
    );
  });
  it("truncates at or before maxLength with an ellipsis at a word boundary", () => {
    const long =
      "The quick brown fox jumps over the lazy dog and continues running across the green hills of Jakarta toward the international medical center for a comprehensive health screening package.";
    const out = formatMetaDescription(long, "fallback");
    assert.ok(out.length <= 155, `length ${out.length}`);
    assert.ok(out.endsWith("\u2026"), "should end with ellipsis");
  });
  it("returns fallback when decoded text is empty", () => {
    assert.equal(formatMetaDescription("<></>", "fb"), "fb");
  });
});

// --- src/lib/partnersQuery.ts ------------------------------------------------

import { buildLocation } from "@/lib/partnersQuery";

describe("buildLocation", () => {
  it("'Singapore','Singapore' -> 'Singapore'", () => {
    assert.equal(buildLocation("Singapore", "Singapore"), "Singapore");
  });
  it("city only -> country alone", () => {
    assert.equal(buildLocation("Singapore", "Singapore"), "Singapore");
  });
  it("'malaysia','Malaysia' -> 'Malaysia'", () => {
    assert.equal(buildLocation("malaysia", "Malaysia"), "Malaysia");
  });
  it("empty city -> country", () => {
    assert.equal(buildLocation("", "Indonesia"), "Indonesia");
    assert.equal(buildLocation("   ", "Indonesia"), "Indonesia");
  });
  it("distinct city/country -> 'City, Country'", () => {
    assert.equal(buildLocation("Kuala Lumpur", "Malaysia"), "Kuala Lumpur, Malaysia");
  });
  it("trims whitespace", () => {
    assert.equal(buildLocation("  Singapore  ", "Singapore"), "Singapore");
    assert.equal(buildLocation("  Kuala Lumpur  ", "  Malaysia  "), "Kuala Lumpur, Malaysia");
  });
});

// --- src/lib/doctorsQuery.ts -------------------------------------------------

import { splitSpecialty } from "@/lib/doctorsQuery";

describe("splitSpecialty", () => {
  it("keeps 'Ear, Nose & Throat (ENT)' as a single item", () => {
    assert.deepEqual(splitSpecialty("Ear, Nose & Throat (ENT)"), ["Ear, Nose & Throat (ENT)"]);
  });
  it("splits 'Cardiology, Internal Medicine' into 2 items", () => {
    assert.deepEqual(splitSpecialty("Cardiology, Internal Medicine"), [
      "Cardiology",
      "Internal Medicine",
    ]);
  });
  it("empty string -> []", () => {
    assert.deepEqual(splitSpecialty(""), []);
    assert.deepEqual(splitSpecialty("   "), []);
  });
});

// --- src/lib/articlesQuery.ts ------------------------------------------------

import { formatDate, normalizeArticleHeadings } from "@/lib/articlesQuery";

describe("formatDate", () => {
  it("ID format '18 Juli 2026'", () => {
    assert.equal(formatDate("2026-07-18T00:00:00.000Z", "id"), "18 Juli 2026");
  });
  it("EN format 'July 18, 2026'", () => {
    assert.equal(formatDate("2026-07-18T00:00:00.000Z", "en"), "July 18, 2026");
  });
  it("invalid date returns the input unchanged (fallback)", () => {
    assert.equal(formatDate("not-a-date", "id"), "not-a-date");
    assert.equal(formatDate("2026-13-40", "en"), "2026-13-40");
  });
});

describe("normalizeArticleHeadings", () => {
  it("promotes <p><b>...</b></p> to <h2>", () => {
    assert.equal(
      normalizeArticleHeadings("<p><b>Subheading</b></p>"),
      "<h2>Subheading</h2>"
    );
  });
  it("promotes <p><strong>...</strong></p> to <h2>", () => {
    assert.equal(
      normalizeArticleHeadings("<p><strong>Subheading</strong></p>"),
      "<h2>Subheading</h2>"
    );
  });
  it("promotes bare <b>...</b> to <h2>", () => {
    assert.equal(
      normalizeArticleHeadings("<b>Subheading</b>"),
      "<h2>Subheading</h2>"
    );
  });
  it("keeps inline bold inside a paragraph intact", () => {
    assert.equal(
      normalizeArticleHeadings("<p>Teks <b>tebal</b></p>"),
      "<p>Teks <b>tebal</b></p>"
    );
  });
  it("empty string -> empty string", () => {
    assert.equal(normalizeArticleHeadings(""), "");
  });
});

// --- src/lib/seo.ts ----------------------------------------------------------

import {
  formatDoctorMetaTitle,
  buildAlternates,
  buildDoctorMetadata,
  buildPartnerMetadata,
  buildArticleMetadata,
  pickOgImages,
} from "@/lib/seo";

describe("formatDoctorMetaTitle", () => {
  it("keeps a short name intact", () => {
    assert.equal(formatDoctorMetaTitle("John Doe"), "John Doe");
  });
  it("truncates a long name with specialty to <= 55 chars", () => {
    const name = "Dr. dr. Dafsah Arifa Juzar, Sp.JP (K) FIHA, FAsCC, FESC, FAPSIC, FSCAI";
    const specialty = "Cardiologist";
    const title = formatDoctorMetaTitle(name, specialty);
    assert.ok(title.length <= 55, `length ${title.length}`);
  });
});

describe("buildAlternates", () => {
  it("includeEn=true -> canonical EN when lang='en', languages id/en/x-default", () => {
    const a = buildAlternates("/partners/icon-cancer", "en", true);
    assert.equal(a?.canonical, "/en/partners/icon-cancer");
    assert.deepEqual(a?.languages, {
      id: "/partners/icon-cancer",
      en: "/en/partners/icon-cancer",
      "x-default": "/partners/icon-cancer",
    });
  });
  it("includeEn=false -> no 'en' language, canonical stays id", () => {
    const a = buildAlternates("/partners/icon-cancer", "id", false);
    assert.equal(a.canonical, "/partners/icon-cancer");
    assert.deepEqual(a.languages, {
      id: "/partners/icon-cancer",
      "x-default": "/partners/icon-cancer",
    });
  });
});

describe("buildPartnerMetadata", () => {
  it("Icon Cancer Centre Singapore uses country in title", () => {
    const meta = buildPartnerMetadata(
      {
        id: "1",
        name: "Icon Cancer Centre",
        country: "Singapore",
        slug: "icon-cancer-singapore",
        description: "",
        images: [],
      },
      "id"
    );
    assert.equal(meta.title, "Icon Cancer Centre Singapore");
  });
  it("Icon Cancer Centre Malaysia uses country in title", () => {
    const meta = buildPartnerMetadata(
      {
        id: "2",
        name: "Icon Cancer Centre",
        country: "Malaysia",
        slug: "icon-cancer-malaysia",
        description: "",
        images: [],
      },
      "id"
    );
    assert.equal(meta.title, "Icon Cancer Centre Malaysia");
  });
  it("default partner falls back to name for title", () => {
    const meta = buildPartnerMetadata(
      {
        id: "3",
        name: "General Hospital",
        country: "Indonesia",
        slug: "general-hospital",
        description: "",
        images: [],
      },
      "id"
    );
    assert.equal(meta.title, "General Hospital");
  });
  it("default OG image '/images/og-default.jpg' when no images", () => {
    const meta = buildPartnerMetadata(
      {
        id: "4",
        name: "Some Hospital",
        country: "Indonesia",
        slug: "some-hospital",
        description: "",
        images: [],
      },
      "id"
    );
    assert.deepEqual(meta.openGraph?.images, [
      { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "LYFLINE" },
    ]);
  });
  it("skips video URLs and picks first real image or falls back to default OG image", () => {
    assert.deepEqual(pickOgImages(["https://cdn.example.com/intro.mp4", "https://cdn.example.com/photo.jpg"]), [
      { url: "https://cdn.example.com/photo.jpg" },
    ]);
    assert.deepEqual(pickOgImages(["https://cdn.example.com/only-video.mp4", "   ", null]), [
      { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "LYFLINE" },
    ]);
    const docMeta = buildDoctorMetadata(
      { id: "d1", name: "dr. Budi", slug: "dr-budi", imageUrl: "https://cdn.example.com/clip.mp4" } as never,
      "id"
    );
    assert.deepEqual(docMeta.openGraph?.images, [
      { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "LYFLINE" },
    ]);
    const artMeta = buildArticleMetadata(
      { id: "a1", title: "Artikel Tes", slug: "artikel-tes", imageUrl: "" } as never,
      "id"
    );
    assert.deepEqual(artMeta.openGraph?.images, [
      { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "LYFLINE" },
    ]);
  });
});

// --- src/lib/constants.ts ----------------------------------------------------

import { buildPartnerWhatsAppHref } from "@/lib/constants";

describe("buildPartnerWhatsAppHref", () => {
  it("ID encodes name including '&' and spaces", () => {
    const href = buildPartnerWhatsAppHref("Icon Cancer & Health Centre");
    assert.ok(href.startsWith("https://wa.me/6281291578559?text="));
    assert.ok(href.includes("Icon%20Cancer%20%26%20Health%20Centre"));
    const decoded = decodeURIComponent(href.split("text=")[1]);
    assert.ok(decoded.startsWith("Halo LYFLINE"));
    assert.ok(decoded.includes("Icon Cancer & Health Centre"));
  });
  it("EN encodes name including '&' and spaces", () => {
    const href = buildPartnerWhatsAppHref("Icon Cancer & Health Centre", "en");
    assert.ok(href.includes("Icon%20Cancer%20%26%20Health%20Centre"));
    const decoded = decodeURIComponent(href.split("text=")[1]);
    assert.ok(decoded.startsWith("Hello LYFLINE"));
    assert.ok(decoded.includes("Icon Cancer & Health Centre"));
  });
});

// --- src/context/LanguageContext.tsx (translateSpecialtyToId) ----------------

import { translateSpecialtyToId } from "@/context/LanguageContext";

describe("translateSpecialtyToId", () => {
  it("EN passes through unchanged", () => {
    assert.equal(translateSpecialtyToId("Orthopedic Surgeon", "en"), "Orthopedic Surgeon");
  });
  it("ID translates Orthopedic Surgeon", () => {
    assert.equal(
      translateSpecialtyToId("Orthopedic Surgeon", "id"),
      "Dokter Spesialis Ortopedi"
    );
  });
  it("ID translates Ear, Nose & Throat (ENT)", () => {
    assert.equal(
      translateSpecialtyToId("Ear, Nose & Throat (ENT)", "id"),
      "Dokter Spesialis THT-KL"
    );
  });
  it("ID translates Psychiatrist", () => {
    assert.equal(
      translateSpecialtyToId("Psychiatrist", "id"),
      "Dokter Spesialis Kedokteran Jiwa (Sp.KJ)"
    );
  });
  it("unknown passes through", () => {
    assert.equal(translateSpecialtyToId("Podiatrist", "id"), "Podiatrist");
  });
  it("case-insensitive", () => {
    assert.equal(
      translateSpecialtyToId("ORTHOPEDIC SURGEON", "id"),
      "Dokter Spesialis Ortopedi"
    );
  });
});
