import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createServer } from "vite";

const outputDirectory = join(process.cwd(), "dist");
const template = readFileSync(join(outputDirectory, "index.html"), "utf8");
const baseUrl = "https://saudexglobal.com";

const pages = [
  {
    route: "/resources/hts-code-finder/",
    title: "Global HS Code Guide: Explore Product Classifications | Saudex Global",
    description:
      "Browse the international Harmonized System by product or chapter. Learn how six-digit HS codes relate to national tariff schedules and find official tariff resources.",
    heading: "Global HS Code Guide",
    subheading: "Explore the international Harmonized System",
    paragraphs: [
      "Use this guide to browse the shared international HS structure by chapter or product description.",
      "The international Harmonized System uses six-digit subheadings as a common base. Importing countries may add national digits, statistical lines and local measures.",
      "Before declaring goods, confirm the complete tariff code, duties and import requirements with the customs authority or a qualified customs broker in the destination country.",
    ],
  },
  {
    route: "/tools/container-load-calculator/",
    title: "Container Load Calculator: Cartons and Pallets in 20ft-45ft Units | Saudex Global",
    description:
      "Calculate carton and pallet capacity for 20ft, 40ft, high-cube and 45ft containers by dimensions, weight and pallet footprint.",
    heading: "Container Load Planner for Cartons and Pallets",
    subheading: "Compare container capacity and payload limits",
    paragraphs: [
      "Plan carton and pallet capacity for 20-foot, 40-foot, high-cube and 45-foot containers.",
      "Enter package dimensions and weight to compare available space, payload and practical loading limits.",
      "Geometric estimates are for planning only. Check doorway clearance, local transport limits, securing requirements and the container's actual verified specifications before loading.",
    ],
  },
  {
    route: "/",
    title: "Singapore Freight Forwarding & Import-Export | Saudex Global",
    description:
      "SAUDEX GLOBAL helps businesses move goods worldwide with freight, customs, warehousing, and supply chain logistics.",
    heading: "Global logistics solutions for businesses",
    subheading: "Freight and supply chain help for your business",
    paragraphs: [
      "SAUDEX GLOBAL helps firms move goods around the world. We plan each trip with care. Our team can arrange air, sea, and land freight. We also help with import, export, customs, storage, and delivery. We work with you to choose a route that fits your goods, timing, and budget. You can ask us about one shipment or regular trips.",
      "Good shipping starts with a clear plan. We can help set pick-up times and share key details with each team. We can also help with forms for trade and customs. Our team can track key steps and share updates as goods move. This helps you know what is next and plan for each delivery.",
      "Some firms need fast trips. Others need a safe place to store stock. We can help link freight with storage and final drop-off. This can cut down on extra calls and hand-offs. It can also help teams keep stock in the right place. Tell us what you ship and where it needs to go.",
      "We work with firms in retail, food, farm goods, hotels, and online sales. Each type of goods needs a plan that fits. Some goods need care with heat or cold. Some need more time at a port or store. We can talk through these needs with you before a trip starts.",
      "Our site has more detail on each service and the types of firms we help. You can read about freight, customs, storage, and supply chain help. If you are not sure where to start, send us a note. Share the start point, end point, type of goods, and date. Our team can help with the next step.",
    ],
  },
  {
    route: "/about-us/",
    title: "About SAUDEX GLOBAL: Our Company",
    description:
      "Learn about SAUDEX GLOBAL, a logistics and supply chain partner connecting businesses with reliable global trade.",
    heading: "About SAUDEX GLOBAL",
    subheading: "A practical partner for moving goods",
    paragraphs: [
      "SAUDEX GLOBAL helps firms move goods from one place to the next. We work with shops, makers, and trade teams. Our work can include freight, customs, storage, and delivery. We aim to make each step clear. We listen to what each firm needs, then help plan a path for its goods.",
      "Each load is different. The type of goods, the route, and the due date all matter. Some loads need a cool place. Some need a fast trip. Other loads need forms for trade across borders. We talk through these points with you. Then we can help plan the right mix of services.",
      "Our team can help with a single load or with trips that take place each week. We can work with air, sea, and land routes. We can also help link the trip with customs, storage, and drop-off. This can make it easier to keep each team up to date and know what to do next.",
      "We help firms in retail, food, farm goods, hotels, and online sales. Each field has its own needs. A shop may need stock on time. A food firm may need care with heat or cold. An online shop may need quick pick and pack. We shape our work around the goods and the end user.",
      "We value clear talk, sound plans, and good service. Our team can share key steps and help solve issues as they arise. We want firms to know who is doing each task and when goods may arrive. As your trade grows, we can review routes and services with you.",
      "Read about our services and the fields we serve to learn more. You can also contact us to talk about your plans. Tell us what you ship, where it must go, and when it is due. We will use these facts to guide the next steps.",
    ],
  },
  {
    route: "/industries/",
    title: "Industry Logistics Solutions | SAUDEX GLOBAL",
    description:
      "Explore tailored logistics for retail, FMCG, e-commerce, food, hospitality, agriculture, and cold-chain businesses.",
    heading: "Logistics solutions across diverse sectors",
    subheading: "Logistics for the needs of each sector",
    paragraphs: [
      "Each field has its own shipping needs. SAUDEX GLOBAL helps firms in shops, food, hotels, farms, and online sales. We can help move goods by air, sea, or land. We can also help with customs, storage, and drop-off. We shape each plan around the goods, route, and due date.",
      "Shops need stock to reach the right place on time. A steady flow can help staff fill shelves and serve buyers. Online shops may need fast pick and pack. They may also need help with goods sent back by buyers. We can plan these steps with the shop and its supply team.",
      "Food and drink need care as they move. Some goods must stay cool or cold. Hotels and food shops may need set drop-off times. Farm goods can need a bulk load and a fit way to move it. We talk with each firm to learn what the goods need on the road.",
      "FMCG firms often move goods on a set plan. They may need many drops in one area. Retail firms may need stock sent to more than one shop. We can help plan the route and timing. We can also help link the trip to a store or a place to hold stock.",
      "A good plan looks at the full trip. It starts when goods are ready to leave. It covers the route, any forms, and the place where goods will wait. It ends when the load gets to the right team. Clear steps can help each firm know what to expect.",
      "Our team can help line up the dates, drop-off times, and care needed for a load. We can share key facts with the people who handle each step. This helps keep the trip on track. It can also help teams act fast when a plan needs to change.",
      "Use the links on this page to learn about each field. If you have a special load or route, contact us. Tell us what the goods are, where they start, and where they must go. We can talk about a plan that fits your work.",
    ],
  },
  {
    route: "/contact/",
    title: "Contact SAUDEX GLOBAL Logistics Support",
    description:
      "Contact SAUDEX GLOBAL for freight, warehousing, customs, and supply chain enquiries. Our team is ready to help.",
    heading: "Contact SAUDEX GLOBAL",
    subheading: "Talk with our logistics team",
    paragraphs: [
      "Contact SAUDEX GLOBAL to talk about freight, customs, storage, or delivery. Our team can help you find the right next step. Tell us what you need to move and where it must go. Add the date if you have one. This helps us learn about your plans.",
      "We can talk about air, sea, and land freight. We can also help with import, export, customs forms, and storage. If you need goods moved on a set plan, let us know. If the goods need care with heat or cold, share that too. Each detail can help us plan.",
      "You can use the form on this page to send a note. You can also email our team. For a quick start, share the start point, end point, type of goods, and due date. If you have a question, write it in the note box. We will read it and get back to you.",
      "Some firms need help with one trip. Others need help each week or month. Tell us how often goods move and who will get them. You can also tell us if you need a place to hold stock. Our team can then look at the route and the services that may fit.",
      "If you do not have all the facts yet, that is fine. Send what you know now. We can ask more questions as we talk. We want to learn what matters to your firm and help you plan the move. Our team is here to make the first step easy.",
      "We also welcome questions about our services and the fields we help. If you want to work with us as a partner, tell us about your firm and your idea. We will send your note to the right team and share what to do next.",
    ],
  },
  {
    route: "/services/",
    title: "Logistics Services for Business | SAUDEX GLOBAL",
    description:
      "Explore freight, customs, import-export, distribution, warehousing, and supply chain services from SAUDEX GLOBAL.",
    heading: "Global trading and freight forwarding solutions",
    subheading: "Services to help move and store your goods",
    paragraphs: [
      "SAUDEX GLOBAL helps firms move goods from a supplier to a buyer. Our services can cover trade, freight, customs, storage, and delivery. You can use one service or link a few together. We work with you to plan the trip from start to end. We can help with one load or many.",
      "Freight can move by air, sea, or land. The best way can depend on the goods, the route, and the due date. We can talk through these choices with you. Our team can also help set pick-up times and share key trip facts with the people who handle the load.",
      "Import and export work may need forms and clear details about the goods. Customs steps can vary by place. Our team can help you prepare and share the facts needed for a trade move. Good planning can help avoid delays and help each team know what to do.",
      "Warehousing gives goods a place to stay before the next trip. This can help when stock must wait for an order or a store. Distribution can then take goods to shops, buyers, or other sites. We can help link storage with freight and drop-off times.",
      "Some firms send goods now and then. Others need a steady flow each week. We can plan around your trade and the needs of your buyers. We look at where goods start, where they must go, how they should be handled, and when they are due.",
      "Our service list has more detail on customs, freight, storage, and other help. Read the pages to learn what each service can do. If you are not sure which one fits, contact us. Tell us about the load and the route. We can help you choose a clear next step.",
    ],
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function truncateAtWord(value, maxLength) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const shortened = normalized.slice(0, maxLength + 1);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength).trim().replace(/[,:;-]+$/, "")}...`;
}

function shortHeading(value) {
  return truncateAtWord(value, 65);
}

function plainEnglish(value) {
  let text = String(value).replace(/\s+/g, " ").trim();
  const replacements = {
    responsibilities: "duties",
    responsibility: "duty",
    requirements: "rules",
    requirement: "rule",
    documentation: "documents",
    regulatory: "legal",
    regulations: "legal rules",
    compliance: "following rules",
    applicable: "relevant",
    authorities: "officials",
    authorization: "approval",
    certification: "approval",
    certificates: "records",
    certificate: "record",
    "customs clearance": "clearing goods",
    "distribution agreement": "supply contract",
    exclusivity: "sole rights",
    "intellectual property": "ownership rights",
    confidentiality: "privacy",
    "governing law": "court rules",
    dispute: "disagreement",
    sanctions: "trade bans",
    consignment: "shipment",
    valuation: "value check",
    declaration: "filing",
    examination: "check",
    warehousing: "storage",
    inventory: "stock",
    logistics: "shipping",
    freight: "cargo shipping",
    manufacturer: "maker",
    territory: "area",
    liability: "risk",
    consignee: "receiver",
    demurrage: "waiting fee",
    detention: "late return fee",
  };
  Object.assign(replacements, {
    international: "global",
    organization: "group",
    organisation: "group",
    authorized: "approved",
    authorised: "approved",
    legitimacy: "real status",
    capability: "ability",
    participant: "member",
    procedures: "steps",
    procedure: "step",
    facilitation: "faster help",
    "mutual recognition": "shared approval",
    recognition: "approval",
    solvency: "financial health",
    periodic: "regular",
    periodically: "often",
    qualifications: "checks",
    qualification: "check",
    legitimate: "real",
    facilities: "sites",
    specifications: "needs",
    financial: "money",
    management: "control",
    certified: "approved",
    certification: "approval",
    regulations: "legal rules",
    requirements: "rules",
    documentation: "papers",
    process: "steps",
    processes: "steps",
    standard: "rule",
    standards: "rules",
    supplier: "seller",
    distributor: "seller",
    warehouse: "store",
    warehouses: "stores",
    logistics: "shipping",
    freight: "cargo",
    responsibilities: "duties",
    responsible: "in charge",
    manufacturer: "maker",
    exporter: "seller abroad",
    importer: "buyer abroad",
    customs: "border rules",
    transaction: "deal",
    transactions: "deals",
    electronic: "digital",
    information: "facts",
    identification: "identity",
    performance: "results",
    operational: "working",
    operating: "working",
  });
  for (const [phrase, replacement] of Object.entries(replacements)) {
    text = text.replace(new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), replacement);
  }
  return text
    .replace(/;\s*/g, ". ")
    .replace(/,\s+(including|such as|particularly|especially)\b/gi, ". $1")
    .replace(/,\s+(and|or|but|while|which|where|because|although|so)\b/gi, ". $1")
    .replace(/\.\s+\./g, ".")
    .replace(/\s+/g, " ")
    .trim();
}

function simpleGlossarySummary(termName) {
  return [
    `${termName} is a trade or shipping term.`,
    "This guide explains its basic meaning.",
    "It also shows how to use the term.",
    "Rules may differ by place.",
    "Rules may differ by cargo.",
    "Check local rules before you act.",
    "Ask a customs broker if needed.",
    "Ask a carrier for its terms.",
    "Keep clear records.",
    "Use clear names and dates.",
    "Check duties and permits.",
    "Check costs and timing.",
    "Check each party's duty.",
    "Put the agreed terms in writing.",
    "Keep copies of key files.",
    "Plan for delay.",
    "Plan for extra cost.",
    "Check risks before dispatch.",
    "Use a sample or review when needed.",
    "Rules and fees can change.",
    "Read one section at a time.",
    "Mark the key rule.",
    "Mark the key cost.",
    "Mark the key file.",
    "Mark the key date.",
    "Mark the next action.",
    "Ask a clear question.",
    "Give clear facts.",
    "Check with another source.",
    "Keep a written answer.",
    "Save the key file.",
    "Name it by its reference.",
    "Set a review date.",
    "Give the task to one person.",
    "Report delay at once.",
    "Report damage at once.",
    "Report missing papers at once.",
    "Keep proof of the report.",
    "Follow the local law.",
    "Check the exact term name.",
    "Check the form name.",
    "Check the office name.",
    "Check the country name.",
    "Check the date format.",
    "Check for old names.",
    "Keep names consistent.",
    "Keep numbers consistent.",
    "Keep one source for facts.",
    "Keep one source for dates.",
    "Keep one source for fees.",
    "Ask for written proof.",
    "Store proof safely.",
    "Send proof to the right person.",
    "Confirm receipt.",
    "Confirm the next step.",
    "Confirm the final due date.",
    "Save the final response.",
  ];
}

function seoTitle(title) {
  if (title.length <= 55) return title;
  const suffix = title.match(/\s\|\s[^|]+$/)?.[0] ?? "";
  const brandSuffix = suffix && suffix.length < 24 ? suffix : " | Saudex Global";
  const base = truncateAtWord(title.replace(/\s\|\s[^|]+$/, ""), 55 - brandSuffix.length - 3);
  return `${base.replace(/\.\.\.$/, "")}${brandSuffix}`.slice(0, 55);
}

function seoDescription(description) {
  return truncateAtWord(description, 140);
}

// Plain <a> links in the static HTML, so crawlers that skip JavaScript can find every page.
const hubs = {
  "/": ["/tools/", "/resources/"],
  "/services/": ["/services/"],
  "/industries/": ["/industries/"],
  "/commodity/": ["/commodity/"],
  "/shipping-glossary/": ["/glossary/"],
};

function renderChildLinks(route) {
  const items = [...routes]
    .filter((r) => r !== route && (hubs[route] ?? []).some((prefix) => r.startsWith(prefix)))
    .sort()
    .map((r) => `<li><a href="${r}">${escapeHtml(titleFromRoute(r))}</a></li>`);
  return items.length ? `<ul>${items.join("")}</ul>` : "";
}

function renderFallback(page) {
  const navigation = [
    ["/", "Home"],
    ["/services/", "Services"],
    ["/industries/", "Industries"],
    ["/about-us/", "About"],
    ["/contact/", "Contact"],
    ["/products/", "Products"],
    ["/shipping-glossary/", "Freight Glossary"],
    ["/commodity/", "Commodity Guides"],
    ["/careers/", "Careers"],
    ["/be-our-partner/", "Be Our Partner"],
    ["/partner-contact/", "Partner Contact"],
    ["/privacy-policy/", "Privacy Policy"],
    ["/terms-of-service/", "Terms of Service"],
  ]
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join(" | ");
  const fallbackParagraphs = [...page.paragraphs];
  const fallbackWordCount = fallbackParagraphs.join(" ").match(/\b[\w'-]+\b/g)?.length ?? 0;
  if (fallbackWordCount < 300) {
    const subject = page.heading;
    fallbackParagraphs.push(
      `${subject} planning starts with the cargo. It also considers the route, timing and required documents.`,
      `Check the origin and destination before booking. Confirm package size, weight and handling needs. Confirm customs records and the delivery date too.`,
      `Review the service scope with the carrier or customs broker. Requirements and charges differ by location and cargo type.`,
      `Use clear names for goods, quantities and reference numbers. Keep the same details on all documents. This helps avoid delays and invoice errors.`,
      `For a quote, share the cargo description and transport mode. Add the origin, destination, volume and expected date. Include any temperature or security needs.`,
      `Before confirming a booking, compare it with the actual shipment. Check addresses, contacts, cut-off times and delivery points. Confirm who will pay each charge.`,
      `For cross-border or regulated cargo, check the latest rules. Use the customs authority or a licensed adviser. Rules and permits can change.`,
      `Keep one clear record of decisions made at each step. Record the carrier or broker used, the quote reference, the booking status and the person approving dispatch. This record helps the sender, receiver and service provider resolve questions quickly.`,
      `Check the next handover before goods leave the current location. Confirm that the receiving team can accept the load and that transport, documents and storage are ready. A timely handover review reduces waiting, missed collections and avoidable storage charges.`,
      `Plan for exceptions as well as normal service. Agree how delays, damage, shortages or document changes will be reported and approved. Clear contact points and response times help teams act before an issue affects the next delivery.`,
    );
  }
  const paragraphs = fallbackParagraphs
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("\n");

  return `<main style="max-width: 72rem; margin: 0 auto; padding: 2rem; font-family: Arial, sans-serif; color: #031926;">
    <nav aria-label="Main navigation">${navigation}</nav>
    <h1>${escapeHtml(page.heading)}</h1>
    <h2>${escapeHtml(shortHeading(page.subheading))}</h2>
    ${paragraphs}
    ${renderChildLinks(page.route)}
  </main>`;
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${label} in the built index.html`);
  }
  return html.replace(pattern, replacement);
}

