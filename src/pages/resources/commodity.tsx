import { useEffect, useMemo, useState } from "react";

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
  vanillaCream: "#f4e9cd",
  bone: "#e0ddcf",
  parchment: "#f1f0ea",
  ivory: "#F5FBEF",
  almondSilk: "#c9ada7",
  chocolateBrown: "#9D4810",
};

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* Each slug links to /commodity/<slug>/ . Rename slugs here to match  */
/* the guide pages you create.                                         */
/* ------------------------------------------------------------------ */
type Guide = { slug: string; title: string; desc: string };
type Group = { name: string; guides: Guide[] };

const GROUPS: Group[] = [
  {
    name: "Food and agriculture",
    guides: [
      { slug: "food-and-edible-goods", title: "Food and edible goods", desc: "Keeping dry food clean, sealed and free of odours from the first pallet to the last." },
      { slug: "refrigerated-and-perishable-goods", title: "Refrigerated and perishable goods", desc: "Fresh and frozen cargo: temperature settings, cold-chain checks and tight transit planning." },
      { slug: "processed-and-packaged-food", title: "Processed and packaged food", desc: "Shelf-stable products, labelling, shelf life and the import rules that apply." },
      { slug: "spices", title: "Spices", desc: "Moisture, strong smells and contamination risks for whole and ground spices." },
      { slug: "rice", title: "Rice", desc: "Bagged and bulk rice: moisture control, pest prevention and fumigation questions." },
      { slug: "wheat-and-grains", title: "Wheat and grains", desc: "Bulk and bagged grain: humidity, pests and the paperwork needed to clear it." },
      { slug: "cotton", title: "Cotton", desc: "Baled cotton: fire risk, moisture damage and how bales are pressed and loaded." },
      { slug: "agricultural-inputs", title: "Agricultural inputs", desc: "Seeds, fertiliser and farm supplies with seasonal deadlines and strict moisture limits." },
      { slug: "general-agricultural-produce", title: "General agricultural produce", desc: "Farm raw materials shipped in volume: pests, plant-health papers and ventilation." },
    ],
  },
  {
    name: "Consumer goods, retail and e-commerce",
    guides: [
      { slug: "beauty-and-personal-care", title: "Beauty and personal care", desc: "Creams, liquids and aerosols: leak prevention, temperature limits and labelling." },
      { slug: "e-commerce-goods", title: "E-commerce goods", desc: "Retail-ready stock bound for fulfilment centres: carton standards, labels and preparation." },
      { slug: "toys", title: "Toys", desc: "Fragile products and boxed packaging that must reach shelves undamaged, plus safety rules." },
    ],
  },
  {
    name: "Furniture, home and hospitality",
    guides: [
      { slug: "furniture-and-wood-products", title: "Furniture and wood products", desc: "Bulky pieces with finishes that scratch: wrapping, bracing and wood treatment rules." },
      { slug: "mattresses-foam-and-cushioned-goods", title: "Mattresses, foam and cushioned goods", desc: "Compressed, bulky foam goods: how tightly to press them and how to keep them dry." },
      { slug: "home-accessories-and-household-items", title: "Home accessories and household items", desc: "Mixed shapes and delicate finishes, from kitchenware to décor." },
    ],
  },
  {
    name: "Textiles and apparel",
    guides: [
      { slug: "textiles-and-apparel", title: "Textiles and apparel", desc: "Garments and fabric: space planning, humidity control and mould prevention." },
    ],
  },
  {
    name: "Healthcare and pharmaceuticals",
    guides: [
      { slug: "pharmaceuticals-and-healthcare", title: "Pharmaceuticals and healthcare products", desc: "Temperature control, sterility and chain of custody for regulated medical goods." },
      { slug: "medical-devices", title: "Medical devices", desc: "High-value equipment that suffers from shock and loss of calibration." },
    ],
  },
  {
    name: "Electronics and technology",
    guides: [
      { slug: "electronics-and-semiconductors", title: "Electronics and semiconductors", desc: "Delicate, high-value parts: static protection, shock control and secure handling." },
      { slug: "scientific-and-technical-equipment", title: "Scientific and technical equipment", desc: "Lab and precision instruments that lose accuracy through vibration and damp." },
    ],
  },
  {
    name: "Packaging and paper",
    guides: [
      { slug: "paper-packaging-and-materials", title: "Paper packaging and materials", desc: "Paper and board that absorbs moisture and crushes under weight." },
      { slug: "packaging-materials", title: "Packaging materials", desc: "Light but bulky film, cartons and containers: crush damage, wetting and volume." },
    ],
  },
  {
    name: "Machinery and industrial equipment",
    guides: [
      { slug: "heavy-machinery-and-industrial-equipment", title: "Heavy machinery and industrial equipment", desc: "Oversized, heavy cargo: lifting, lashing, special equipment and route permits." },
      { slug: "metals-and-fabricated-goods", title: "Metals and fabricated goods", desc: "Heavy metal products that rust and dent." },
      { slug: "automotive-parts-and-accessories", title: "Automotive parts and accessories", desc: "Precision parts that rust and need protective packing." },
      { slug: "tools-and-hardware", title: "Tools and hardware", desc: "Dense, sharp-edged items prone to rust and shifting in transit." },
      { slug: "solar-and-renewable-energy-equipment", title: "Solar and renewable energy equipment", desc: "Panels and components that are fragile, high-value and costly to damage." },
      { slug: "steel", title: "Steel", desc: "Coils, sheets, bars and sections: weight limits, securing and rust control." },
    ],
  },
  {
    name: "Chemicals and industrial materials",
    guides: [
      { slug: "chemicals-and-hazardous-goods", title: "Chemicals and hazardous goods", desc: "Dangerous goods classes, declarations, packing and carrier acceptance." },
      { slug: "rubber-and-plastic-goods", title: "Rubber and plastic goods", desc: "Materials that deform in heat and need ventilation and careful stacking." },
      { slug: "industrial-and-chemical-supplies-non-dg", title: "Industrial and chemical supplies (non-DG)", desc: "Non-hazardous industrial supplies that can still leak and face regulation." },
    ],
  },
  {
    name: "Building and construction materials",
    guides: [
      { slug: "stone-and-mineral-products", title: "Stone and mineral products", desc: "Heavy, chip-prone stone: blocking, bracing and weight planning." },
      { slug: "granite-and-quartz-slabs", title: "Granite and quartz slabs", desc: "Slabs shipped on A-frames: loading limits, packing and breakage control." },
      { slug: "ceramics-and-tiles", title: "Ceramics and tiles", desc: "Heavy and brittle: pallet quality, edge protection and weight caps." },
      { slug: "glassware-and-fragile-goods", title: "Glassware and fragile goods", desc: "Glass that fails under shock and vibration: void fill and handling marks." },
      { slug: "non-metal-construction-materials", title: "Non-metal construction materials", desc: "Heavy, dusty materials that moisture can ruin." },
    ],
  },
];

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const TOTAL = GROUPS.reduce((n, g) => n + g.guides.length, 0);

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cm-root{background:${C.parchment};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.cm-root *{box-sizing:border-box}
.cm-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cm-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.cm-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;letter-spacing:-.015em;color:${C.ivory}}
.cm-lede{font-size:18px;max-width:720px;margin:0 0 24px;color:${C.lightMutedTeal}}
.cm-btn{appearance:none;font:inherit;font-size:15px;font-weight:700;border-radius:9px;padding:12px 22px;cursor:pointer;border:1px solid ${C.chocolateBrown};background:${C.chocolateBrown};color:${C.ivory};text-decoration:none;display:inline-block;transition:background .15s,border-color .15s}
.cm-btn:hover{background:#7f3a0c;border-color:#7f3a0c}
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

  useEffect(() => {
    document.title = "Commodity Shipping Guides by Cargo Type | Saudex Global";
  }, []);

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

  return (
    <main className="cm-root" id="main-content">
      <style>{css}</style>

      <section className="cm-hero">
        <div className="cm-wrap">
          <h1 className="cm-h1">Commodity shipping guides</h1>
          <p className="cm-lede">
            How to pack, document and clear your cargo, with a guide for each cargo type. Guides for food, farm goods, retail, hospitality
            and online selling come first.
          </p>
          <a className="cm-btn" href="/contact/">Get a quote</a>
        </div>
      </section>

      <div className="cm-wrap">
        <section className="cm-find" aria-labelledby="cm-find-h">
          <h2 id="cm-find-h">Find the guide for your cargo</h2>
          <p className="intro">
            Choose your cargo below or search by name. Each guide explains how to pack and load the goods, which documents to prepare, the
            rules that apply, what commonly goes wrong and where to start with HS codes.
          </p>
          <label className="cm-field">
            <span className="cm-lab">Search by cargo type</span>
            <input className="cm-in" name="commodity-search" id="commodity-search" type="search" autoComplete="off"
              placeholder="For example: rice, furniture, tiles" value={q} onChange={(e) => setQ(e.target.value.slice(0, 60))} />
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
              No guide matches &ldquo;{q.trim()}&rdquo;. Try a broader word, or <a href="/contact/">tell us what you ship</a> and we will point you in the right direction.
            </div>
          )}
        </section>

        <section className="cm-end" aria-label="Request a quote">
          <div>
            <h2>Shipping a cargo that isn&rsquo;t listed, or ready to move yours?</h2>
            <p>Tell us the cargo, the origin, the destination and the container size or weight, and we will come back with a rate and routing.</p>
          </div>
          <a className="cm-btn ghost" href="/contact/">Get a quote</a>
        </section>
      </div>
    </main>
  );
}
