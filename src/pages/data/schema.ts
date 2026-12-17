import { SITE } from "./site";

export type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>;

export function organization() {
  return {
    "@type": "Organization",
    name: "Saudex Global",
    url: "https://saudexglobal.com/",
  };
}

export function webPage(url: string, name: string, description: string) {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
  };
}

export function breadcrumbs(items: Array<[string, string]>): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item,
    })),
  };
}

export function faqPage(faqs: Array<{ q: string; a: string }>): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function graph(...nodes: Array<Record<string, unknown>>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

function hasBreadcrumbList(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasBreadcrumbList);
  if (!value || typeof value !== "object") return false;

  const node = value as Record<string, unknown>;
  const type = node["@type"];
  if (type === "BreadcrumbList" || (Array.isArray(type) && type.includes("BreadcrumbList"))) {
    return true;
  }

  return hasBreadcrumbList(node["@graph"]);
}

function collectSchemaNodes(value: JsonLd): Array<Record<string, unknown>> {
  if (Array.isArray(value)) return value.flatMap(collectSchemaNodes);

  const graphNodes = value["@graph"];
  if (Array.isArray(graphNodes)) {
    return graphNodes.flatMap((node) =>
      node && typeof node === "object"
        ? collectSchemaNodes(node as Record<string, unknown>)
        : [],
    );
  }

  const { "@context": _context, ...node } = value;
  return [node];
}

function readablePathSegment(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]+/g, " ")
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export function withBreadcrumbs(
  jsonLd: JsonLd | undefined,
  url: string | undefined,
  title: string | undefined,
  breadcrumbName?: string,
): JsonLd | undefined {
  if (!url) return jsonLd;

  const canonical = new URL(url, `${SITE}/`);
  if (canonical.origin !== SITE || canonical.pathname === "/") return jsonLd;
  if (jsonLd && hasBreadcrumbList(jsonLd)) return jsonLd;

  const segments = canonical.pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1] ?? "";
  const pageName =
    breadcrumbName?.trim() ||
    title?.replace(/\s*\|\s*Saudex Global\s*$/i, "").trim() ||
    readablePathSegment(lastSegment);
  const items: Array<[string, string]> = [["Home", `${SITE}/`]];

  if (segments.length > 1) {
    const section = segments[0];
    if (section === "industries") items.push(["Industries", `${SITE}/industries/`]);
    if (section === "services") items.push(["Services", `${SITE}/services/`]);
    if (section === "glossary") items.push(["Freight Glossary", `${SITE}/shipping-glossary/`]);
    if (section === "commodity") items.push(["Commodity Guides", `${SITE}/commodity/`]);
  }

  items.push([pageName, `${canonical.origin}${canonical.pathname}`]);
  const breadcrumb = breadcrumbs(items);
  const nodes = jsonLd ? collectSchemaNodes(jsonLd) : [];
  return graph(...nodes, breadcrumb);
}