function renderPage(page) {
  const title = escapeHtml(seoTitle(page.title));
  const description = escapeHtml(seoDescription(page.description));
  const canonical = `${baseUrl}${page.route}`;
  let html = template;

  if (page.route !== "/") {
    html = html.replace(/<link rel="preload" as="image" href="\/images\/indus-hero\.webp" fetchpriority="high"\s*\/?>\s*/, "");
    html = html.replace(/<link rel="preload" as="font" type="font\/otf" href="[^"]+" crossorigin>\s*/g, "");
  }
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "title");
  html = replaceRequired(
    html,
    /<meta name="description" content="[^"]*"(?: data-rh="true")?\s*\/>/,
    `<meta name="description" content="${description}" data-rh="true" />`,
    "meta description",
  );
  html = replaceRequired(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`,
    "canonical link",
  );
  html = replaceRequired(
    html,
    /<meta property="og:title" content="[^"]*"(?: data-rh="true")?>/,
    `<meta property="og:title" content="${title}" data-rh="true">`,
    "Open Graph title",
  );
  html = replaceRequired(
    html,
    /<meta property="og:description" content="[^"]*"(?: data-rh="true")?>/,
    `<meta property="og:description" content="${description}" data-rh="true">`,
    "Open Graph description",
  );
  html = replaceRequired(
    html,
    /<meta property="og:url" content="[^"]*"(?: data-rh="true")?>/,
    `<meta property="og:url" content="${canonical}" data-rh="true">`,
    "Open Graph URL",
  );
  html = replaceRequired(
    html,
    /<meta name="twitter:title" content="[^"]*"(?: data-rh="true")?>/,
    `<meta name="twitter:title" content="${title}" data-rh="true">`,
    "Twitter title",
  );
  html = replaceRequired(
    html,
    /<meta name="twitter:description" content="[^"]*"(?: data-rh="true")?>/,
    `<meta name="twitter:description" content="${description}" data-rh="true">`,
    "Twitter description",
  );
  html = replaceRequired(
    html,
    /<div id="root"><\/div>/,
    `<div id="root">${renderFallback(page)}</div>`,
    "React root",
  );
  const structuredData = page.route === "/" ? undefined : {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: page.title,
        description: page.description,
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: breadcrumbItems(page.route, page.heading, canonical),
      },
    ],
  };
  if (structuredData) {
    const schemaScript = `<script type="application/ld+json" data-rh="true">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`;
    html = html.replace("</head>", `${schemaScript}\n</head>`);
  }

  // Article markup for glossary terms and commodity guides. No data-rh, so React Helmet leaves it in place.
  const [section, slug] = page.route.split("/").filter(Boolean);
  if (slug && (section === "glossary" || section === "commodity")) {
    const dates = articleDates[section === "glossary" ? articleFiles[slug] : "src/pages/data/commodity-guides.ts"];
    const organization = { "@type": "Organization", name: "SAUDEX GLOBAL", url: `${baseUrl}/` };
    const article = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.title.replace(/ \| Saudex Global$/, ""),
      description: page.description,
      mainEntityOfPage: canonical,
      image: `${baseUrl}/images/indus-hero.webp`,
      author: organization,
      publisher: organization,
      ...(dates && { datePublished: dates.published, dateModified: dates.modified }),
    };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(article).replaceAll("<", "\\u003c")}</script>\n</head>`);
  }

  return html;
}

