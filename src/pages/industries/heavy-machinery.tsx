import { IndustryPage } from "../industry-page";
import { heavyMachineryData } from "../data/heavy-machinery";
import { SEO } from "../../components/SEO"
import { heavyMachineryMeta } from "../data/seo-meta";

const heavyMachinerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://saudexglobal.com/industries/heavy-machinery#webpage",
      "url": "https://saudexglobal.com/industries/heavy-machinery/",
      "name": heavyMachineryMeta.title,
      "description": heavyMachineryMeta.description,
      "isPartOf": { "@id": "https://saudexglobal.com/#website" },
      "about": { "@id": "https://saudexglobal.com/industries/heavy-machinery#service" },
      "breadcrumb": { "@id": "https://saudexglobal.com/industries/heavy-machinery#breadcrumb" }
    },
    {
      "@type": "Service",
      "@id": "https://saudexglobal.com/industries/heavy-machinery#service",
      "name": "Heavy Machinery & Equipment Supply and Logistics",
      "serviceType": "Heavy Machinery & Equipment Supply and Logistics",
      "description": heavyMachineryMeta.description,
      "url": "https://saudexglobal.com/industries/heavy-machinery/",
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
      "knowsAbout": ["Heavy equipment transport", "Oversized load logistics", "Lowbed trailer delivery", "Crane and excavator transport", "Machinery sourcing"]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://saudexglobal.com/industries/heavy-machinery#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://saudexglobal.com/" },
        { "@type": "ListItem", "position": 2, "name": "Industries", "item": "https://saudexglobal.com/industries/" },
        { "@type": "ListItem", "position": 3, "name": "Heavy Machinery & Equipment", "item": "https://saudexglobal.com/industries/heavy-machinery/" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://saudexglobal.com/industries/heavy-machinery#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What types of heavy machinery can you transport?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We move excavators, bulldozers, wheel loaders, mobile and crawler cranes, forklifts, generators, compressors, and industrial plant. Trailer type and permit requirements are selected from the machine's weight, height, and width after a route and axle-load review."
          }
        },
        {
          "@type": "Question",
          "name": "Do you arrange permits and escorts for oversized loads?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We apply for the required transport permits, arrange escort vehicles where regulations call for them, and schedule moves within the permitted routes and times. You receive the permit copies and the move plan before dispatch."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help source machinery as well as deliver it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We can source new or used equipment from verified dealers and manufacturers, arrange an inspection, and handle documentation through to delivery. Condition reports are shared before purchase so you can decide with the full picture."
          }
        }
      ]
    }
  ]
};

export default function HeavyMachineryPage() {
  return (
    <>
      <SEO
        title={heavyMachineryMeta.title}
        description={heavyMachineryMeta.description}
        keywords={heavyMachineryMeta.keywords}
        canonical={heavyMachineryMeta.canonical}
        ogImage={heavyMachineryMeta.ogImage}
        schemaMarkup={heavyMachinerySchema}
      />
      <IndustryPage data={heavyMachineryData} />
    </>
  );
}