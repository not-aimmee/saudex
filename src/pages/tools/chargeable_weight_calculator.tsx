import { useEffect, useMemo, useRef, useState } from "react";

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
/* Types, constants, helpers                                           */
/* ------------------------------------------------------------------ */
type LenUnit = "cm" | "in";
type WtUnit = "kg" | "lb";
type Divisor = 6000 | 5000;
type Row = { id: number; l: string; w: string; h: string; pcs: string; wt: string };

const CM_PER_IN = 2.54;
const KG_PER_LB = 0.45359237;
const CM3_PER_IN3 = 16.387064;
const MAX_ROWS = 20;

const fmt = (n: number, d = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const parse = (s: string) => {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : NaN;
};
const clean = (s: string) => s.replace(/[^0-9.]/g, "").slice(0, 10);
const trim2 = (n: number) => String(Math.round(n * 100) / 100);
const ceilHalf = (n: number) => Math.ceil(n * 2 - 1e-6) / 2;

const DEFAULT_ROWS: Row[] = [{ id: 1, l: "120", w: "80", h: "100", pcs: "4", wt: "85" }];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const FAQS: { q: string; a: string }[] = [
  {
    q: "How do I work out chargeable weight for an air shipment?",
    a: "Compare two totals and bill the larger one: the actual gross weight on the scale, and the volumetric weight. For volumetric weight, multiply length × width × height of each carton in centimetres, divide by 6,000 to get kilograms, then multiply by the number of identical cartons. Airlines normally round the result up to the next half kilogram. Express carriers divide by 5,000 instead, so the same carton produces a bigger number.",
  },
  {
    q: "How is dimensional weight calculated in inches and pounds?",
    a: "Multiply length × width × height in inches and divide by the DIM factor. Air freight uses 166 cubic inches per pound, which is the 1:6000 rule expressed in imperial units. Parcel and express services such as UPS and FedEx use 139 on their standard rates, the imperial equivalent of 1:5000. The carrier bills whichever is higher, dimensional or actual weight, rounded up to the next whole pound. A 36 × 30 × 20 in carton has 21,600 in³, so its DIM weight is about 131 lb at a factor of 166.",
  },
  {
    q: "How many kilograms does 1 CBM count as in air freight?",
    a: "At the usual 1:6000 divisor, one cubic metre is counted as 166.67 kg (1,000,000 ÷ 6,000), which most quotes round to 167 kg. At the 1:5000 express divisor it is 200 kg. Cargo that weighs less than that per cubic metre is billed on its volume; anything denser is billed on its real weight.",
  },
  {
    q: "What does CBM mean and how do I calculate it?",
    a: "CBM stands for cubic metre, the amount of space a shipment occupies. Multiply length × width × height in metres, or multiply the centimetre figures and divide by 1,000,000, then multiply by the number of pieces. Ocean LCL rates are quoted per CBM, and consolidators use the total to plan how a container gets filled.",
  },
  {
    q: "What is a revenue ton in LCL shipping?",
    a: "A revenue ton is whichever is larger: one cubic metre of volume or one metric ton (1,000 kg) of weight. This is the W/M, or weight-or-measurement, rule. Four CBM weighing 2,500 kg bills as 4 revenue tons, while four CBM weighing 6,000 kg bills as 6. Most consolidators also apply a minimum charge of one revenue ton.",
  },
  {
    q: "Why is 1:6000 the standard air cargo divisor?",
    a: "It is the convention used across general air cargo: 6,000 cubic centimetres of space is treated as 1 kg. It reflects the fact that an aircraft hold fills up with volume long before it reaches its weight limit. Some airlines and most express operators use 5,000, so always confirm which divisor your quote is built on.",
  },
  {
    q: "Is the pallet included in chargeable weight?",
    a: "Yes, both ways. The pallet's own weight counts toward gross weight and the space it takes counts toward volume. Measure the loaded pallet at its widest points, including any carton overhang and the full height from the floor, and add the pallet's weight to the gross. A standard wooden pallet usually adds somewhere around 15 to 25 kg.",
  },
  {
    q: "Which weight appears on my freight invoice?",
    a: "That depends on how the cargo moves. Air freight is invoiced on chargeable weight in kilograms. Ocean LCL is invoiced in revenue tons using the W/M rule. A full container (FCL) is invoiced per box and uses neither, although the load still has to respect the container's payload and any road weight limits.",
  },
  {
    q: "Do import duties depend on chargeable weight?",
    a: "Generally not. Duties follow the customs value of the goods and their tariff classification, not the freight weight. A small number of tariff lines carry specific rates based on net quantity or net weight, but those use the product's own weight rather than the carrier's chargeable weight. Calculate duty separately from freight.",
  },
  {
    q: "Why does my quote show a different chargeable weight than this calculator?",
    a: "The usual causes are a different divisor (5,000 instead of 6,000), a re-measure at origin that picked up carton bulge or pallet overhang, rounding applied piece by piece instead of on the shipment total, or a carrier minimum charge. Send us your packing list and we can reconcile the figures line by line. The carrier's tariff sets the final bill.",
  },
];

const TERMS: [string, string][] = [
  ["Cubic metre (CBM)", "The volume a shipment takes up, measured as length × width × height in metres."],
  ["Chargeable weight", "The weight a carrier actually bills: the greater of actual and volumetric weight."],
  ["Volumetric weight", "Your cargo's volume converted into a weight using the carrier's divisor."],
  ["Revenue ton", "The LCL billing unit: the greater of 1 CBM and 1,000 kg."],
  ["LCL", "Less than container load: your cargo shares a container with other shippers."],
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cw-root{background:${C.parchment};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.cw-root *{box-sizing:border-box}
.cw-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cw-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.cw-crumbs{font-size:14px;color:${C.mutedTeal};margin-bottom:22px}
.cw-crumbs a{color:${C.lightMutedTeal};text-decoration:none}
.cw-crumbs a:hover{text-decoration:underline}
.cw-crumbs span.sep{margin:0 8px;opacity:.6}
.cw-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;max-width:860px;letter-spacing:-.015em;color:${C.ivory}}
.cw-lede{font-size:18px;max-width:760px;margin:0;color:${C.lightMutedTeal}}
.cw-card{background:transparent;border:0;border-radius:0}
.cw-calc{margin-top:48px;padding:0}
.cw-opts{display:flex;flex-wrap:wrap;gap:18px 28px;margin-bottom:22px}
.cw-field{display:flex;flex-direction:column;gap:6px}
.cw-lab{font-size:13px;font-weight:600;color:${C.darkTeal}}
.cw-seg{display:inline-flex;border:1px solid ${C.teal};border-radius:9px;overflow:hidden;background:${C.ivory}}
.cw-seg button{appearance:none;border:0;background:transparent;color:${C.darkTeal};font:inherit;font-size:14px;font-weight:600;padding:8px 14px;cursor:pointer;transition:background .15s,color .15s}
.cw-seg button+button{border-left:1px solid ${C.teal}}
.cw-seg button.on{background:${C.darkTeal};color:${C.ivory}}
.cw-seg button:hover:not(.on){background:${C.lightMutedTeal}}
.cw-seg button:focus-visible,.cw-btn:focus-visible,.cw-in:focus-visible,.cw-faq summary:focus-visible,.cw-root a:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.cw-sub{font-size:18px;font-weight:600;color:${C.darkTeal};margin:0 0 8px}
.cw-head,.cw-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 88px minmax(0,1.3fr) 90px 46px;gap:10px;align-items:end}
.cw-head{font-size:12.5px;font-weight:700;color:${C.darkTeal};padding:0 2px 6px;border-bottom:1px solid ${C.lightMutedTeal};margin-bottom:10px}
.cw-row{margin-bottom:10px}
.cw-cell{display:flex;flex-direction:column;gap:4px;min-width:0}
.cw-cell>span.m{display:none;font-size:12px;font-weight:600;color:${C.darkTeal}}
.cw-in{width:100%;height:42px;border:1px solid ${C.mutedTeal};border-radius:8px;background:#fff;padding:0 10px;font:inherit;font-size:15px;color:${C.inkBlack}}
.cw-in:hover{border-color:${C.teal}}
.cw-cbm{height:42px;display:flex;align-items:center;font-weight:700;color:${C.darkTeal};font-variant-numeric:tabular-nums}
.cw-x{height:42px;width:42px;border:1px solid ${C.almondSilk};background:transparent;border-radius:8px;color:${C.chocolateBrown};font-size:20px;line-height:1;cursor:pointer}
.cw-x:hover:not(:disabled){background:${C.vanillaCream}}
.cw-x:disabled{opacity:.35;cursor:not-allowed}
.cw-tools{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:16px}
.cw-btn{appearance:none;font:inherit;font-size:14.5px;font-weight:700;border-radius:9px;padding:10px 16px;cursor:pointer;border:1px solid ${C.darkTeal};background:transparent;color:${C.darkTeal};transition:background .15s,color .15s}
.cw-btn:hover{background:${C.darkTeal};color:${C.ivory}}
.cw-btn.solid{background:${C.chocolateBrown};border-color:${C.chocolateBrown};color:${C.ivory}}
.cw-btn.solid:hover{background:#7f3a0c;border-color:#7f3a0c}
.cw-btn:disabled{opacity:.4;cursor:not-allowed}
.cw-hint{font-size:13px;color:${C.teal}}
.cw-results{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin-top:26px;background:${C.lightMutedTeal};border:1px solid ${C.lightMutedTeal};border-radius:10px;overflow:hidden}
.cw-res{padding:22px 24px;background:${C.parchment}}
.cw-res h3{margin:0 0 6px;font-size:14px;font-weight:700;color:${C.teal}}
.cw-big{font-size:clamp(28px,3.4vw,38px);font-weight:800;line-height:1.1;color:${C.inkBlack};font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.cw-big small{font-size:.5em;font-weight:700;margin-left:6px;color:${C.teal}}
.cw-res p{margin:8px 0 0;font-size:14px;color:${C.spaceIndigo}}
.cw-res.hot{background:${C.darkTeal}}
.cw-res.hot h3{color:${C.lightMutedTeal}}
.cw-res.hot .cw-big{color:${C.ivory}}
.cw-res.hot .cw-big small{color:${C.mutedTeal}}
.cw-res.hot p{color:${C.bone}}
.cw-res.fcl{background:${C.vanillaCream}}
.cw-res a.inl{color:${C.chocolateBrown};font-weight:700}
.cw-link{display:inline-block;margin-top:12px;color:${C.chocolateBrown};font-weight:700;text-decoration:none;border-bottom:2px solid ${C.chocolateBrown}}
.cw-link:hover{color:#7f3a0c}
.cw-note{margin:18px 0 0;font-size:13px;color:${C.teal}}
.cw-body{padding:56px 0 24px}
.cw-prose{max-width:780px}
.cw-prose h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);line-height:1.2;font-weight:400;margin:44px 0 12px;color:${C.inkBlack};letter-spacing:-.01em}
.cw-prose h2:first-child{margin-top:0}
.cw-prose p{margin:0 0 14px;font-size:16px}
.cw-prose a{color:${C.chocolateBrown};font-weight:600}
.cw-callout{margin:18px 0;padding:16px 20px;border-left:4px solid ${C.teal};background:${C.ivory};border-radius:0 10px 10px 0;font-size:16px}
.cw-terms{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:14px}
.cw-term{background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:14px 16px}
.cw-term b{display:block;color:${C.darkTeal};margin-bottom:4px;font-size:15px}
.cw-term span{font-size:14px;line-height:1.5;display:block}
.cw-faqs{margin-top:56px;max-width:860px}
.cw-faqs h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);font-weight:400;margin:0 0 6px;color:${C.inkBlack}}
.cw-faq{border-bottom:1px solid ${C.almondSilk}}
.cw-faq summary{list-style:none;cursor:pointer;padding:18px 40px 18px 0;font-weight:700;font-size:17px;color:${C.inkBlack};position:relative}
.cw-faq summary::-webkit-details-marker{display:none}
.cw-faq summary::after{content:"+";position:absolute;right:6px;top:14px;font-size:26px;font-weight:400;color:${C.chocolateBrown};transition:transform .2s}
.cw-faq[open] summary::after{content:"−"}
.cw-faq p{margin:0 0 18px;font-size:16px;max-width:760px}
.cw-more{margin-top:64px;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.cw-more a{display:block;text-decoration:none;color:${C.spaceIndigo};background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:12px;padding:18px 20px;transition:border-color .15s,transform .15s}
.cw-more a:hover{border-color:${C.teal}}
.cw-more b{display:block;color:${C.darkTeal};font-size:17px;margin-bottom:4px}
.cw-more span{font-size:14.5px}
.cw-cta{margin:64px 0 0;background:${C.inkBlack};color:${C.ivory};padding:44px 0}
.cw-cta .cw-wrap{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}
.cw-cta h2{font-family:"Sentient",serif;margin:0 0 6px;font-size:clamp(28px,2.6vw,34px);font-weight:400;color:${C.ivory}}
.cw-cta p{margin:0;color:${C.lightMutedTeal};max-width:620px}
.cw-cta .cw-btn{border-color:${C.vanillaCream};color:${C.vanillaCream};text-decoration:none;display:inline-block}
.cw-cta .cw-btn:hover{background:${C.vanillaCream};color:${C.inkBlack}}
.cw-cta .cw-btn.solid{background:${C.chocolateBrown};border-color:${C.chocolateBrown};color:${C.ivory}}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:860px){
 .cw-hero{padding-top:120px}
 .cw-results{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cw-head{display:none}
 .cw-row{grid-template-columns:repeat(3,minmax(0,1fr));padding:14px;border:1px solid ${C.lightMutedTeal};border-radius:10px;background:#fff}
 .cw-cell>span.m{display:block}
 .cw-cell.two{grid-column:span 1}
 .cw-cell.wide{grid-column:span 2}
 .cw-calc{padding:0}
}
@media (max-width:560px){
 .cw-results{grid-template-columns:1fr}
}
@media (max-width:480px){
 .cw-row{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cw-cell.wide{grid-column:span 1}
}
@media (prefers-reduced-motion:reduce){.cw-root *{transition:none!important}}
`;

/* ------------------------------------------------------------------ */
/* Small components                                                    */
/* ------------------------------------------------------------------ */
function Seg<T extends string | number>(props: {
  label: string;
  value: T;
  options: { v: T; t: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="cw-field">
      <span className="cw-lab">{props.label}</span>
      <div className="cw-seg" role="radiogroup" aria-label={props.label}>
        {props.options.map((o) => (
          <button
            key={String(o.v)}
            type="button"
            role="radio"
            aria-checked={o.v === props.value}
            className={o.v === props.value ? "on" : ""}
            onClick={() => props.onChange(o.v)}
          >
            {o.t}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function ChargeableWeightCalculatorPage() {
  const [lenUnit, setLenUnit] = useState<LenUnit>("cm");
  const [wtUnit, setWtUnit] = useState<WtUnit>("kg");
  const [divisor, setDivisor] = useState<Divisor>(6000);
  const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS);
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const nextId = useRef(2);

  /* page title */
  useEffect(() => {
    document.title = "CBM & Chargeable Weight Calculator (Air, DIM, LCL) | Saudex Global";
  }, []);

  /* read shared state from the URL once */
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const u = p.get("u");
      const w = p.get("w");
      const d = p.get("d");
      const r = p.get("r");
      if (u === "cm" || u === "in") setLenUnit(u);
      if (w === "kg" || w === "lb") setWtUnit(w);
      if (d === "5000") setDivisor(5000);
      if (r) {
        const parsed: Row[] = r
          .split(r.includes("~") ? "~" : "_")
          .slice(0, MAX_ROWS)
          .map((chunk, i) => {
            const [l = "", ww = "", h = "", pcs = "", wt = ""] = chunk.split(r.includes(",") ? "," : "x").map(clean);
            return { id: i + 1, l, w: ww, h, pcs, wt };
          });
        if (parsed.length) {
          setRows(parsed);
          nextId.current = parsed.length + 1;
        }
      }
    } catch {
      /* ignore malformed links */
    }
    setReady(true);
  }, []);

  /* keep the address bar in sync so the link is always shareable */
  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    // Compact link: defaults are left out, so an untouched calculator has no query string at all.
    const p = new URLSearchParams();
    if (lenUnit !== "cm") p.set("u", lenUnit);
    if (wtUnit !== "kg") p.set("w", wtUnit);
    if (divisor !== 6000) p.set("d", String(divisor));
    const rs = rows.map((x) => [x.l, x.w, x.h, x.pcs, x.wt].join("x")).join("_");
    if (rs !== "120x80x100x4x85") p.set("r", rs);
    const qs = p.toString();
    return `${window.location.origin}${window.location.pathname}${qs ? `?${qs}` : ""}`;
  }, [lenUnit, wtUnit, divisor, rows]);

  useEffect(() => {
    if (!ready || !shareUrl) return;
    try {
      window.history.replaceState(null, "", shareUrl);
    } catch {
      /* ignore */
    }
  }, [ready, shareUrl]);

  /* ------------------------- calculations ------------------------- */
  const calc = useMemo(() => {
    const toCm = (v: number) => (lenUnit === "in" ? v * CM_PER_IN : v);
    const toKg = (v: number) => (wtUnit === "lb" ? v * KG_PER_LB : v);
    let cm3 = 0;
    let kg = 0;
    let pieces = 0;
    const perRow = rows.map((r) => {
      const l = toCm(parse(r.l));
      const w = toCm(parse(r.w));
      const h = toCm(parse(r.h));
      const n = Math.floor(parse(r.pcs));
      const wt = toKg(parse(r.wt));
      const valid = l > 0 && w > 0 && h > 0 && n > 0;
      const rowCm3 = valid ? l * w * h * n : 0;
      if (valid) {
        cm3 += rowCm3;
        pieces += n;
        if (wt > 0) kg += wt * n;
      }
      return { cbm: rowCm3 / 1e6, valid };
    });
    const cbm = cm3 / 1e6;
    const volKg = cm3 / divisor;
    const chargeKg = ceilHalf(Math.max(kg, volKg));
    const dimFactor = divisor === 6000 ? 166 : 139;
    const dimLb = cm3 / CM3_PER_IN3 / dimFactor;
    const actualLb = kg / KG_PER_LB;
    const chargeLb = Math.ceil(Math.max(dimLb, actualLb) - 1e-6);
    const threshold = 1e6 / divisor;
    const density = cbm > 0 ? kg / cbm : 0;
    const rt = Math.max(cbm, kg / 1000);
    return {
      perRow, cbm, kg, pieces, volKg, chargeKg, dimLb, chargeLb, dimFactor, threshold, density, rt,
      volBills: volKg > kg,
      lclByVolume: cbm >= kg / 1000,
      any: pieces > 0,
    };
  }, [rows, lenUnit, wtUnit, divisor]);

  /* ---------------------------- handlers --------------------------- */
  const setCell = (id: number, key: keyof Omit<Row, "id">, v: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: clean(v) } : r)));

  const addRow = () => {
    if (rows.length >= MAX_ROWS) return;
    setRows((rs) => [...rs, { id: nextId.current++, l: "", w: "", h: "", pcs: "1", wt: "" }]);
  };
  const removeRow = (id: number) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));

  const changeLen = (next: LenUnit) => {
    if (next === lenUnit) return;
    const f = next === "in" ? 1 / CM_PER_IN : CM_PER_IN;
    const conv = (s: string) => (parse(s) > 0 ? trim2(parse(s) * f) : s);
    setRows((rs) => rs.map((r) => ({ ...r, l: conv(r.l), w: conv(r.w), h: conv(r.h) })));
    setLenUnit(next);
  };
  const changeWt = (next: WtUnit) => {
    if (next === wtUnit) return;
    const f = next === "lb" ? 1 / KG_PER_LB : KG_PER_LB;
    setRows((rs) => rs.map((r) => ({ ...r, wt: parse(r.wt) > 0 ? trim2(parse(r.wt) * f) : r.wt })));
    setWtUnit(next);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const t = document.createElement("textarea");
      t.value = shareUrl;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      document.body.removeChild(t);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const dash = "—";
  const lenLab = lenUnit;
  const wtLab = wtUnit;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  /* ------------------------------ view ----------------------------- */
  return (
    <main className="cw-root" id="main-content">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="cw-hero">
        <div className="cw-wrap">
          <h1 className="cw-h1">CBM and Chargeable Weight Calculator for Air and LCL Freight</h1>
          <p className="cw-lede">
            Find out how many cubic metres your cargo occupies and which weight a carrier will really bill. Enter each carton size once and
            get total CBM, air volumetric (DIM) weight, air chargeable weight in kilograms and pounds, and ocean LCL revenue tons, in
            centimetres or inches, kilograms or pounds.
          </p>
        </div>
      </section>

      <div className="cw-wrap">
        {/* ------------------------- calculator ------------------------- */}
        <section className="cw-card cw-calc" aria-label="Chargeable weight calculator">
          <div className="cw-opts">
            <Seg<LenUnit> label="Dimensions" value={lenUnit} onChange={changeLen}
              options={[{ v: "cm", t: "cm" }, { v: "in", t: "inches" }]} />
            <Seg<WtUnit> label="Weight" value={wtUnit} onChange={changeWt}
              options={[{ v: "kg", t: "kg" }, { v: "lb", t: "lb" }]} />
            <Seg<Divisor> label="Air divisor" value={divisor} onChange={setDivisor}
              options={[{ v: 6000, t: "1:6000 air cargo" }, { v: 5000, t: "1:5000 express" }]} />
          </div>

          <p className="cw-sub">Cargo pieces</p>
          <div className="cw-head" aria-hidden="true">
            <span>Length ({lenLab})</span>
            <span>Width ({lenLab})</span>
            <span>Height ({lenLab})</span>
            <span>Pieces</span>
            <span>Gross weight / piece ({wtLab})</span>
            <span>CBM</span>
            <span>Remove</span>
          </div>

          {rows.map((r, i) => (
            <div className="cw-row" key={r.id}>
              {(
                [
                  ["l", `Length (${lenLab})`],
                  ["w", `Width (${lenLab})`],
                  ["h", `Height (${lenLab})`],
                ] as const
              ).map(([k, lab]) => (
                <label className="cw-cell" key={k}>
                  <span className="m">{lab}</span>
                  <input className="cw-in" name={`${k}-${r.id}`} id={`${k}-${r.id}`} inputMode="decimal" aria-label={`${lab}, size ${i + 1}`} value={r[k]}
                    onChange={(e) => setCell(r.id, k, e.target.value)} />
                </label>
              ))}
              <label className="cw-cell">
                <span className="m">Pieces</span>
                <input className="cw-in" name={`pcs-${r.id}`} id={`pcs-${r.id}`} inputMode="numeric" aria-label={`Pieces, size ${i + 1}`} value={r.pcs}
                  onChange={(e) => setCell(r.id, "pcs", e.target.value.replace(/\./g, ""))} />
              </label>
              <label className="cw-cell wide">
                <span className="m">Gross weight / piece ({wtLab})</span>
                <input className="cw-in" name={`wt-${r.id}`} id={`wt-${r.id}`} inputMode="decimal" aria-label={`Gross weight per piece, size ${i + 1}`} value={r.wt}
                  onChange={(e) => setCell(r.id, "wt", e.target.value)} />
              </label>
              <div className="cw-cell">
                <span className="m">CBM</span>
                <div className="cw-cbm" aria-label={`CBM, size ${i + 1}`}>
                  {calc.perRow[i].valid ? fmt(calc.perRow[i].cbm, 2) : dash}
                </div>
              </div>
              <div className="cw-cell">
                <span className="m">Remove</span>
                <button type="button" className="cw-x" onClick={() => removeRow(r.id)} disabled={rows.length === 1}
                  aria-label={`Remove size ${i + 1}`}>×</button>
              </div>
            </div>
          ))}

          <div className="cw-tools">
            <button type="button" className="cw-btn" onClick={addRow} disabled={rows.length >= MAX_ROWS}>+ Add another size</button>
            <button type="button" className="cw-btn" onClick={copyLink}>{copied ? "Link copied" : "Copy shareable link"}</button>
            <span className="cw-hint">Anyone who opens the link sees the same cartons and results.</span>
            <span className="sr" role="status" aria-live="polite">{copied ? "Shareable link copied to clipboard" : ""}</span>
          </div>

          {/* ---------------------------- results ---------------------------- */}
          <div className="cw-results" aria-live="polite">
            <div className="cw-res">
              <h3>Total volume</h3>
              <div className="cw-big">{calc.any ? fmt(calc.cbm, 2) : dash}<small>CBM</small></div>
              <p>
                {calc.any
                  ? `${fmt(calc.pieces)} piece(s)${calc.kg > 0 ? ` · ${fmt(calc.density, 1)} kg per CBM (loaded density)` : ""}`
                  : "Enter length, width, height and pieces to begin."}
              </p>
            </div>

            <div className="cw-res">
              <h3>Total gross weight</h3>
              <div className="cw-big">{calc.kg > 0 ? fmt(calc.kg, calc.kg % 1 ? 1 : 0) : dash}<small>kg</small></div>
              <p>
                {calc.kg > 0 && wtUnit === "lb" ? `${fmt(calc.kg / KG_PER_LB, 0)} lb. ` : ""}
                What the scale reads at the carrier, packaging and pallets included.
              </p>
            </div>

            <div className="cw-res">
              <h3>Air volumetric weight (1:{fmt(divisor)})</h3>
              <div className="cw-big">{calc.any ? fmt(calc.volKg, calc.volKg % 1 ? 1 : 0) : dash}<small>kg</small></div>
              <p>Your volume counted as weight, at {fmt(calc.threshold)} kg per CBM.</p>
              {calc.any && <p>DIM weight: {fmt(calc.dimLb, 2)} lb (in³ ÷ {calc.dimFactor}).</p>}
            </div>

            <div className="cw-res hot">
              <h3>Air chargeable weight</h3>
              <div className="cw-big">{calc.any ? fmt(calc.chargeKg, calc.chargeKg % 1 ? 1 : 0) : dash}<small>kg</small></div>
              <p>{calc.any ? `= ${fmt(calc.chargeLb)} lb, rounded up to the next whole pound.` : ""}</p>
              {calc.any && (
                <p>
                  {calc.volBills || calc.kg === 0
                    ? `Bills on volume: your cargo is lighter than ${fmt(calc.threshold)} kg per CBM. `
                    : "Bills on actual weight: your cargo is denser than the volumetric line. "}
                  Rounded up to the next 0.5 kg.
                </p>
              )}
            </div>

            <div className="cw-res">
              <h3>Ocean LCL revenue tons (W/M)</h3>
              <div className="cw-big">{calc.any ? fmt(calc.rt, 2) : dash}<small>R/T</small></div>
              {calc.any && (
                <p>
                  {calc.lclByVolume
                    ? "Bills on measurement: under 1,000 kg per CBM. "
                    : "Bills on weight: over 1,000 kg per CBM. "}
                  Consolidators normally charge a minimum of one revenue ton.
                </p>
              )}
              <a className="cw-link" href="/services/">Ship it LCL →</a>
            </div>

            <div className="cw-res fcl">
              <h3>FCL</h3>
              <div className="cw-big" style={{ fontSize: 24 }}>Priced per container</div>
              <p>
                Chargeable weight does not apply. Check fit and payload with the{" "}
                <a className="inl" href="/tools/container-load-calculator">container load calculator</a>.
              </p>
            </div>
          </div>

          <p className="cw-note">
            Planning estimates only. The carrier&rsquo;s tariff sets the final bill, and a re-measure at origin can change the chargeable weight.
          </p>
        </section>

        {/* ---------------------------- guide ---------------------------- */}
        <div className="cw-body">
          <div className="cw-prose">
            <p>
              Carriers seldom bill on the number your scale shows. Air freight is charged on the greater of actual weight and volumetric
              weight, and ocean LCL is charged on the greater of cubic metres and metric tons. List your cartons above and you get every figure
              a quote is built from, which makes it easy to sanity-check a price before you commit. Treat the results as planning estimates;
              the carrier&rsquo;s tariff always decides the final invoice.
            </p>

            <h2>Chargeable weight: the figure your rate is multiplied by</h2>
            <p>
              A cargo hold or a container runs out of room long before it runs out of lifting capacity. A pallet of cushions occupies the
              same slot as a pallet of bearings, so carriers bill on whichever measure, space or weight, costs them more. That number is the
              chargeable weight, and your per-kilo rate is applied to it.
            </p>
            <p>
              Three inputs per carton size are all you need: the outside dimensions of the packed piece (including the pallet if the goods
              ship on one), how many pieces there are, and the gross weight of each. Carriers bill gross weight, not the net weight of the
              product, so packaging, pallets, dunnage and shrink wrap all count.
            </p>

            <h2>Air freight: volumetric weight at 1:6000</h2>
            <p>
              General air cargo converts space into weight at 6,000 cubic centimetres per kilogram, so a single cubic metre counts as roughly
              167 kg. For each piece, multiply length × width × height in centimetres and divide by 6,000 to get its volumetric weight in
              kilograms.
            </p>
            <p>
              Express and courier services usually divide by 5,000, which values a cubic metre at 200 kg and makes the same light carton more
              expensive. Flip the divisor in the calculator to compare. Whichever divisor applies, the airline totals the volumetric weight,
              compares it with the total actual weight and bills the larger figure, normally rounded up to the next half kilo.
            </p>
            <div className="cw-callout">
              Quick rule: at the 6,000 divisor, cargo below about 167 kg per cubic metre is billed on volume and denser cargo on actual
              weight. The calculator shows your loaded density so you can see which side of the line you are on, and whether tighter packing
              would lower the bill.
            </div>

            <h2>Dimensional (DIM) weight in inches and pounds</h2>
            <p>
              US carriers describe the same rule in inches and pounds and call it dimensional, or DIM, weight. Multiply length × width ×
              height in inches and divide by the DIM factor to get pounds. Air freight uses 166 cubic inches per pound, the 1:6000 rule
              converted to imperial units. Parcel and express services such as UPS and FedEx use 139 on standard rates, the imperial form of
              1:5000.
            </p>
            <p>
              Take a carton of 36 × 30 × 20 inches. It holds 21,600 cubic inches, so its DIM weight is 21,600 ÷ 166 ≈ 130.1, billed as 131 lb.
              If the carton weighs 80 lb on the scale, you pay for 131 lb; if it weighs 150 lb, you pay for 150 lb. Pound figures are rounded
              up to the next whole pound.
            </p>
            <p>
              The calculator prints DIM weight and chargeable weight in pounds beside the kilogram figures whichever units you type in, so a
              quote in pounds can be compared directly with one in kilos.
            </p>

            <h2>Ocean LCL: revenue tons and the W/M rule</h2>
            <p>
              LCL (less than container load) cargo is billed per revenue ton on a W/M, or weight-or-measurement, basis. One revenue ton is
              the larger of one cubic metre and one metric ton. A shipment of 2 CBM weighing 1,400 kg bills as 2 revenue tons; the same 2 CBM
              weighing 3,100 kg bills as 3.1.
            </p>
            <p>
              The crossover density for ocean LCL is therefore 1,000 kg per cubic metre, six times higher than the air threshold. Furniture,
              apparel and most consumer goods bill on measurement, while stone, tiles, machine parts and liquids often bill on weight.
              Consolidators also set a minimum, usually one revenue ton, so a very small parcel pays as though it were a full cubic metre.
            </p>
            <p>
              Once a shipment reaches roughly 13 to 15 CBM, ask for a 20-foot container price alongside the LCL quote. A full container is
              priced per box, and the cargo is handled fewer times on the way.
            </p>

            <h2>FCL: chargeable weight does not apply</h2>
            <p>
              A full container load is priced per container rather than per kilo or per cubic metre. The questions that matter are whether
              the cargo fits and whether it stays inside the box&rsquo;s payload; the{" "}
              <a href="/tools/container-load-calculator">container load calculator</a> checks both. Keep road weight limits at origin and
              destination in mind too, because they often cap the load before the container&rsquo;s own payload does.
            </p>

            <h2>Measure what ships, not what the spec sheet says</h2>
            <p>
              Use the outer bulge of the packed carton, not the design dimension. Tightly packed cartons, shrink-wrapped pallets and goods
              strapped to a skid all measure larger than drawings suggest. Airlines and container freight stations measure what actually
              arrives, frequently with a dimensioning scanner that rounds every side up to the next centimetre.
            </p>
            <p>
              For palletised air cargo the pallet counts toward both volume and weight. A standard wooden pallet adds roughly 15 to 25 kg
              and 12 to 15 cm of height before the first carton goes on, and any overhang past the pallet footprint is measured as well.
            </p>
            <p>
              If a re-measure at origin comes back larger than your booking, the difference lands on your invoice. Sending accurate
              dimensions with the booking request is the cheapest way to avoid that.
            </p>
            <p>
              Moving urgent cargo or a part load? Look at our <a href="/services/">air and sea freight services</a>, then use our{" "}
              <a href="/contact/">contact page</a> to request a quote built on the numbers you calculated here.
            </p>

            <h2>Key terms on this page</h2>
            <div className="cw-terms">
              {TERMS.map(([t, d]) => (
                <div className="cw-term" key={t}>
                  <b>{t}</b>
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ------------------------------ FAQ ------------------------------ */}
          <section className="cw-faqs" aria-labelledby="cw-faq-h">
            <h2 id="cw-faq-h">Chargeable weight and CBM questions</h2>
            {FAQS.map((f) => (
              <details className="cw-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          {/* -------------------------- related links -------------------------- */}
          <div className="cw-more">
            <a href="/tools/container-load-calculator">
              <b>Container Load Calculator</b>
              <span>See how many cartons or pallets fit in a 20&prime;, 40&prime;, 40&prime; HC or 45&prime; HC container.</span>
            </a>
            <a href="/services/">
              <b>Our freight services</b>
              <span>Air, sea and land freight with customs, storage and delivery support.</span>
            </a>
            <a href="/industries/">
              <b>Industries we serve</b>
              <span>Retail, food, farm goods, hospitality and online sellers.</span>
            </a>
          </div>
        </div>

        <div style={{ height: 0 }} />
      </div>
    </main>
  );
}