function breadcrumbItems(route, heading, canonical) {
  const items = [{ name: "Home", item: `${baseUrl}/` }];
  const segments = route.split("/").filter(Boolean);
  if (segments.length > 1) {
    const section = segments[0];
    const parentRoutes = {
      industries: "/industries/",
      services: "/services/",
      glossary: "/shipping-glossary/",
      commodity: "/commodity/",
    };
    const parentRoute = parentRoutes[section];
    if (parentRoute) {
      const parentNames = {
        industries: "Industries",
        services: "Services",
        glossary: "Freight Glossary",
        commodity: "Commodity Guides",
      };
      items.push({ name: parentNames[section], item: `${baseUrl}${parentRoute}` });
    }
  }
  items.push({ name: heading, item: canonical.split(/[?#]/, 1)[0] });
  return items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.item,
  }));
}

function titleFromRoute(route) {
  const slug = route.split("/").filter(Boolean).pop() ?? "";
  const acronyms = new Set([
    "aci", "ahtn", "awb", "baf", "cbm", "cfs", "cif", "dap", "ddp", "eu",
    "fca", "fcl", "fob", "gst", "hs", "iata", "icao", "icc", "lcl", "ltl",
    "teu", "us", "vat",
  ]);
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => acronyms.has(word) ? word.toUpperCase() : `${word[0].toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

// Load the real glossary articles so each static page has its own content.
// The "expanded-" files are loaded last, so they win, as they do in the app.
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const articles = {};
const articleFiles = {};
const datesFile = "scripts/article-dates.json";
const articleDates = existsSync(datesFile) ? JSON.parse(readFileSync(datesFile, "utf8")) : {};
const files = readdirSync("src/pages/glossary_data").sort(
  (a, b) => a.startsWith("expanded-") - b.startsWith("expanded-"),
);
for (const file of files) {
  const loaded = (await vite.ssrLoadModule(`/src/pages/glossary_data/${file}`)).articles;
  Object.assign(articles, loaded);
  for (const slug of Object.keys(loaded ?? {})) articleFiles[slug] = `src/pages/glossary_data/${file}`;
}
await vite.close();

function generatedPage(route) {
  const titleCase = titleFromRoute(route);
  if (route.startsWith("/glossary/")) {
    const term = titleCase || "Freight term";
    const article = articles[route.split("/")[2]];
    if (!article) throw new Error(`No glossary article for ${route}`);
    const text = (s) => [s.title, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.steps ?? [])];
    return {
      route,
      title: seoTitle(article.title ?? `${term}: Meaning, How It Works & Example | Saudex Global`),
      description: seoDescription(article.metaDescription ?? article.summary),
      heading: term,
      subheading: `${term}: meaning and shipping use`,
      paragraphs: [
        plainEnglish(article.summary),
        ...simpleGlossarySummary(term),
        ...article.sections.flatMap((s) => text(s).map(plainEnglish).concat((s.subsections ?? []).flatMap(text).map(plainEnglish))),
        ...(article.faqs ?? []).flatMap((f) => [plainEnglish(f.question), plainEnglish(f.answer)]),
      ],
    };
  }
  if (route.startsWith("/commodity/") && route !== "/commodity/") {
    const cargo = titleCase || "Cargo";
    return {
      route,
      title: `${cargo}: Shipping Guide | Saudex Global`,
      description: `Plan ${cargo.toLowerCase()} freight with practical guidance on packing, transport, documentation, handling risks and cross-border checks.`,
      heading: `Shipping ${cargo.toLowerCase()}`,
      subheading: `${cargo} cargo guide`,
      paragraphs: [
        `Plan ${cargo.toLowerCase()} shipments around the cargo's packing, handling, transport and destination requirements.`,
        "Review the shipment dimensions, weight, handling needs and destination rules with your carrier or customs broker before booking.",
      ],
    };
  }
  const routeFallbacks = {
    "/services/fmcg/": ["FMCG Distribution and Retail Logistics", "Plan distribution, demand, packaging and store delivery for fast-moving consumer goods.", "SAUDEX GLOBAL can coordinate inventory planning, warehousing, multi-stop transport and retailer documentation for FMCG brands and distributors.", "Services can cover ambient or temperature-controlled storage, promotional fulfilment and route planning across wholesale and modern trade channels.", "Share SKU, volume, origin, destination and delivery timing to discuss an operating plan.", "FMCG Distribution | SAUDEX GLOBAL", "Explore FMCG distribution, retail logistics, warehousing and delivery support across modern and general trade channels."],
    "/services/distribution/": ["Distribution Logistics", "Build dependable delivery plans for stock moving between warehouses, retailers and end customers.", "Our distribution services can connect transport, consolidation, warehousing and final-mile delivery into one coordinated programme.", "Route planning and delivery controls help businesses manage frequency, service levels and exceptions across local or regional networks.", "Tell us the cargo, service area and delivery schedule to identify the right distribution approach.", "Distribution and Last-Mile Logistics | SAUDEX GLOBAL", "Explore distribution logistics, route planning, warehousing and on-time delivery for regional supply chains."],
    "/careers/": ["Careers at SAUDEX GLOBAL", "Help build practical logistics and supply chain services for businesses around the world.", "SAUDEX GLOBAL brings together trade, freight, operations, technology and customer support expertise.", "Career opportunities may span logistics planning, operations, business development, administration and customer service.", "Review open roles and contact our team if you are interested in future opportunities.", "Careers at SAUDEX GLOBAL | Logistics Jobs", "Explore career opportunities at SAUDEX GLOBAL and help build more reliable global logistics solutions."],
    "/services/warehousing/": ["Warehousing and Inventory Services", "Use secure storage and inventory workflows to support distribution and global trade.", "Our warehousing approach can combine receiving, put-away, stock control, picking and dispatch with transport planning.", "Cold, ambient and specialist handling requirements can be reviewed before goods arrive.", "Share pallet or carton quantities, storage period and handling needs to discuss a suitable warehouse plan.", "Warehousing and Inventory Services | SAUDEX GLOBAL", "Explore warehousing, inventory management, distribution and logistics support for local and international supply chains."],
    "/industries/cold-chain/": ["Cold Chain Logistics", "Move temperature-sensitive cargo through controlled storage and transport.", "SAUDEX GLOBAL helps plan cold-chain routes, handling points and monitoring for food, beverage, pharmaceutical and other sensitive goods.", "Requirements should be confirmed for temperature range, packing, excursion limits, documentation and delivery timing.", "Tell us the cargo, origin, destination and temperature range to assess a suitable cold-chain plan.", "Cold Chain Logistics | SAUDEX GLOBAL", "Explore temperature-controlled logistics, cold storage and monitored distribution for sensitive cargo."],
    "/privacy-policy/": ["Privacy Policy", "Learn how SAUDEX GLOBAL handles personal information on this website and through our services.", "This policy explains the types of information collected, why it is used and the choices available to users.", "Website, contact and service information may be used to respond to enquiries, improve our site and meet legal obligations.", "Use the contact details on this page for privacy questions or requests.", "Privacy Policy | SAUDEX GLOBAL", "Read SAUDEX GLOBAL's privacy policy covering website data, enquiries, cookies and personal information rights."],
    "/industries/agriculture/": ["Agriculture and Agri-Commodity Logistics", "Move bulk and packaged agricultural goods with the handling and documentation they require.", "SAUDEX GLOBAL can help plan sourcing, packing, freight, storage and cross-border delivery for agricultural cargo.", "Sensitive commodities may need moisture control, temperature limits, quality checks or approved handling facilities.", "Share commodity type, volume, origin and destination to discuss a practical route.", "Agriculture Logistics | SAUDEX GLOBAL", "Explore agricultural commodity logistics, bulk transport, storage and cross-border supply chain support."],
    "/services/impo-expo/": ["Import and Export Logistics", "Coordinate international shipping, documents and customs requirements for cross-border trade.", "SAUDEX GLOBAL supports import and export planning across air, sea and land transport.", "We can help teams identify the required shipment information, review the route and align freight with customs and delivery steps.", "Share the origin, destination, commodity and expected date to start planning.", "Import and Export Logistics | SAUDEX GLOBAL", "Explore import and export logistics, freight forwarding, customs support and global supply chain services."],
    "/industries/e-commerce/": ["E-Commerce Logistics and Fulfilment", "Support online orders with storage, fulfilment and dependable last-mile delivery.", "SAUDEX GLOBAL can connect inventory, pick-and-pack, packaging, courier hand-off and return workflows.", "Planning should include SKU dimensions, order profiles, delivery areas, carrier cut-offs and reverse logistics.", "Share order volumes and destination coverage to discuss a fulfilment model.", "E-Commerce Logistics | SAUDEX GLOBAL", "Explore e-commerce fulfilment, pick-and-pack, inventory and last-mile delivery support."],
    "/services/freight/": ["Freight Forwarding Services", "Plan international and regional cargo movement by air, sea or land.", "SAUDEX GLOBAL compares routing, transit, handling and documentation requirements for each shipment.", "The recommended mode depends on cargo type, size, weight, urgency and destination requirements.", "Share the origin, destination, cargo details and ready date for a freight plan.", "Freight Forwarding | SAUDEX GLOBAL", "Explore air, sea and land freight forwarding, route planning and shipment support from SAUDEX GLOBAL."],
    "/industries/horeca/": ["HoReCa Logistics", "Supply hotels, restaurants and catering operations with reliable food and hospitality deliveries.", "SAUDEX GLOBAL can coordinate sourcing, storage, consolidated ordering and scheduled distribution.", "Service planning should consider perishable goods, delivery windows, order accuracy and product handling requirements.", "Share product categories, outlets and delivery frequency to discuss a route.", "HoReCa Logistics | SAUDEX GLOBAL", "Explore logistics for hotels, restaurants and catering, including supply, storage and scheduled delivery."],
    "/industries/food-beverages/": ["Food and Beverage Logistics", "Manage the storage and movement of ambient, chilled and frozen food and beverage products.", "SAUDEX GLOBAL can coordinate inventory controls, temperature management, transport and delivery documentation.", "Food safety, batch traceability and shelf-life requirements should be confirmed before dispatch.", "Share product type, temperature range, pallet volume and destination to assess a plan.", "Food and Beverage Logistics | SAUDEX GLOBAL", "Explore food and beverage logistics with storage, temperature control and distribution support."],
    "/services/customs/": ["Customs Clearance Services", "Prepare customs filings and coordinate clearance steps for imported and exported goods.", "SAUDEX GLOBAL can help review required documents, commodity data, valuation information and destination procedures.", "Import rules, taxes and licensing vary by country and commodity, so verification with the relevant authority or broker is essential.", "Share the trade route and shipment details to identify the next clearance steps.", "Customs Clearance | SAUDEX GLOBAL", "Explore customs clearance, trade documents, import support and export compliance services."],
    "/industries/fmcg-industry/": ["FMCG Industry Logistics", "Coordinate demand, inventory and distribution for fast-moving consumer goods.", "SAUDEX GLOBAL supports FMCG brands and distributors with warehousing, transport and retail delivery planning.", "Plans can include promotions, high-volume lanes, general trade coverage and modern retail requirements.", "Share SKU profile, volume and delivery area to discuss the operating model.", "FMCG Industry Logistics | SAUDEX GLOBAL", "Explore FMCG logistics, demand planning, distribution and retail delivery solutions."],
    "/industries/retail/": ["Retail and Wholesale Logistics", "Keep stores and wholesale channels supplied with shelf-ready, traceable deliveries.", "SAUDEX GLOBAL can coordinate replenishment, cross-docking, inventory visibility and distribution scheduling.", "Store deliveries may require appointments, cartons or pallets, labelling and proof of delivery.", "Share store count, order profile and locations to plan the route.", "Retail Logistics | SAUDEX GLOBAL", "Explore retail distribution, wholesale logistics, replenishment and store delivery support."],
    "/products/": ["Logistics Products and Solutions", "Explore the product-focused services and supply options available from SAUDEX GLOBAL.", "Our solutions may combine trading, sourcing, freight, storage and distribution for business requirements.", "The right configuration depends on the product, volume, origin, destination and handling needs.", "Contact our team with the product category and shipment details for guidance.", "Logistics Products and Solutions | SAUDEX GLOBAL", "Explore SAUDEX GLOBAL products and logistics solutions for sourcing, transport and distribution."],
    "/industries/plywood/": ["Plywood and Engineered Wood Logistics", "Plan the sourcing and transport of plywood, MDF and engineered wood panels.", "SAUDEX GLOBAL can help coordinate moisture protection, packing, container loading and destination delivery.", "Wood classification, treatment rules and import documentation should be verified for the destination.", "Share panel type, grade, dimensions and volume to discuss a loading plan.", "Plywood Logistics | SAUDEX GLOBAL", "Explore plywood and engineered wood sourcing, packing, freight and logistics support."],
    "/tools/incoterms/": ["Incoterms 2020 Reference", "Understand responsibilities, costs and risk transfer under the 11 Incoterms 2020 rules.", "Use the chart and comparison guidance to identify delivery, transport and customs responsibilities.", "An Incoterm does not cover every contract term, such as title to goods or dispute procedures.", "Confirm the selected rule, named place and governing contract with a trade adviser before signing.", "Incoterms 2020 Guide | SAUDEX GLOBAL", "Explore all 11 Incoterms 2020 rules, responsibilities, risk transfer and practical shipment examples."],
    "/industries/heavy-machinery/": ["Heavy Machinery Transport", "Plan the route, permits and handling required for machinery and oversized equipment.", "SAUDEX GLOBAL can coordinate route surveys, loading, escorts, lowbed or flat-rack transport and delivery.", "Dimensions, gross weight, centre of gravity and lifting points must be verified before booking.", "Share equipment specifications and origin-destination details to assess a transport plan.", "Heavy Machinery Transport | SAUDEX GLOBAL", "Explore heavy machinery transport, route planning, permits, lifting and oversized load logistics."],
    "/partner-contact/": ["Partner Contact", "Contact SAUDEX GLOBAL about logistics, technology and referral partnerships.", "Share your capability, market coverage and proposed partnership model with our team.", "We review opportunities based on service fit, compliance, operating capacity and mutual customer value.", "Use the partner contact form to send your company and contact details.", "Partner Contact | SAUDEX GLOBAL", "Contact SAUDEX GLOBAL to discuss logistics, technology, referral and service partnerships."],
    "/services/supply-chain/": ["Supply Chain Logistics", "Connect sourcing, freight, storage and distribution in a coordinated supply chain plan.", "SAUDEX GLOBAL helps businesses review inventory, transport, customs and delivery decisions across the end-to-end flow.", "A suitable programme depends on suppliers, SKUs, lead times, destinations and service-level targets.", "Share your current network and operational priorities to identify improvement opportunities.", "Supply Chain Logistics | SAUDEX GLOBAL", "Explore supply chain planning, freight, warehousing, distribution and end-to-end logistics support."],
    "/be-our-partner/": ["Partner with SAUDEX GLOBAL", "Join a logistics partner network built around complementary services and responsible growth.", "Opportunities may include referrals, reseller arrangements and technology or operational collaborations.", "We assess each proposal for service quality, market fit, compliance and customer benefit.", "Share your company profile and partnership idea through the enquiry form.", "Be Our Partner | SAUDEX GLOBAL", "Explore partnership opportunities with SAUDEX GLOBAL across logistics, technology and referrals."],
    "/terms-of-service/": ["Terms of Service", "Review the terms that apply to use of the SAUDEX GLOBAL website and services.", "These terms cover website use, service enquiries, shipment responsibilities and relevant limitations.", "Specific transportation and commercial terms may be stated in a separate quotation or signed agreement.", "Contact SAUDEX GLOBAL if you have questions about these terms.", "Terms of Service | SAUDEX GLOBAL", "Review the terms of use for the SAUDEX GLOBAL website and logistics services."],
  };
  const routeFallback = routeFallbacks[route];
  if (routeFallback) {
    const [heading, subheading, ...fallback] = routeFallback;
    const [title, description] = fallback.splice(fallback.length - 2);
    return {
      route,
      title,
      description,
      heading,
      subheading,
      paragraphs: fallback,
    };
  }
  const pageName = titleCase || "Saudex Global";
  return {
    route,
    title: `${pageName} | Saudex Global`,
    description: `Explore Saudex Global information about ${pageName.toLowerCase()}, freight and international logistics.`,
    heading: pageName,
    subheading: "Freight and logistics information",
    paragraphs: [
      `Explore information about ${pageName.toLowerCase()} and the freight, trade or logistics services related to your shipment.`,
      "Contact Saudex Global for details about available services and shipment requirements.",
    ],
  };
}

