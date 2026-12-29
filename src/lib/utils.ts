import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string) {
  if (!text) return '';
  return text
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function extractIdFromSlug(slug: string) {
  if (!slug) return '';
  // UUID length is 36. If it's a UUID at the end of the slug, extract it.
  const uuidMatch = slug.match(/([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/);
  if (uuidMatch) return uuidMatch[1];
  
  // Fallback for numeric IDs (from mock data)
  const parts = slug.split('-');
  return parts[parts.length - 1];
}

/** Normalize prose occurrences of "Lyfline" to "LYFLINE" without altering URLs or emails. */
export function normalizeBrandCasing(text: string): string {
  if (!text) return "";
  return text.replace(/(?<![.@/])\blyfline\b(?![.@])/gi, "LYFLINE");
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "'",
  rsquo: "'",
  ldquo: '"',
  rdquo: '"',
};

/** Decode HTML entities, strip tags, and truncate at a word boundary for meta descriptions. */
export function formatMetaDescription(
  raw: string | null | undefined,
  fallback: string,
  maxLength = 155
): string {
  const source = (raw || "").trim() || fallback;
  const decoded = source
    .replace(/<[^>]*>/g, " ")
    .replace(/&([a-zA-Z]+);/g, (m, name) => NAMED_ENTITIES[name.toLowerCase()] ?? m)
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\s+/g, " ")
    .trim();

  const text = decoded || fallback;
  if (text.length <= maxLength) return text;

  const slice = text.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:!?-]+$/, "").trim()}…`;
}

// Escape LIKE wildcards so user input matches literally in ilike / or() filters.
export function escapeIlike(text: string) {
  return text.replace(/[\\%_]/g, (c) => `\\${c}`);
}
