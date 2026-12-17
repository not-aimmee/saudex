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
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/indus.webp`;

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
  const normalizePath = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
  const isCurrentPage =
    !canonical ||
    typeof window === "undefined" ||
    normalizePath(new URL(canonical, window.location.origin).pathname) ===
      normalizePath(window.location.pathname);
  const structuredData = noIndex
    ? undefined
    : withBreadcrumbs(schemaMarkup, canonical, title, breadcrumbName);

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
      {title && <title>{title}</title>}
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* ── Open Graph ────────────────────────────────── */}
      {title && <meta property="og:title" content={title} />}
      <meta property="og:description" content={description} />
      <meta property="og:type"        content={ogType} />
      <meta property="og:image"       content={ogImage} />
      <meta property="og:site_name"   content={SITE_NAME} />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* ── Twitter Card ──────────────────────────────── */}
      <meta name="twitter:card"        content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      <meta name="twitter:description" content={description} />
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
