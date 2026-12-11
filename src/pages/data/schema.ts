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

export function breadcrumbs(items: Array<[string, string | null]>): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      ...(item ? { item } : {}),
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
