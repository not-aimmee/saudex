import { useEffect, useMemo, useRef, useState } from "react";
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
  white: "#FFFFFF",
  almondSilk: "#d6e8ea",
  chocolateBrown: "#254d58",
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
const FT3_PER_M3 = 35.3146667; // cubic feet in one cubic metre
const LB_FT3_PER_KG_M3 = 0.0624280; // kg per m³ → lb per ft³

const fmt = (n: number, d = 0) =>
  n.toLocaleString("en-SG", { minimumFractionDigits: d, maximumFractionDigits: d });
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
    q: "What is the method for finding chargeable weight on an air shipment?",
    a: "Compare the shipment’s scale weight with its volume-derived weight, then use the larger figure. To get volume-derived weight in kilograms, calculate length × width × height for each carton in centimetres, divide by 6,000, and multiply by the carton quantity. Many airlines round this total upward to the nearest half kilogram. Courier operators often use a 5,000 divisor, which increases the chargeable weight for light freight.",
  },
  {
    q: "How is dimensional weight determined when inches and pounds are used?",
    a: "Multiply length × width × height in inches, then divide the result by the carrier’s dimensional factor. For general air freight, 166 cubic inches per pound corresponds to the 1:6000 rule. Many express and parcel services use 139, matching the 1:5000 rule. The higher of dimensional or actual weight is used, normally rounded up to the next whole pound. A 36 × 30 × 20 in carton occupies 21,600 in³, producing about 131 lb at a factor of 166.",
  },
  {
    q: "What weight represents 1 CBM in air freight?",
    a: "Using 1:6000, 1 cubic metre equals 166.67 kg (1,000,000 ÷ 6,000) and is commonly stated as 167 kg. With the 1:5000 express convention, it equals 200 kg. Shipments below that weight for each cubic metre are usually volume-billed; denser shipments are usually billed on actual gross weight.",
  },
  {
    q: "What does CBM mean and how is the quantity calculated?",
    a: "CBM means cubic metre and describes occupied shipment volume. Multiply length × width × height in metres, or convert centimetres by multiplying the three dimensions and dividing by 1,000,000. Apply the result to every piece and add the totals. Ocean LCL quotations and consolidation plans commonly use this volume.",
  },
  {
    q: "How does a revenue ton work in LCL shipping?",
    a: "A revenue ton is whichever is greater: 1 cubic metre or 1 metric ton (1,000 kg). This is the W/M, or weight-or-measurement, basis. For example, 4 CBM weighing 2,500 kg is assessed as 4 revenue tons, while 4 CBM weighing 6,000 kg is assessed as 6. Consolidators commonly impose a minimum of one revenue ton.",
  },
  {
    q: "Why do air cargo calculations commonly use 1:6000?",
    a: "The general air cargo convention assigns 6,000 cubic centimetres of space a value of 1 kg because an aircraft hold can reach volumetric limits before payload limits. Individual airlines may differ, and most express operators use 5,000, so the divisor stated in the booking or tariff should always be checked.",
  },
  {
    q: "Should a pallet be included in the chargeable weight?",
    a: "Yes. The pallet adds both actual gross weight and shipment volume. Measure the loaded pallet at its outermost points, including overhang and total height from the floor, and include the pallet weight. A standard wooden pallet commonly contributes about 15 to 25 kg.",
  },
  {
    q: "Which weight appears on a freight invoice?",
    a: "It varies by transport mode. Air freight is normally invoiced by chargeable weight in kilograms. Ocean LCL is normally invoiced in revenue tons under the W/M rule. Full-container (FCL) shipments are priced by container and use neither figure, although payload and applicable road limits remain important.",
  },
  {
    q: "Do customs duties use chargeable weight?",
    a: "Generally, no. Duties are based on customs value and tariff classification, not carrier chargeable weight. A limited number of tariff lines may use a specific rate linked to net quantity or product weight, but this differs from freight weight. Duty should be calculated separately from transport charges.",
  },
  {
    q: "Why might the quoted chargeable weight differ from this estimate?",
    a: "A quote may use another divisor, such as 5,000, or an origin re-measure may capture bulging cartons or pallet overhang. It may also round each piece before totals are combined, or apply a carrier minimum. The carrier’s tariff and final measurements determine the charge.",
  },
];