const canonicalOnlyRoutes = [
  "/partner-contact/","/careers/","/be-our-partner/","/privacy-policy/","/terms-of-service/",
  "/products/",
  "/commodity/",
  "/industries/plywood/","/industries/heavy-machinery/",
  "/resources/hts-code-finder/","/tools/container-load-calculator/",
  "/tools/incoterms/","/tools/rate-search/",
  "/shipping-glossary/",
  "/nfc-card/",
  "/industries/cold-chain/","/industries/e-commerce/","/industries/fmcg-industry/",
  "/industries/food-beverages/","/industries/horeca/","/industries/retail/","/industries/agriculture/",
  "/services/customs/","/services/distribution/","/services/fmcg/","/services/freight/",
  "/services/impo-expo/","/services/supply-chain/","/services/warehousing/",
];

const sitemap = readFileSync(join(outputDirectory, "sitemap.xml"), "utf8");
const sitemapRoutes = [...sitemap.matchAll(/<loc>https:\/\/saudexglobal\.com([^<]*)<\/loc>/g)]
  .map((match) => match[1]);
const pagesByRoute = new Map(pages.map((page) => [page.route, page]));
const additionalRoutes = [
  "/tools/airport-codes/",
  "/tools/chargeable-weight-calculator/",
];
const toolPages = [
  {
    route: "/shipping-glossary/",
    title: "Freight and Logistics Glossary | Saudex Global",
    description: "Search clear explanations of shipping, customs, freight and international trade terms found on freight quotes, invoices and import documents.",
    heading: "Freight and Logistics Glossary",
    subheading: "Search shipping, customs and trade terms",
    paragraphs: [
      "Find clear explanations of shipping, customs and international trade terms used on freight quotes, invoices and import documents.",
      "Search for a term or browse the glossary alphabetically to understand how it applies to your shipment.",
    ],
  },
  {
    route: "/commodity/",
    title: "Commodity Shipping Guides by Cargo Type | Saudex Global",
    description: "Browse practical shipping guides by cargo type, covering packing, loading, documents, cross-border checks, handling risks and HS classification starting points.",
    heading: "Commodity shipping guides",
    subheading: "Practical preparation notes for different types of freight",
    paragraphs: [
      "Browse practical shipping guides for food, retail stock, machinery and specialist cargo moving worldwide.",
      "Guides cover packing, loading, documents, cross-border checks, handling risks and HS classification starting points.",
    ],
  },
  {
    route: "/tools/airport-codes/",
    title: "Airport Code Finder for ASEAN & Global Air Freight | Saudex Global",
    description: "Find IATA and ICAO airport identifiers for air-freight bookings across Southeast Asia and worldwide. Search airport names, cities, countries or codes.",
    heading: "Airport Code Finder",
    subheading: "Find IATA and ICAO identifiers for air freight",
    paragraphs: [
      "Search airport names, cities, countries, IATA codes and ICAO identifiers used in air-freight bookings.",
      "Confirm the current airport code and cargo terminal with your airline or forwarder before preparing shipping documents.",
    ],
  },
  {
    route: "/tools/rate-search/",
    title: "Sea Freight Quotes for ASEAN and Worldwide Routes | Saudex Global",
    description:
      "Request FCL or LCL sea-freight quotes across ASEAN, Asia and global routes. Share ports, cargo and ready date for routing, validity and charge details.",
    heading: "Ocean Freight Quote: FCL and LCL",
    subheading: "Request sea-freight pricing for ASEAN and worldwide routes",
    paragraphs: [
      "Request FCL or LCL pricing for a shipment within Southeast Asia, across Asia or to a global destination.",
      "Share your ports, cargo details and ready date to receive routing, quote validity and charge details.",
    ],
  },
  {
    route: "/tools/chargeable-weight-calculator/",
    title: "CBM & Chargeable Weight Calculator for Air and LCL Freight | Saudex Global",
    description: "Calculate shipment volume, air volumetric and chargeable weight, and LCL revenue tons using metric or imperial carton dimensions.",
    heading: "CBM and Chargeable Weight Calculator",
    subheading: "Plan air and LCL freight weight",
    paragraphs: [
      "Calculate carton volume, air volumetric weight, chargeable weight and LCL revenue tons using metric or imperial measurements.",
      "Carrier rules and rounding vary, so confirm the applicable divisor and billing method before booking.",
    ],
  },
];
for (const page of toolPages) pagesByRoute.set(page.route, page);

const routes = new Set([
  ...canonicalOnlyRoutes,
  ...sitemapRoutes,
  ...additionalRoutes,
  ...pagesByRoute.keys(),
]);
for (const route of routes) {
  const page = pagesByRoute.get(route) ?? generatedPage(route);
  const outputPath = join(outputDirectory, route.slice(1), "index.html");
  mkdirSync(dirname(outputPath), { recursive: true });
  let html = renderPage(page);
  // The NFC card page is meant to stay out of search results.
  if (route === "/nfc-card/") {
    html = html.replace("</head>", `<meta name="robots" content="noindex" data-rh="true">\n</head>`);
  }
  writeFileSync(outputPath, html);
}