import { useMemo, useState } from "react";
import { SEO } from "../../components/SEO";
import { SITE } from "../data/site";

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */
const C = {
  almostBlack: "#02090f",
  inkBlack: "#031926",
  spaceIndigo: "#22223b",
  darkTeal: "#254D58",
  teal: "#468189",
  mutedTeal: "#77aca2",
  lightMutedTeal: "#bbd6d1",
  vanillaCream: "#d9edf0",
  bone: "#d6e8ea",
  parchment: "#edf5f6",
  ivory: "#FFFFFF",
  almondSilk: "#d6e8ea",
  chocolateBrown: "#254d58",
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */
type Guide = { slug: string; title: string; desc: string };
type Group = { name: string; guides: Guide[] };

const GROUPS: Group[] = [
  {
    name: "Food and agriculture",
    guides: [
      { slug: "food-and-edible-goods", title: "Food and edible goods", desc: "Protect dry food from moisture, odours and contamination from packing through delivery." },
      { slug: "refrigerated-and-perishable-goods", title: "Refrigerated and perishable goods", desc: "Plan chilled and frozen cargo around temperature records, cold-chain handovers and transit time." },
      { slug: "processed-and-packaged-food", title: "Processed and packaged food", desc: "Prepare retail food for export with suitable packaging, shelf-life checks and destination-market documents." },
      { slug: "spices", title: "Spices", desc: "Keep whole and ground spices dry, sealed and separate from neighbouring cargo." },
      { slug: "rice", title: "Rice", desc: "Move bagged or bulk rice with attention to moisture, pests, stowage and local phytosanitary rules." },
      { slug: "wheat-and-grains", title: "Wheat and grains", desc: "Protect bulk and bagged grains against moisture and pests, and check destination import paperwork." },
      { slug: "cotton", title: "Cotton", desc: "Secure compressed cotton bales and manage moisture, ventilation and fire precautions." },
      { slug: "agricultural-inputs", title: "Agricultural inputs", desc: "Coordinate seed, fertiliser and farm-supply shipments with product controls and seasonal schedules." },
      { slug: "general-agricultural-produce", title: "General agricultural produce", desc: "Plan ventilation, pest prevention and plant-health documents for farm products moving across borders." },
    ],
  },
  {
    name: "Consumer goods, retail and e-commerce",
    guides: [
      { slug: "beauty-and-personal-care", title: "Beauty and personal care", desc: "Pack creams, liquids and aerosols to reduce leaks, manage heat exposure and meet destination labelling rules." },
      { slug: "e-commerce-goods", title: "E-commerce goods", desc: "Prepare export stock for regional fulfilment hubs with clear carton marks and retail-ready packaging." },
      { slug: "toys", title: "Toys", desc: "Protect boxed and breakable toys in transit and check applicable product-safety requirements." },
    ],
  },
  {
    name: "Furniture, home and hospitality",
    guides: [
      { slug: "furniture-and-wood-products", title: "Furniture and wood products", desc: "Brace bulky furniture, protect vulnerable finishes and check wood-treatment requirements." },
      { slug: "mattresses-foam-and-cushioned-goods", title: "Mattresses, foam and cushioned goods", desc: "Balance compression, moisture protection and container space for bulky foam products." },
      { slug: "home-accessories-and-household-items", title: "Home accessories and household items", desc: "Separate fragile kitchenware and décor from heavier goods and prevent surface damage." },
    ],
  },
  {
    name: "Textiles and apparel",
    guides: [
      { slug: "textiles-and-apparel", title: "Textiles and apparel", desc: "Keep garments and fabrics dry, ventilated and protected from compression during long-haul transport." },
    ],
  },
  {
    name: "Healthcare and pharmaceuticals",
    guides: [
      { slug: "pharmaceuticals-and-healthcare", title: "Pharmaceuticals and healthcare products", desc: "Coordinate temperature monitoring, handling records and country-specific controls for medical shipments." },
      { slug: "medical-devices", title: "Medical devices", desc: "Protect precision equipment from impact, vibration and handling that could affect calibration." },
    ],
  },
  {
    name: "Electronics and technology",
    guides: [
      { slug: "electronics-and-semiconductors", title: "Electronics and semiconductors", desc: "Shield sensitive components from static, shock, humidity and unauthorised handling." },
      { slug: "scientific-and-technical-equipment", title: "Scientific and technical equipment", desc: "Reduce vibration and moisture exposure for laboratory and precision instruments." },
    ],
  },
  {
    name: "Packaging and paper",
    guides: [
      { slug: "paper-packaging-and-materials", title: "Paper packaging and materials", desc: "Prevent paper and board from absorbing moisture or collapsing under stacked cargo." },
      { slug: "packaging-materials", title: "Packaging materials", desc: "Plan space and protect lightweight film, cartons and packaging from wetting or crushing." },
    ],
  },
  {
    name: "Machinery and industrial equipment",
    guides: [
      { slug: "heavy-machinery-and-industrial-equipment", title: "Heavy machinery and industrial equipment", desc: "Arrange lifting plans, cargo securing, suitable equipment and route checks for oversized loads." },
      { slug: "metals-and-fabricated-goods", title: "Metals and fabricated goods", desc: "Limit corrosion, dents and movement when shipping fabricated metal products." },
      { slug: "automotive-parts-and-accessories", title: "Automotive parts and accessories", desc: "Protect precision components from corrosion and movement with fit-for-purpose packing." },
      { slug: "tools-and-hardware", title: "Tools and hardware", desc: "Secure dense or sharp-edged goods to prevent rust, shifting and package damage." },
      { slug: "solar-and-renewable-energy-equipment", title: "Solar and renewable energy equipment", desc: "Handle panels and energy components carefully to reduce breakage and costly transit damage." },
      { slug: "steel", title: "Steel", desc: "Plan weights, blocking and moisture protection for coils, sheets, bars and structural sections." },
    ],
  },
  {
    name: "Chemicals and industrial materials",
    guides: [
      { slug: "chemicals-and-hazardous-goods", title: "Chemicals and hazardous goods", desc: "Check classification, packaging, declarations and carrier approval before tendering regulated cargo." },
      { slug: "rubber-and-plastic-goods", title: "Rubber and plastic goods", desc: "Manage heat exposure, ventilation and stacking for products that may soften or deform." },
      { slug: "industrial-and-chemical-supplies-non-dg", title: "Industrial and chemical supplies (non-DG)", desc: "Review packaging, leakage prevention and destination controls even when goods are not classified as dangerous." },
    ],
  },
  {
    name: "Building and construction materials",
    guides: [
      { slug: "stone-and-mineral-products", title: "Stone and mineral products", desc: "Stabilise heavy stone cargo with suitable blocking, bracing and weight distribution." },
      { slug: "granite-and-quartz-slabs", title: "Granite and quartz slabs", desc: "Secure slab A-frames, observe equipment limits and reduce movement that causes cracks." },
      { slug: "ceramics-and-tiles", title: "Ceramics and tiles", desc: "Use sound pallets and edge protection to reduce breakage in dense, fragile loads." },
      { slug: "glassware-and-fragile-goods", title: "Glassware and fragile goods", desc: "Limit shock and vibration with effective separation, cushioning and handling instructions." },
      { slug: "non-metal-construction-materials", title: "Non-metal construction materials", desc: "Keep heavy or dusty building materials dry, contained and stable during transport." },
    ],
  },
];

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const TOTAL = GROUPS.reduce((n, g) => n + g.guides.length, 0);

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cm-root{background:${C.ivory};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.cm-root *{box-sizing:border-box}
.cm-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cm-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.cm-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;letter-spacing:-.015em;color:${C.ivory}}
.cm-lede{font-size:18px;max-width:720px;margin:0 0 24px;color:${C.lightMutedTeal}}
.cm-btn{appearance:none;font:inherit;font-size:15px;font-weight:700;border-radius:9px;padding:12px 22px;cursor:pointer;border:1px solid ${C.ivory};background:transparent;color:${C.ivory};text-decoration:none;display:inline-block;transition:background .15s,border-color .15s}
.cm-btn:hover{background:#254d58;border-color:#254d58}
.cm-btn.ghost{background:transparent;color:${C.darkTeal};border-color:${C.darkTeal}}
.cm-btn.ghost:hover{background:${C.darkTeal};color:${C.ivory};border-color:${C.darkTeal}}
.cm-root a:focus-visible,.cm-btn:focus-visible,.cm-in:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.cm-find{padding:48px 0 0}
.cm-find h2,.cm-end h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);line-height:1.2;font-weight:400;margin:0 0 10px;color:${C.inkBlack};letter-spacing:-.01em}
.cm-find p.intro{max-width:760px;margin:0 0 22px;font-size:16px}
.cm-field{display:flex;flex-direction:column;gap:6px;max-width:520px}
.cm-lab{font-size:13px;font-weight:600;color:${C.darkTeal}}
.cm-in{width:100%;height:48px;border:1px solid ${C.mutedTeal};border-radius:8px;background:#fff;padding:0 14px;font:inherit;font-size:16px;color:${C.inkBlack}}
.cm-in:hover{border-color:${C.teal}}
.cm-count{margin:12px 0 0;font-size:14px;font-weight:600;color:${C.teal};min-height:22px}
.cm-group{margin-top:40px}
.cm-group h3{font-size:20px;margin:0 0 14px;padding-bottom:10px;border-bottom:2px solid ${C.teal};color:${C.darkTeal}}
.cm-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}
.cm-list a{display:block;height:100%;text-decoration:none;color:${C.spaceIndigo};background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:16px 18px;transition:border-color .15s,background .15s}
.cm-list a:hover{border-color:${C.teal};background:#fff}
.cm-list b{display:block;color:${C.inkBlack};font-size:17px;line-height:1.3;margin-bottom:4px}
.cm-list span{font-size:14.5px;line-height:1.5;display:block}
.cm-empty{margin-top:32px;padding:22px;border:1px dashed ${C.almondSilk};border-radius:10px;background:${C.vanillaCream}}
.cm-empty a{color:${C.chocolateBrown};font-weight:700}
.cm-end{margin:64px 0 72px;padding:28px 0 0;border-top:1px solid ${C.almondSilk};display:flex;flex-wrap:wrap;gap:16px 32px;align-items:center;justify-content:space-between}
.cm-end p{margin:0;max-width:620px;font-size:16px}
@media (max-width:860px){.cm-hero{padding-top:120px}}
@media (prefers-reduced-motion:reduce){.cm-root *{transition:none!important}}
`;

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function CommodityGuidesPage() {
  const [q, setQ] = useState("");

  const groups = useMemo(() => {
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      guides: g.guides.filter((x) => {
        const text = norm(`${x.title} ${x.desc} ${g.name}`);
        return tokens.every((t) => text.includes(t));
      }),
    })).filter((g) => g.guides.length > 0);
  }, [q]);

  const shown = groups.reduce((n, g) => n + g.guides.length, 0);
  const title = "Commodity Shipping Guides by Cargo Type | Saudex Global";
  const description =
    "Browse practical shipping guides by cargo type, covering packing, loading, documents, cross-border checks, handling risks and HS classification starting points.";
  const canonical = `${SITE}/commodity/`;
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
      },
      {
        "@type": "ItemList",
        itemListElement: GROUPS.flatMap((group) => group.guides).map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: `${SITE}/commodity/${guide.slug}/`,
          })),
      },
    ],
  };

  return (
    <>
    <SEO
      title={title}
      description={description}
      canonical={canonical}
      breadcrumbName="Commodity Shipping Guides"
      schemaMarkup={schemaMarkup}
    />
    <main className="cm-root" id="main-content">
      <style>{css}</style>

      <section className="cm-hero">
        <div className="cm-wrap">
          <h1 className="cm-h1">Commodity shipping guides</h1>
          <p className="cm-lede">
            Practical preparation notes for different types of freight—from ASEAN food and farm exports to retail stock, machinery and specialist cargo moving worldwide.
          </p>
          <a className="cm-btn" href="/contact/">Get a quote</a>
        </div>
      </section>

      <div className="cm-wrap">
        <section className="cm-find" aria-labelledby="cm-find-h">
          <h2 id="cm-find-h">Find the guide for your cargo</h2>
          <p className="intro">
            Browse by cargo or search by name. Guides cover packing, loading, commonly requested documents, cross-border checks, typical handling risks and HS classification starting points.
          </p>
          <label className="cm-field">
            <span className="cm-lab">Find a guide by cargo name</span>
            <input className="cm-in" name="commodity-search" id="commodity-search" type="search" autoComplete="off"
              placeholder="Try rice, electronics or stone slabs" value={q} onChange={(e) => setQ(e.target.value.slice(0, 60))} />
          </label>
          <p className="cm-count" aria-live="polite">
            {q.trim() ? `${shown} of ${TOTAL} guides` : `${TOTAL} guides`}
          </p>

          {groups.map((g) => (
            <div className="cm-group" key={g.name}>
              <h3>{g.name}</h3>
              <ul className="cm-list">
                {g.guides.map((x) => (
                  <li key={x.slug}>
                    <a href={`/commodity/${x.slug}/`}>
                      <b>{x.title}</b>
                      <span>{x.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {shown === 0 && (
            <div className="cm-empty">
              Nothing matches &ldquo;{q.trim()}&rdquo;. Search with a broader cargo term, or <a href="/contact/">tell us what you are shipping</a> and we can suggest a starting point.
            </div>
          )}
        </section>

      </div>
    </main>
    </>
  );
}
