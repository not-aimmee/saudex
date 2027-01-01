// src/components/SEO.tsx
import { Helmet } from "react-helmet-async";
import { useLayoutEffect } from "react";
import { withBreadcrumbs, type JsonLd } from "../pages/data/schema";

interface SEOProps {
  title?: string;
  description: string;
  keywords?: string;
  canonical?: string;           // e.g. "https://yoursite.com/industries/cold-chain"
  ogImage?: string;             // absolute URL to OG image
  ogType?: "website" | "article";
  noIndex?: boolean;           // set true on drafts / internal pages
  schemaMarkup?: JsonLd;
  breadcrumbName?: string;
}

const SITE_NAME = "Saudex Global";           // ← change this
const BASE_URL  = "https://saudexglobal.com";    // ← change this
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/indus-hero.webp`;

export function truncateAtWord(value: string, maxLength: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const shortened = normalized.slice(0, maxLength + 1);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength).trim().replace(/[,:;-]+$/, "")}...`;
}

export function seoTitle(title: string) {
  const normalized = title.replace(/\s+/g, " ").trim();
  if (normalized.length <= 55) return normalized;
  const suffixMatch = normalized.match(/\s\|\s[^|]+$/);
  const suffix = suffixMatch?.[0] ?? "";
  const brandSuffix = suffix && suffix.length < 24 ? suffix : " | Saudex Global";
  const titlePrefix = normalized.slice(0, suffixMatch?.index ?? normalized.length).trim();
  const maxPrefixLength = 55 - brandSuffix.length;
  let base = titlePrefix.slice(0, maxPrefixLength);
  if (
    titlePrefix.length > maxPrefixLength &&
    !/\s/.test(titlePrefix[maxPrefixLength] ?? "")
  ) {
    const lastSpace = base.lastIndexOf(" ");
    if (lastSpace > 0) base = base.slice(0, lastSpace);
  }
  base = base
    .trim()
    .replace(/[\s&,:;-]+$/, "")
    .replace(/\s+(?:and|or|for|with|to|of|the|a|an)$/i, "")
    .replace(/[\s&,:;-]+$/, "");
  return `${base}${brandSuffix}`;
}

export function seoDescription(description: string) {
  return truncateAtWord(description, 140);
}

export function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  noIndex = false,
  schemaMarkup ,
  breadcrumbName,
}: SEOProps) {
  const normalizedTitle = title ? seoTitle(title) : undefined;
  const normalizedDescription = seoDescription(description);
  const normalizePath = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
  const isCurrentPage =
    !canonical ||
    typeof window === "undefined" ||
    normalizePath(new URL(canonical, window.location.origin).pathname) ===
      normalizePath(window.location.pathname);
  const structuredData = noIndex
    ? undefined
    : withBreadcrumbs(schemaMarkup, canonical, normalizedTitle, breadcrumbName);

  useLayoutEffect(() => {
    if (!canonical || !isCurrentPage) return;
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.href = canonical;
      return;
    }

    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = canonical;
    document.head.append(link);
  }, [canonical, isCurrentPage]);

  if (!isCurrentPage) return null;

  return (
    <Helmet>
      {/* ── Primary ───────────────────────────────────── */}
      {normalizedTitle && <title>{normalizedTitle}</title>}
      <meta name="description" content={normalizedDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* ── Open Graph ────────────────────────────────── */}
      {normalizedTitle && <meta property="og:title" content={normalizedTitle} />}
      <meta property="og:description" content={normalizedDescription} />
      <meta property="og:type"        content={ogType} />
      <meta property="og:image"       content={ogImage} />
      <meta property="og:site_name"   content={SITE_NAME} />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* ── Twitter Card ──────────────────────────────── */}
      <meta name="twitter:card"        content="summary_large_image" />
      {normalizedTitle && <meta name="twitter:title" content={normalizedTitle} />}
      <meta name="twitter:description" content={normalizedDescription} />
      <meta name="twitter:image"       content={ogImage} />
      {/*schema markup */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}