const TERMS: [string, string][] = [
  ["Cubic metre (CBM)", "The three-dimensional capacity occupied by cargo, found from length × width × height in metres."],
  ["Chargeable weight", "The carrier-billing weight, selected as the greater of actual gross weight or volumetric weight."],
  ["Volumetric weight", "A weight equivalent assigned to cargo volume using a carrier-specified divisor."],
  ["Revenue ton", "The LCL pricing measure: whichever is greater, 1 CBM or 1,000 kg."],
  ["LCL", "Less-than-container-load freight: cargo shares container space with goods from other shippers."],
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cw-root{background:${C.white};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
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
.cw-btn.solid:hover{background:#254d58;border-color:#254d58}
.cw-btn:disabled{opacity:.4;cursor:not-allowed}
.cw-hint{font-size:13px;color:${C.teal}}
.cw-results{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin-top:26px;background:${C.lightMutedTeal};border:1px solid ${C.lightMutedTeal};border-radius:10px;overflow:hidden}
.cw-res{padding:22px 24px;background:${C.ivory}}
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
.cw-link:hover{color:#254d58}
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

  /* -------- results shown in the units you picked (kg/lb, cm/in) -------- */
  const useLb = wtUnit === "lb";
  const useIn = lenUnit === "in";
  const wUnit = useLb ? "lb" : "kg";
  const grossShown = useLb ? calc.kg / KG_PER_LB : calc.kg;
  const volShown = useLb ? calc.dimLb : calc.volKg;
  const chargeShown = useLb ? calc.chargeLb : calc.chargeKg;
  const volumeShown = useIn ? calc.cbm * FT3_PER_M3 : calc.cbm;
  const volumeUnit = useIn ? "ft³" : "CBM";
  const densityText = useLb
    ? `${fmt(calc.density * LB_FT3_PER_KG_M3, 1)} lb per ft³`
    : `${fmt(calc.density, 1)} kg per CBM`;
  const thresholdText = useLb
    ? `${fmt(calc.threshold * LB_FT3_PER_KG_M3, 1)} lb per ft³`
    : `${fmt(calc.threshold)} kg per CBM`;
  const lclLine = useLb ? "62.4 lb per ft³" : "1,000 kg per CBM";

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

  const title = "CBM & Chargeable Weight Calculator for Air and LCL Freight | Saudex Global";
  const description =
    "Calculate shipment volume, air volumetric and chargeable weight, and LCL revenue tons using metric or imperial carton dimensions.";
  const canonical = `${SITE}/tools/chargeable-weight-calculator/`;
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  /* ------------------------------ view ----------------------------- */
  return (
    <>
    <SEO
      title={title}
      description={description}
      canonical={canonical}
      breadcrumbName="CBM and Chargeable Weight Calculator"
      schemaMarkup={schemaMarkup}
    />
    <main className="cw-root" id="main-content">
      <style>{css}</style>

      <section className="cw-hero">
        <div className="cw-wrap">
          <h1 className="cw-h1">Air and LCL Freight Weight Planner: CBM, DIM and Revenue Tons</h1>
          <p className="cw-lede">
            Plan regional ASEAN or worldwide consignments by comparing packed volume, air chargeable weight and ocean LCL revenue tons.
            Enter carton sizes, quantities and gross weights to view CBM, kilogram and pound results on the W/M basis. Both metric and
            imperial measurements are supported.
          </p>
        </div>
      </section>

      <div className="cw-wrap">
        {/* ------------------------- calculator ------------------------- */}
        <section className="cw-card cw-calc" aria-label="Chargeable weight calculator">
          <div className="cw-opts">
            <Seg<LenUnit> label="Measurement unit" value={lenUnit} onChange={changeLen}
              options={[{ v: "cm", t: "cm" }, { v: "in", t: "inches" }]} />
            <Seg<WtUnit> label="Weight unit" value={wtUnit} onChange={changeWt}
              options={[{ v: "kg", t: "kg" }, { v: "lb", t: "lb" }]} />
            <Seg<Divisor> label="Volumetric divisor" value={divisor} onChange={setDivisor}
              options={[{ v: 6000, t: "1:6000 air cargo" }, { v: 5000, t: "1:5000 express" }]} />
          </div>

          <p className="cw-sub">Cargo size lines</p>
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
            <button type="button" className="cw-btn" onClick={addRow} disabled={rows.length >= MAX_ROWS}>+ Add cargo size</button>
            <button type="button" className="cw-btn" onClick={copyLink}>{copied ? "Link copied" : "Copy calculation link"}</button>
            <span className="cw-hint">The shared link preserves your units, cartons and calculation.</span>
            <span className="sr" role="status" aria-live="polite">{copied ? "Calculation link copied to clipboard" : ""}</span>
          </div>

          {/* ---------------------------- results ---------------------------- */}
          <div className="cw-results" aria-live="polite">
            <div className="cw-res">
              <h3>Total volume</h3>
              <div className="cw-big">{calc.any ? fmt(volumeShown, 2) : dash}<small>{volumeUnit}</small></div>
              <p>
                {calc.any
                  ? `${useIn ? `${fmt(calc.cbm, 2)} CBM · ` : `${fmt(calc.cbm * FT3_PER_M3, 1)} ft³ · `}${fmt(calc.pieces)} piece(s)${calc.kg > 0 ? ` · ${densityText} (shipment density)` : ""}`
                  : "Enter dimensions and piece quantity to begin."}
              </p>
            </div>

            <div className="cw-res">
              <h3>Total gross weight</h3>
              <div className="cw-big">{calc.kg > 0 ? fmt(grossShown, grossShown % 1 ? 1 : 0) : dash}<small>{wUnit}</small></div>
              <p>
                {calc.kg > 0 ? (useLb ? `${fmt(calc.kg, 1)} kg. ` : `${fmt(calc.kg / KG_PER_LB, 0)} lb. `) : ""}
                The scale-based total, including packaging and any pallets.
              </p>
            </div>

            <div className="cw-res">
              <h3>Air volumetric weight (1:{fmt(divisor)})</h3>
              <div className="cw-big">{calc.any ? fmt(volShown, volShown % 1 ? 1 : 0) : dash}<small>{wUnit}</small></div>
              <p>Volume converted to weight using {thresholdText}.</p>
              {calc.any && (
                <p>
                  {useLb
                    ? `DIM weight (in³ ÷ ${calc.dimFactor}). Metric basis: ${fmt(calc.volKg, 1)} kg.`
                    : `DIM weight: ${fmt(calc.dimLb, 2)} lb (in³ ÷ ${calc.dimFactor}).`}
                </p>
              )}
            </div>

            <div className="cw-res hot">
              <h3>Air chargeable weight</h3>
              <div className="cw-big">{calc.any ? fmt(chargeShown, chargeShown % 1 ? 1 : 0) : dash}<small>{wUnit}</small></div>
              <p>
                {calc.any
                  ? useLb
                    ? `= ${fmt(calc.chargeKg, calc.chargeKg % 1 ? 1 : 0)} kg on the metric basis (nearest 0.5 kg).`
                    : `= ${fmt(calc.chargeLb)} lb, rounded up to the nearest whole pound.`
                  : ""}
              </p>
              {calc.any && (
                <p>
                  {calc.volBills || calc.kg === 0
                    ? `Volume basis: the shipment is below ${thresholdText}. `
                    : "Actual-weight basis: the shipment is above the volumetric threshold. "}
                  {useLb ? "Rounded up to the nearest whole pound." : "Rounded up to the nearest 0.5 kg."}
                </p>
              )}
            </div>

            <div className="cw-res">
              <h3>Ocean LCL revenue tons (W/M)</h3>
              <div className="cw-big">{calc.any ? fmt(calc.rt, 2) : dash}<small>R/T</small></div>
              {calc.any && (
                <p>
                  {calc.lclByVolume
                    ? `Volume basis: below ${lclLine}. `
                    : `Weight basis: above ${lclLine}. `}
                  Many consolidators apply a minimum of one revenue ton.
                </p>
              )}
              <a className="cw-link" href="/services/">Ship it LCL →</a>
            </div>

            <div className="cw-res fcl">
              <h3>FCL</h3>
              <div className="cw-big" style={{ fontSize: 24 }}>Priced per container</div>
              <p>
                Chargeable weight is not used for FCL pricing. For a fit and payload check, open the{" "}
                <a className="inl" href="/tools/container-load-calculator/">container loading calculator</a>.
              </p>
            </div>
          </div>

          <p className="cw-note">
            These numbers are planning estimates. The carrier&rsquo;s tariff and any origin re-measurement govern the final charge.
          </p>
        </section>

        {/* ---------------------------- guide ---------------------------- */}
        <div className="cw-body">
          <div className="cw-prose">
            <p>
              Freight rates are often not based solely on the scale reading. Air transport compares actual and volumetric weight and bills
              the larger result, while ocean LCL compares cubic metres with metric tons. This calculator shows the figures commonly used
              in those quotations so that a prospective charge can be checked before booking. Treat each output as an estimate; the
              applicable carrier terms and tariff decide the invoice.
            </p>

            <h2>Chargeable weight: the basis for freight pricing</h2>
            <p>
              Transport equipment may reach a volume limit before it reaches a payload limit. Light, bulky goods can occupy the same freight
              position as dense, compact goods, so carriers compare both measures and charge on the one that produces a higher weight.
              That resulting value is chargeable weight.
            </p>
            <p>
              For every carton size, enter the packed outside dimensions, the piece quantity and the gross weight of each piece. Include the
              pallet or other handling platform when goods are shipped on one. Packaging, pallets, bracing and protective wrap are included
              in gross weight rather than product-only net weight.
            </p>

            <h2>Air freight: volume converted at 1:6000</h2>
            <p>
              The standard air cargo convention converts 6,000 cubic centimetres of space into 1 kilogram, making 1 cubic metre roughly
              167 kg. For each carton, multiply length × width × height in centimetres and divide by 6,000 to obtain volumetric weight.
            </p>
            <p>
              Courier and express shipments frequently use 5,000, which assigns 200 kg to 1 cubic metre and raises the charge for the same
              light carton. Use the divisor selector to compare both conventions. The higher of total volumetric and total gross weight is
              generally retained, with the result rounded according to the carrier&rsquo;s rule.
            </p>
            <div className="cw-callout">
              Planning guide: with a 6,000 divisor, cargo below about 167 kg per cubic metre is normally billed on volume and denser cargo
              on actual weight. The displayed loaded density shows which basis applies and whether improved packing could change the result.
            </div>

            <h2>Dimensional weight: inches and pounds</h2>
            <p>
              Parcel and air quotations outside the metric system may be stated in inches and pounds and referred to as dimensional or DIM
              weight. Multiply length × width × height in inches, then divide by the DIM factor. General air freight uses 166 cubic inches
              per pound, the imperial form of 1:6000. Express and parcel operators often use 139, the imperial form of 1:5000.
            </p>
            <p>
              For a carton measuring 36 × 30 × 20 inches, volume is 21,600 cubic inches. At a factor of 166, DIM weight is
              21,600 ÷ 166 ≈ 130.1 lb, typically rounded to 131 lb. An 80 lb scale weight would therefore be superseded by 131 lb,
              whereas a 150 lb scale weight would remain 150 lb. Pounds are commonly rounded upward to a whole pound.
            </p>
            <p>
              The calculator presents DIM and chargeable weight in pounds alongside kilogram values regardless of the selected entry unit,
              making quotations in either system easier to compare.
            </p>

            <h2>Ocean LCL: revenue tons under W/M pricing</h2>
            <p>
              Less-than-container-load cargo can be assessed under a W/M, or weight-or-measurement, basis. One revenue ton is whichever is
              greater: 1 cubic metre or 1 metric ton. A 2 CBM shipment weighing 1,400 kg therefore uses 2 revenue tons; 2 CBM weighing
              3,100 kg uses 3.1.
            </p>
            <p>
              The ocean LCL crossover is 1,000 kg per cubic metre. Furniture, apparel and many consumer goods are commonly volume-based,
              while stone, tiles, machinery and liquids are more likely to be weight-based. Consolidators may set a minimum charge,
              frequently at one revenue ton, even for a very small parcel.
            </p>
            <p>
              Around 13 to 15 CBM, compare the LCL quotation with a 20-foot container option. A full-container shipment is priced per box
              and is often handled fewer times during the journey.
            </p>

            <h2>Full-container freight: chargeable weight is not applied</h2>
            <p>
              A full-container load is normally priced per container rather than per kilogram or CBM. The key checks are available space and
              usable payload. The{" "}
              <a href="/tools/container-load-calculator/">container loading calculator</a> reviews both. Applicable road limits at either end
              may also restrict a load before the container&rsquo;s rated payload is reached.
            </p>

            <h2>Measure the packed freight, not only the product specification</h2>
            <p>
              Record the outermost packed surface rather than a nominal design size. Carton bulge, pallet wrap and securing materials can
              add volume. Freight terminals may scan the arriving goods and apply measurement rules that round each side upward.
            </p>
            <p>
              For palletised air cargo, the pallet contributes to both volume and gross weight. Its structure and clearances affect height,
              and overhang beyond the footprint should be included. A standard wooden pallet commonly adds about 15 to 25 kg.
            </p>
            <p>
              If origin measurement exceeds the booking data, the final freight invoice may reflect the larger figure. Supplying accurate
              packed dimensions at booking helps limit adjustments.
            </p>
            <p>
              Moving urgent cargo or a part load? Review our <a href="/services/">air and sea freight options</a>, then use the{" "}
              <a href="/contact/">enquiry page</a> to request a quote using the figures from this calculation.
            </p>

            <h2>Key terms used on this page</h2>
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
            <h2 id="cw-faq-h">Frequent CBM and chargeable-weight questions</h2>
            {FAQS.map((f) => (
              <details className="cw-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          {/* -------------------------- related links -------------------------- */}
          <div className="cw-more">
            <a href="/tools/container-load-calculator/">
              <b>Container Load Calculator</b>
              <span>Estimate carton or pallet capacity across 20&prime;, 40&prime;, 40&prime; HC and 45&prime; HC containers.</span>
            </a>
            <a href="/services/">
              <b>Our freight services</b>
              <span>Coordinate air, ocean and road transport alongside customs, storage and final delivery.</span>
            </a>
            <a href="/industries/">
              <b>Industries we serve</b>
              <span>Support for retail, food, agricultural cargo, hospitality supply and e-commerce fulfilment.</span>
            </a>
          </div>
        </div>

      </div>
    </main>
    </>
  );
}