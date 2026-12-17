import { IndustryPage } from "../industry-page";
import { plywoodData } from "../data/plywood";
import { SEO } from "../../components/SEO"
import { plywoodMeta } from "../data/seo-meta";

const plywoodSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://saudexglobal.com/industries/plywood#webpage",
      "url": "https://saudexglobal.com/industries/plywood/",
      "name": plywoodMeta.title,
      "description": plywoodMeta.description,
      "isPartOf": { "@id": "https://saudexglobal.com/#website" },
      "about": { "@id": "https://saudexglobal.com/industries/plywood#service" },
      "breadcrumb": { "@id": "https://saudexglobal.com/industries/plywood#breadcrumb" }
    },
    {
      "@type": "Service",
      "@id": "https://saudexglobal.com/industries/plywood#service",
      "name": "Plywood & Engineered Wood Supply and Logistics",
      "serviceType": "Plywood & Engineered Wood Supply and Logistics",
      "description": plywoodMeta.description,
      "url": "https://saudexglobal.com/industries/plywood/",
      "provider": {
        "@type": "Organization",
        "@id": "https://saudexglobal.com/#organization",
        "name": "SAUDEX GLOBAL",
        "url": "https://saudexglobal.com/"
      },
      "areaServed": [
        { "@type": "Country", "name": "Saudi Arabia" },
        { "@type": "Place", "name": "Middle East" }
      ],
      "knowsAbout": ["Plywood supply", "Marine plywood", "Shuttering plywood", "Engineered wood panel transport", "FSC certified timber"]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://saudexglobal.com/industries/plywood#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://saudexglobal.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://saudexglobal.com/industries/" },
        { "@type": "ListItem", "position": 3, "name": "Plywood & Engineered Wood", "item": "https://saudexglobal.com/industries/plywood/" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://saudexglobal.com/industries/plywood#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which types of plywood and panels can you supply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We supply commercial plywood, marine plywood, film-faced shuttering plywood, blockboard, MDF, and decorative veneered panels. Standard sheet sizes and thicknesses are held in stock, and custom sizes can be arranged for larger orders."
          }
        },
        {
          "@type": "Question",
          "name": "How do you protect plywood from moisture during transport?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Panels are wrapped in waterproof sheeting, strapped with edge protection, and moved in covered trailers or sealed containers. Loads are checked for dryness at dispatch and condition at delivery, and any exceptions are recorded on the delivery note."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer staged deliveries for construction projects?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We can split large orders into scheduled drops to match your site programme, and we can hold reserved stock for call-off. Volumes and delivery dates can be adjusted with reasonable notice."
          }
        }
      ]
    }
  ]
};

export default function PlywoodPage() {
  return (
    <>
      <SEO
        title={plywoodMeta.title}
        description={plywoodMeta.description}
        keywords={plywoodMeta.keywords}
        canonical={plywoodMeta.canonical}
        ogImage={plywoodMeta.ogImage}
        schemaMarkup={plywoodSchema}
      />
      <IndustryPage data={plywoodData} />
    </>
  );
}