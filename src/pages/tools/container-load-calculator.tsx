import  { useEffect, useMemo, useRef, useState } from "react";
import { breadcrumbs, faqPage, graph, organization, webPage } from "../data/schema";
import { SITE } from "../data/site";
import { useSeo } from "../data/use-seo";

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
/* Data                                                                */
/* ------------------------------------------------------------------ */
type LenUnit = "cm" | "in";
type WtUnit = "kg" | "lb";
type Mode = "cartons" | "pallets";

type Box = {
  key: string;
  name: string;
  short: string;
  iso: string;
  L: number; W: number; H: number; // internal, metres
  doorW: number; doorH: number;    // metres
  tare: number; maxGross: number; payload: number; // kg
  cap: number;                     // m³ (published)
  note: string;
};

const BOXES: Box[] = [
  { key: "20GP", name: "20′ General Purpose", short: "20′ GP", iso: "22G1", L: 5.898, W: 2.352, H: 2.393, doorW: 2.34, doorH: 2.28, tare: 2250, maxGross: 30480, payload: 28230, cap: 33.2,
    note: "Often suits dense consignments, where payload can be reached before all the available floor and cubic space is used." },
  { key: "40GP", name: "40′ General Purpose", short: "40′ GP", iso: "42G1", L: 12.032, W: 2.352, H: 2.393, doorW: 2.34, doorH: 2.28, tare: 3750, maxGross: 30480, payload: 26730, cap: 67.7,
    note: "Provides close to twice the floor length of a 20-foot unit, while its greater tare leaves a lower payload in these specifications." },
  { key: "40HC", name: "40′ High Cube", short: "40′ HC", iso: "45G1", L: 12.032, W: 2.352, H: 2.698, doorW: 2.34, doorH: 2.585, tare: 3940, maxGross: 30480, payload: 26540, cap: 76.3,
    note: "The extra internal height—about 30 cm over a standard 40-foot box—can help with light, stackable cargo." },
  { key: "45HC", name: "45′ High Cube", short: "45′ HC", iso: "L5G1", L: 13.556, W: 2.352, H: 2.698, doorW: 2.34, doorH: 2.585, tare: 4800, maxGross: 32500, payload: 27700, cap: 86.0,
    note: "Adds roughly 13% volume over a 40-foot high cube; check carrier availability and route acceptance before planning around it." },
];

type Pallet = { key: string; label: string; l: number; w: number }; // metres
const PALLETS: Pallet[] = [
  { key: "GMA", label: "GMA 48 × 40 in", l: 1.2192, w: 1.016 },
  { key: "EUR", label: "EUR 1200 × 800 mm", l: 1.2, w: 0.8 },
  { key: "ISO", label: "ISO 1200 × 1000 mm", l: 1.2, w: 1.0 },
  { key: "ASIA", label: "Asia 1100 × 1100 mm", l: 1.1, w: 1.1 },
];

const IN_CM = 2.54;
const LB_KG = 0.45359237;
const EPS = 1e-9;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const fmt = (n: number, d = 0) =>
  n.toLocaleString("en-SG", { minimumFractionDigits: d, maximumFractionDigits: d });
const parse = (s: string) => {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : NaN;
};
const clean = (s: string) => s.replace(/[^0-9.]/g, "").slice(0, 10);
const trim2 = (n: number) => String(Math.round(n * 100) / 100);

/** Six square-to-the-walls orientations; keep the one that fits most. */
function bestCartonFit(box: Box, a: number, b: number, c: number) {
  const perms: [number, number, number][] = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
  let best = { n: 0, along: 0, across: 0, tiers: 0, dims: [a, b, c] as [number, number, number] };
  for (const p of perms) {
    const along = Math.floor(box.L / p[0] + EPS);
    const across = Math.floor(box.W / p[1] + EPS);
    const tiers = Math.floor(box.H / p[2] + EPS);
    const n = along * across * tiers;
    if (n > best.n) best = { n, along, across, tiers, dims: p };
  }
  return best;
}

/** Floor plan: n lengthwise columns + m turned columns across the width. */
function palletPlan(box: Box, p: number, q: number) {
  const lwPer = Math.floor(box.L / p + EPS); // pallet's p along the length, q across
  const tPer = Math.floor(box.L / q + EPS);  // turned: q along the length, p across
  let best = { count: 0, lw: 0, t: 0, lwPer, tPer };
  const maxLw = Math.floor(box.W / q + EPS);
  for (let lw = 0; lw <= maxLw; lw++) {
    const maxT = Math.floor((box.W - lw * q) / p + EPS);
    for (let t = 0; t <= maxT; t++) {
      const count = lw * lwPer + t * tPer;
      if (count > best.count) best = { count, lw, t, lwPer, tPer };
    }
  }
  return best;
}

function planRects(p: number, q: number, plan: ReturnType<typeof palletPlan>) {
  const rects: { x: number; y: number; w: number; h: number }[] = [];
  let y = 0;
  for (let c = 0; c < plan.lw; c++) {
    for (let i = 0; i < plan.lwPer; i++) rects.push({ x: i * p, y, w: p, h: q });
    y += q;
  }
  for (let c = 0; c < plan.t; c++) {
    for (let i = 0; i < plan.tPer; i++) rects.push({ x: i * q, y, w: q, h: p });
    y += p;
  }
  return rects;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */
const FAQS: { q: string; a: string }[] = [
  {
    q: "How many cartons can enter a 20ft container?",
    a: "The answer depends on carton dimensions and gross weight. A 20′ general-purpose container has approximately 5.90 m × 2.35 m × 2.39 m of internal space, roughly 33 cubic metres, and a payload near 28 metric tons. Enter the carton details to compare 20′, 40′, 40′ HC and 45′ HC options and identify the space or payload limit.",
  },
  {
    q: "Which internal measurements apply to a 40ft high-cube container?",
    a: "Typical internal dimensions are about 12.03 m long, 2.35 m wide and 2.70 m high. The doorway is roughly 2.34 m wide by 2.58 m high, and published capacity is around 76 m³. It is approximately 30 cm taller than a standard 40′, often permitting an additional carton tier.",
  },
  {
    q: "What weight can be loaded into a container?",
    a: "The CSC plate supplies the container’s maximum gross and tare figures; payload is the difference. It is typically close to 28 metric tons for a 20′ and 26 to 27 metric tons for a 40′. Applicable road, rail or port limits can be lower, so the tightest limit across the journey should be checked before loading.",
  },
  {
    q: "Which size should be chosen: 20ft or 40ft?",
    a: "A 20′ container suits dense cargo, while a 40′ or 40′ high cube suits light, bulky cargo. Stone, tiles, machinery and liquids may reach payload before space, whereas furniture, packaging and consumer goods may fill the available volume first. Compare the limiting result for each size in this calculator.",
  },
  {
    q: "How reliable is this container load estimate?",
    a: "It is suitable for early planning and equipment selection, not as a loading instruction. It assumes a single item size arranged consistently in a regular block and tests six carton orientations. Pallets, dunnage, bracing, mixed orientations and door-end gaps are not fully modelled, so final loads are often lower.",
  },
  {
    q: "How many pallets fit across the floor of a 40ft container?",
    a: "A standard GMA 48 × 40 in pallet pattern holds 20 on the floor of a 40′ or 40′ HC. EUR 1200 × 800 mm pallets give 25 geometrically, ISO 1200 × 1000 mm pallets give 22, often 20 to 21 in practice, and 1100 × 1100 mm pallets give 20. Switch to Pallets to test another footprint.",
  },
  {
    q: "How many pallets fit in a 20ft container?",
    a: "At a single tier, a 20′ can geometrically hold 11 EUR pallets, 9 GMA 48 × 40 in pallets, 9 ISO 1200 × 1000 mm pallets or 10 square 1100 × 1100 mm pallets. A 10-pallet GMA claim is not possible without overhang because two 48-inch sides require 2.44 m across, while the internal width is 2.35 m.",
  },
  {
    q: "How does a GMA pallet differ from a Euro pallet?",
    a: "A GMA pallet is 48 × 40 inches (1219 × 1016 mm), commonly wooden and four-way accessible. A Euro pallet (EUR or EPAL) is 1200 × 800 mm, stamped and managed through a pooling system. The Euro footprint is narrower, so it can form denser container layouts, while GMA and 1200 × 1000 mm footprints are also widely used by receiving warehouses.",
  },
  {
    q: "Is double-stacking pallets in a container permitted?",
    a: "It is feasible only when the loaded pallets fit under the ceiling and the lower tier can carry the upper tier. Internal height is about 2.39 m in a standard container and 2.69 m in a high cube. Pallets must also pass through a doorway approximately 2.28 m or 2.58 m high, respectively. Crushable cartons, drums and poorly wrapped goods are generally kept to one tier.",
  },
  {
    q: "Why must the door opening be checked before loading?",
    a: "Freight must pass through the doorway before it enters the internal body. The opening is narrower and lower than the interior, particularly on high cubes, so an item may fit geometrically yet remain impossible to load. The calculator warns when the two smaller carton dimensions exceed the selected container’s doorway.",
  },
  {
    q: "Which container weight details need to be reported?",
    a: "Weight reporting depends on the destination's customs and transport-document rules, so confirm local requirements with your broker. Keep packing-list and bill-of-lading figures consistent with the cargo actually loaded. Separately, SOLAS requires the shipper to provide the container's Verified Gross Mass (VGM) to the carrier before vessel loading.",
  },
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cl-root{background:${C.white};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.cl-root *{box-sizing:border-box}
.cl-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cl-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.cl-crumbs{font-size:14px;color:${C.mutedTeal};margin-bottom:22px}
.cl-crumbs a{color:${C.lightMutedTeal};text-decoration:none}
.cl-crumbs a:hover{text-decoration:underline}
.cl-crumbs .sep{margin:0 8px;opacity:.6}
.cl-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;max-width:860px;letter-spacing:-.015em;color:${C.ivory}}
.cl-lede{font-size:18px;max-width:780px;margin:0;color:${C.lightMutedTeal}}
.cl-lede a{color:${C.vanillaCream}}
.cl-card{background:transparent;border:0;border-radius:0}
.cl-calc{margin-top:48px;padding:0}
.cl-opts{display:flex;flex-wrap:wrap;gap:18px 28px;margin-bottom:22px}
.cl-field{display:flex;flex-direction:column;gap:6px}
.cl-lab{font-size:13px;font-weight:600;color:${C.darkTeal}}
.cl-seg{display:inline-flex;border:1px solid ${C.teal};border-radius:9px;overflow:hidden;background:${C.ivory}}
.cl-seg button{appearance:none;border:0;background:transparent;color:${C.darkTeal};font:inherit;font-size:14px;font-weight:600;padding:8px 14px;cursor:pointer;transition:background .15s,color .15s}
.cl-seg button+button{border-left:1px solid ${C.teal}}
.cl-seg button.on{background:${C.darkTeal};color:${C.ivory}}
.cl-seg button:hover:not(.on){background:${C.lightMutedTeal}}
.cl-seg button:focus-visible,.cl-btn:focus-visible,.cl-in:focus-visible,.cl-faq summary:focus-visible,.cl-root a:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.cl-inputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.cl-in{width:100%;height:44px;border:1px solid ${C.mutedTeal};border-radius:8px;background:#fff;padding:0 10px;font:inherit;font-size:15px;color:${C.inkBlack}}
select.cl-in{appearance:auto}
.cl-in:hover{border-color:${C.teal}}
.cl-sum{margin:16px 0 0;font-size:14.5px;color:${C.darkTeal};font-weight:600}
.cl-tools{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:16px}
.cl-btn{appearance:none;font:inherit;font-size:14.5px;font-weight:700;border-radius:9px;padding:10px 16px;cursor:pointer;border:1px solid ${C.darkTeal};background:transparent;color:${C.darkTeal};text-decoration:none;display:inline-block;transition:background .15s,color .15s}
.cl-btn:hover{background:${C.darkTeal};color:${C.ivory}}
.cl-btn.solid{background:${C.chocolateBrown};border-color:${C.chocolateBrown};color:${C.ivory}}
.cl-btn.solid:hover{background:#254d58;border-color:#254d58}
.cl-hint{font-size:13px;color:${C.teal}}
.cl-warn{margin:16px 0 0;padding:12px 16px;border-radius:10px;background:${C.vanillaCream};border:1px solid ${C.almondSilk};color:${C.chocolateBrown};font-size:14.5px;font-weight:600}
.cl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;margin-top:26px;background:${C.lightMutedTeal};border:1px solid ${C.lightMutedTeal};border-radius:10px;overflow:hidden}
.cl-res{background:${C.ivory};padding:24px;display:flex;flex-direction:column}
.cl-res header{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cl-res h3{margin:0;font-size:17px;color:${C.inkBlack}}
.cl-tag{font-size:12.5px;font-weight:700;background:${C.darkTeal};color:${C.ivory};border-radius:6px;padding:2px 8px}
.cl-big{font-size:clamp(30px,3.6vw,40px);font-weight:800;line-height:1.1;margin:10px 0 2px;color:${C.inkBlack};font-variant-numeric:tabular-nums}
.cl-big small{font-size:.38em;font-weight:700;color:${C.teal};margin-left:6px}
.cl-how{margin:4px 0 10px;font-size:14px}
.cl-bind{margin:0 0 10px;font-size:14px;font-weight:700;color:${C.chocolateBrown}}
.cl-list{margin:0;padding:0;list-style:none;font-size:14px;border-top:1px solid ${C.lightMutedTeal}}
.cl-list li{padding:7px 0;border-bottom:1px solid ${C.bone}}
.cl-list li:last-child{border-bottom:0;padding-bottom:0}
.cl-bar{height:8px;background:${C.bone};border-radius:6px;overflow:hidden;margin:8px 0 2px}
.cl-bar i{display:block;height:100%;background:${C.teal}}
.cl-svg{width:100%;height:auto;margin:6px 0 10px;border-radius:6px;display:block}
.cl-note{margin:18px 0 0;font-size:13px;color:${C.teal}}
.cl-body{padding:56px 0 24px}
.cl-prose{max-width:780px}
.cl-prose h2,.cl-sec h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);line-height:1.2;font-weight:400;margin:44px 0 12px;color:${C.inkBlack};letter-spacing:-.01em}
.cl-prose h2:first-child,.cl-sec h2:first-child{margin-top:0}
.cl-prose p,.cl-sec p{margin:0 0 14px;font-size:16px}
.cl-prose a,.cl-sec a{color:${C.chocolateBrown};font-weight:600}
.cl-sec{margin-bottom:48px}
.cl-tw{overflow-x:auto;border:1px solid ${C.lightMutedTeal};border-radius:12px;background:#fff;margin:12px 0}
.cl-tw table{border-collapse:collapse;width:100%;min-width:640px;font-size:14.5px;font-variant-numeric:tabular-nums}
.cl-tw caption{text-align:left;padding:12px 14px;font-weight:700;font-size:14px;color:${C.teal};font-style:italic}
.cl-tw th{background:${C.darkTeal};color:${C.ivory};text-align:left;padding:10px 14px;font-weight:700;font-size:13.5px;white-space:nowrap}
.cl-tw td{padding:10px 14px;border-top:1px solid ${C.bone}}
.cl-tw tbody tr:nth-child(even){background:${C.parchment}}
.cl-tw td:first-child{font-weight:700;color:${C.inkBlack};white-space:nowrap}
.cl-fine{font-size:14px!important;color:${C.teal}}
.cl-pts{margin:14px 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.cl-pts li{background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:14px 16px;font-size:15px}
.cl-pts b{color:${C.darkTeal}}
.cl-faqs{margin-top:56px;max-width:860px}
.cl-faqs h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);font-weight:400;margin:0 0 6px;color:${C.inkBlack}}
.cl-faq{border-bottom:1px solid ${C.almondSilk}}
.cl-faq summary{list-style:none;cursor:pointer;padding:18px 40px 18px 0;font-weight:700;font-size:17px;color:${C.inkBlack};position:relative}
.cl-faq summary::-webkit-details-marker{display:none}
.cl-faq summary::after{content:"+";position:absolute;right:6px;top:14px;font-size:26px;font-weight:400;color:${C.chocolateBrown}}
.cl-faq[open] summary::after{content:"−"}
.cl-faq p{margin:0 0 18px;font-size:16px;max-width:760px}
.cl-more{margin-top:64px;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.cl-more a{display:block;text-decoration:none;color:${C.spaceIndigo};background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:12px;padding:18px 20px;transition:border-color .15s}
.cl-more a:hover{border-color:${C.teal}}
.cl-more b{display:block;color:${C.darkTeal};font-size:17px;margin-bottom:4px}
.cl-more span{font-size:14.5px}
.cl-cta{margin:64px 0 0;background:${C.inkBlack};color:${C.ivory};padding:44px 0}
.cl-cta .cl-wrap{display:flex;flex-wrap:wrap;gap:20px 40px;align-items:center;justify-content:space-between}
.cl-cta h2{font-family:"Sentient",serif;margin:0 0 6px;font-size:clamp(28px,2.6vw,34px);font-weight:400;color:${C.ivory}}
.cl-cta p{margin:0;color:${C.lightMutedTeal};max-width:620px}
.cl-cta .cl-btn{border-color:${C.vanillaCream};color:${C.vanillaCream}}
.cl-cta .cl-btn:hover{background:${C.vanillaCream};color:${C.inkBlack}}
.cl-cta .cl-btn.solid{background:${C.chocolateBrown};border-color:${C.chocolateBrown};color:${C.ivory}}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:860px){.cl-hero{padding-top:120px}.cl-grid{grid-template-columns:1fr}}
@media (max-width:640px){.cl-calc{padding:0}.cl-inputs{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.cl-root *{transition:none!important}}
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
    <div className="cl-field">
      <span className="cl-lab">{props.label}</span>
      <div className="cl-seg" role="radiogroup" aria-label={props.label}>
        {props.options.map((o) => (
          <button key={String(o.v)} type="button" role="radio" aria-checked={o.v === props.value}
            className={o.v === props.value ? "on" : ""} onClick={() => props.onChange(o.v)}>
            {o.t}
          </button>
        ))}
      </div>
    </div>
  );
}

function Num(props: { label: string; value: string; onChange: (v: string) => void; int?: boolean }) {
  return (
    <label className="cl-field">
      <span className="cl-lab">{props.label}</span>
      <input className="cl-in" name={props.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")} id={props.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")} inputMode={props.int ? "numeric" : "decimal"} value={props.value}
        onChange={(e) => props.onChange(props.int ? e.target.value.replace(/[^0-9]/g, "") : e.target.value)} />
    </label>
  );
}

function FloorPlan({ box, p, q, plan }: { box: Box; p: number; q: number; plan: ReturnType<typeof palletPlan> }) {
  const rects = planRects(p, q, plan);
  const s = 100;
  return (
    <svg className="cl-svg" viewBox={`0 0 ${box.L * s} ${box.W * s}`} role="img"
      aria-label={`Floor layout: ${plan.count} pallets in a ${box.name}`} preserveAspectRatio="xMidYMid meet">
      <rect x={0} y={0} width={box.L * s} height={box.W * s} fill={C.bone} stroke={C.darkTeal} strokeWidth={3} />
      {rects.map((r, i) => (
        <rect key={i} x={r.x * s + 1.5} y={r.y * s + 1.5} width={r.w * s - 3} height={r.h * s - 3} rx={3}
          fill={C.mutedTeal} stroke={C.darkTeal} strokeWidth={1.5} />
      ))}
      <text x={box.L * s - 8} y={box.W * s - 8} textAnchor="end" fontSize={20} fill={C.darkTeal} fontWeight={700}>door end →</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function ContainerLoadCalculatorPage() {
  const URL = `${SITE}/tools/container-load-calculator/`;
  const TITLE = "Container Load Calculator: Cartons and Pallets in 20ft-45ft Units | Saudex Global";
  const DESC = "Calculate carton and pallet capacity for 20ft, 40ft, high-cube and 45ft containers by dimensions, weight and pallet footprint.";

  useSeo({
    title: TITLE,
    description: DESC,
    url: URL,
    jsonLd: graph(
      webPage(URL, TITLE, DESC),
      breadcrumbs([["Home", `${SITE}/`], ["Container Load Calculator", URL]]),
      faqPage(FAQS),
      organization(),
    ),
  });

  const [mode, setMode] = useState<Mode>("cartons");
  const [lenUnit, setLenUnit] = useState<LenUnit>("cm");
  const [wtUnit, setWtUnit] = useState<WtUnit>("kg");

  // cartons
  const [cL, setCL] = useState("60");
  const [cW, setCW] = useState("40");
  const [cH, setCH] = useState("40");
  const [cQty, setCQty] = useState("500");
  const [cWt, setCWt] = useState("18");

  // pallets
  const [fp, setFp] = useState("GMA");
  const [pL, setPL] = useState("120");
  const [pW, setPW] = useState("100");
  const [pH, setPH] = useState("150");
  const [pQty, setPQty] = useState("24");
  const [pTiers, setPTiers] = useState("1");
  const [pWt, setPWt] = useState("600");

  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const skipConvert = useRef(false);


  /* read shared state once */
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const g = (k: string) => clean(p.get(k) ?? "");
      if (p.get("m") === "pallets") setMode("pallets");
      // compact formats: c = L x W x H x qty x weight ; p = footprint x height x qty x tiers x weight ; s = custom L x W
      const c = p.get("c");
      if (c) {
        const [a = "", b = "", h = "", q = "", w = ""] = c.split("x").map(clean);
        setCL(a); setCW(b); setCH(h); setCQty(q); setCWt(w);
      }
      const pp = p.get("p");
      if (pp) {
        const [f0 = "", h = "", q = "", t = "", w = ""] = pp.split("x");
        if (["GMA", "EUR", "ISO", "ASIA", "CUSTOM"].includes(f0)) setFp(f0);
        setPH(clean(h)); setPQty(clean(q)); setPWt(clean(w));
        if (["1", "2", "3"].includes(t)) setPTiers(t);
      }
      const s = p.get("s");
      if (s) {
        const [a = "", b = ""] = s.split("x").map(clean);
        setPL(a); setPW(b);
      }
      if (p.get("u") === "in") setLenUnit("in");
      if (p.get("w") === "lb") setWtUnit("lb");
      if (p.get("cl")) setCL(g("cl"));
      if (p.get("cw")) setCW(g("cw"));
      if (p.get("ch")) setCH(g("ch"));
      if (p.get("cq")) setCQty(g("cq"));
      if (p.has("cg")) setCWt(g("cg"));
      const f = p.get("fp");
      if (f && ["GMA", "EUR", "ISO", "ASIA", "CUSTOM"].includes(f)) setFp(f);
      if (p.get("pl")) setPL(g("pl"));
      if (p.get("pw")) setPW(g("pw"));
      if (p.get("ph")) setPH(g("ph"));
      if (p.get("pq")) setPQty(g("pq"));
      const t = p.get("pt");
      if (t && ["1", "2", "3"].includes(t)) setPTiers(t);
      if (p.has("pg")) setPWt(g("pg"));
    } catch {
      /* ignore malformed links */
    }
    skipConvert.current = true;
    setReady(true);
  }, []);

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    // Compact link: only the active mode is written and defaults are left out.
    const p = new URLSearchParams();
    if (mode === "pallets") p.set("m", "pallets");
    if (lenUnit !== "cm") p.set("u", lenUnit);
    if (wtUnit !== "kg") p.set("w", wtUnit);
    if (mode === "cartons") {
      const cs = [cL, cW, cH, cQty, cWt].join("x");
      if (cs !== "60x40x40x500x18") p.set("c", cs);
    } else {
      const ps = [fp, pH, pQty, pTiers, pWt].join("x");
      if (ps !== "GMAx150x24x1x600") p.set("p", ps);
      if (fp === "CUSTOM") p.set("s", `${pL}x${pW}`);
    }
    const qs = p.toString();
    return `${window.location.origin}${window.location.pathname}${qs ? `?${qs}` : ""}`;
  }, [mode, lenUnit, wtUnit, cL, cW, cH, cQty, cWt, fp, pL, pW, pH, pQty, pTiers, pWt]);

  useEffect(() => {
    if (!ready || !shareUrl) return;
    try {
      window.history.replaceState(null, "", shareUrl);
    } catch {
      /* ignore */
    }
  }, [ready, shareUrl]);

  /* ------------------------- unit switching ------------------------ */
  const changeLen = (next: LenUnit) => {
    if (next === lenUnit) return;
    const f = next === "in" ? 1 / IN_CM : IN_CM;
    const conv = (s: string) => (parse(s) > 0 ? trim2(parse(s) * f) : s);
    setCL(conv(cL)); setCW(conv(cW)); setCH(conv(cH));
    setPL(conv(pL)); setPW(conv(pW)); setPH(conv(pH));
    setLenUnit(next);
  };
  const changeWt = (next: WtUnit) => {
    if (next === wtUnit) return;
    const f = next === "lb" ? 1 / LB_KG : LB_KG;
    const conv = (s: string) => (parse(s) > 0 ? trim2(parse(s) * f) : s);
    setCWt(conv(cWt)); setPWt(conv(pWt));
    setWtUnit(next);
  };

  /* --------------------------- calculation -------------------------- */
  const lenM = (s: string) => (lenUnit === "in" ? parse(s) * IN_CM : parse(s)) / 100; // → metres
  const kgOf = (s: string) => (wtUnit === "lb" ? parse(s) * LB_KG : parse(s));
  const toDisp = (m: number) => (lenUnit === "in" ? m * 100 / IN_CM : m * 100);

  const model = useMemo(() => {
    const isC = mode === "cartons";
    let a = NaN, b = NaN, c = NaN, qty = NaN, unitKg = NaN;
    let fpL = NaN, fpW = NaN, tiersReq = 1;

    if (isC) {
      a = lenM(cL); b = lenM(cW); c = lenM(cH);
      qty = Math.floor(parse(cQty)); unitKg = kgOf(cWt);
    } else {
      if (fp === "CUSTOM") { fpL = lenM(pL); fpW = lenM(pW); }
      else { const pr = PALLETS.find((x) => x.key === fp)!; fpL = pr.l; fpW = pr.w; }
      c = lenM(pH);
      qty = Math.floor(parse(pQty)); unitKg = kgOf(pWt); tiersReq = parseInt(pTiers, 10) || 1;
    }
    const dimsOk = isC ? a > 0 && b > 0 && c > 0 : fpL > 0 && fpW > 0 && c > 0;
    const unitVol = isC ? a * b * c : fpL * fpW * c;
    const hasWt = unitKg > 0;
    const hasQty = qty > 0;

    const cards = BOXES.map((box) => {
      if (!dimsOk) return { box, ok: false as const };
      let space = 0, how = "", placed = "", plan: ReturnType<typeof palletPlan> | null = null, tiersUsed = 1, tierNote = "";
      let doorWarn = false;
      if (isC) {
        const f = bestCartonFit(box, a, b, c);
        space = f.n;
        const d = f.dims.map((v) => fmt(toDisp(v), lenUnit === "in" ? 1 : 0).replace(/\.0$/, ""));
        how = `${f.along} along the length × ${f.across} across × ${f.tiers} tier(s)`;
        placed = `with each carton positioned ${d[0]} × ${d[1]} × ${d[2]} ${lenUnit}.`;
        const [s1, s2] = [a, b, c].sort((x, y) => x - y);
        const fitsDoor = (s1 <= box.doorW + EPS && s2 <= box.doorH + EPS) || (s1 <= box.doorH + EPS && s2 <= box.doorW + EPS);
        doorWarn = !fitsDoor;
      } else {
        plan = palletPlan(box, fpL, fpW);
        const maxTiers = Math.floor(box.H / c + EPS);
        tiersUsed = Math.min(tiersReq, maxTiers);
        space = plan.count * tiersUsed;
        how = `${plan.count} floor position(s): ${plan.lw} lengthwise column(s) × ${plan.lwPer} + ${plan.t} turned column(s) × ${plan.tPer}`;
        placed = `${tiersUsed} tier(s) at ${fmt(toDisp(c), 0)} ${lenUnit} loaded height.`;
        if (maxTiers === 0) tierNote = `A loaded height of ${fmt(toDisp(c), 0)} ${lenUnit} exceeds this container’s ${fmt(box.H, 2)} m internal height.`;
        else if (tiersUsed < tiersReq) tierNote = `Only ${tiersUsed} tier(s) fit under the ${fmt(box.H, 2)} m internal height, so the count is based on ${tiersUsed}.`;
      }
      const payloadCap = hasWt ? Math.floor(box.payload / unitKg + EPS) : Infinity;
      const per = Math.min(space, payloadCap);
      const binding: "none" | "space" | "payload" = space === 0 ? "none" : payloadCap < space ? "payload" : "space";
      const loaded = hasWt ? per * unitKg : 0;
      const spaceUsed = (per * unitVol) / (box.L * box.W * box.H);
      const needed = hasQty && per > 0 ? Math.ceil(qty / per) : 0;
      return { box, ok: true as const, space, payloadCap, per, binding, loaded, spaceUsed, needed, how, placed, plan, tiersNote: tierNote, doorWarn };
    });

    const totalCbm = dimsOk && hasQty ? unitVol * qty : 0;
    const totalKg = hasWt && hasQty ? unitKg * qty : 0;
    return { isC, dimsOk, unitVol, hasWt, hasQty, qty, unitKg, cards, totalCbm, totalKg, fpL, fpW, c };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, lenUnit, wtUnit, cL, cW, cH, cQty, cWt, fp, pL, pW, pH, pQty, pTiers, pWt]);

  /* pallets-per-container table (single tier) */
  const palletTable = useMemo(
    () => PALLETS.map((pl) => ({ pl, counts: BOXES.map((b) => palletPlan(b, pl.l, pl.w).count) })),
    []
  );

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const t = document.createElement("textarea");
      t.value = shareUrl;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      document.body.removeChild(t);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const noun = model.isC ? "carton" : "pallet";
  const nouns = model.isC ? "cartons" : "pallets";
  const lbl = lenUnit;
  const wl = wtUnit;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  /* ------------------------------ view ----------------------------- */
  return (
    <main className="cl-root" id="main-content">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="cl-hero">
        <div className="cl-wrap">
          <h1 className="cl-h1">Container Load Planner for Cartons and Pallets</h1>
          <p className="cl-lede">
            Plan carton and pallet capacity for regional ASEAN or worldwide container moves. Compare 20-foot, 40-foot, high-cube and
            45-foot options to see whether space or payload is likely to set the limit. Check unit measurements in the{" "}
            <a href="#container-specifications">container reference</a> and compare GMA, Euro, ISO and common Asian pallet footprints in the{" "}
            <a href="#pallets-per-container">pallet layout table</a>.
          </p>
        </div>
      </section>

      <div className="cl-wrap">
        {/* ------------------------- calculator ------------------------- */}
        <section className="cl-card cl-calc" aria-label="Container load calculator">
          <div className="cl-opts">
            <Seg<Mode> label="Cargo type" value={mode} onChange={setMode}
              options={[{ v: "cartons", t: "Cartons" }, { v: "pallets", t: "Pallets" }]} />
            <Seg<LenUnit> label="Measurement unit" value={lenUnit} onChange={changeLen}
              options={[{ v: "cm", t: "cm" }, { v: "in", t: "inches" }]} />
            <Seg<WtUnit> label="Weight unit" value={wtUnit} onChange={changeWt}
              options={[{ v: "kg", t: "kg" }, { v: "lb", t: "lb" }]} />
          </div>

          {mode === "cartons" ? (
            <div className="cl-inputs">
              <Num label={`Carton length (${lbl})`} value={cL} onChange={(v) => setCL(clean(v))} />
              <Num label={`Carton width (${lbl})`} value={cW} onChange={(v) => setCW(clean(v))} />
              <Num label={`Carton height (${lbl})`} value={cH} onChange={(v) => setCH(clean(v))} />
              <Num label="Quantity" value={cQty} int onChange={(v) => setCQty(clean(v))} />
              <Num label={`Gross weight per carton (${wl})`} value={cWt} onChange={(v) => setCWt(clean(v))} />
            </div>
          ) : (
            <div className="cl-inputs">
              <label className="cl-field">
                <span className="cl-lab">Pallet base size</span>
                <select className="cl-in" name="pallet-footprint" id="pallet-footprint" value={fp} onChange={(e) => setFp(e.target.value)}>
                  {PALLETS.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
                  <option value="CUSTOM">Other size</option>
                </select>
              </label>
              {fp === "CUSTOM" && (
                <>
                  <Num label={`Pallet length (${lbl})`} value={pL} onChange={(v) => setPL(clean(v))} />
                  <Num label={`Pallet width (${lbl})`} value={pW} onChange={(v) => setPW(clean(v))} />
                </>
              )}
              <Num label={`Loaded height incl. pallet (${lbl})`} value={pH} onChange={(v) => setPH(clean(v))} />
              <label className="cl-field">
                <span className="cl-lab">Stacking levels</span>
                <select className="cl-in" name="tiers" id="tiers" value={pTiers} onChange={(e) => setPTiers(e.target.value)}>
                  <option value="1">1 level</option>
                  <option value="2">2 levels</option>
                  <option value="3">3 levels</option>
                </select>
              </label>
              <Num label="Number of pallets" value={pQty} int onChange={(v) => setPQty(clean(v))} />
              <Num label={`Gross weight per pallet (${wl})`} value={pWt} onChange={(v) => setPWt(clean(v))} />
            </div>
          )}

          <p className="cl-sum" aria-live="polite">
            {model.dimsOk
              ? `Each ${noun} is ${fmt(model.unitVol, 3)} CBM${model.hasQty ? ` · total shipment ${fmt(model.totalCbm, 2)} CBM` : ""}${
                  model.totalKg > 0 ? ` and ${fmt(model.totalKg, 0)} kg gross` : ""
                }.`
              : `Enter the ${noun} dimensions to see how many will fit.`}
          </p>

          <div className="cl-tools">
            <button type="button" className="cl-btn" onClick={copyLink}>{copied ? "Link copied" : "Copy calculation link"}</button>
            <span className="cl-hint">The link retains the same {noun} details and calculation.</span>
            <span className="sr" role="status" aria-live="polite">{copied ? "Calculation link copied to clipboard" : ""}</span>
          </div>

          {/* ---------------------------- results ---------------------------- */}
          {model.dimsOk && (
            <div className="cl-grid">
              {model.cards.map((r) => {
                if (!r.ok) return null;
                const { box } = r;
                const dash = r.space === 0;
                return (
                  <article className="cl-res" key={box.key}>
                    <header>
                      <h3>{box.name}</h3>
                      <span className="cl-tag">{box.key}</span>
                    </header>
                    <div className="cl-big">
                      {dash ? "0" : fmt(r.per)}
                      <small>{nouns} per container</small>
                    </div>
                    {dash ? (
                      <p className="cl-how">
                        {model.isC ? "This carton cannot fit within the container in any tested orientation." : "This pallet size cannot fit within the container."}
                      </p>
                    ) : (
                      <p className="cl-how">{r.how}, {r.placed}</p>
                    )}
                    {r.tiersNote && <p className="cl-how" style={{ color: C.chocolateBrown, fontWeight: 600 }}>{r.tiersNote}</p>}
                    {!dash && (
                      <p className="cl-bind">
                        {r.binding === "payload"
                          ? "Payload is the limiting factor: the weight limit arrives before usable space is filled."
                          : model.hasWt
                          ? "Volume is the limiting factor: usable space fills before payload is reached."
                          : "Volume is the limit here. Add cargo weight to compare payload."}
                      </p>
                    )}
                    {!model.isC && r.plan && !dash && <FloorPlan box={box} p={model.fpL} q={model.fpW} plan={r.plan} />}
                    {r.doorWarn && (
                      <p className="cl-how" style={{ color: C.chocolateBrown, fontWeight: 600 }}>
                        Check the doors: the two smallest sides exceed the {fmt(box.doorW, 2)} × {fmt(box.doorH, 2)} m door opening.
                      </p>
                    )}
                    {!dash && (
                      <ul className="cl-list">
                        <li>
                          By space: {fmt(r.space)} · by payload: {model.hasWt ? fmt(r.payloadCap) : "not checked"}
                        </li>
                        <li>
                          {model.hasWt
                            ? `Load weight ${fmt(r.loaded)} kg of ${fmt(box.payload)} kg payload (${fmt((r.loaded / box.payload) * 100, 1)}%)`
                            : `Payload ${fmt(box.payload)} kg (no weight entered)`}
                        </li>
                        <li>
                          Volume used: {fmt(r.spaceUsed * 100, 1)}% of {fmt(box.cap, 1)} m³
                          <div className="cl-bar" aria-hidden="true"><i style={{ width: `${Math.min(100, r.spaceUsed * 100)}%` }} /></div>
                        </li>
                        {model.hasQty && (
                          <li>
                            <b>{fmt(r.needed)} container(s)</b> for {fmt(model.qty)} {nouns}
                          </li>
                        )}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <p className="cl-note">
            This is a planning estimate based on one {noun} size in a regular block
            {model.isC ? ", testing six orientations" : ", comparing lengthwise and turned pallet columns"}. Protective materials, bracing and mixed arrangements are not fully modelled
            {model.isC ? "; for palletised cargo, select Pallets above" : ""}. Carrier terms and the exact equipment supplied determine the actual load.
          </p>
        </section>

        {/* ---------------------------- tables ---------------------------- */}
        <div className="cl-body">
          <section className="cl-sec" id="pallets-per-container">
            <h2>Pallet capacity in 20ft, 40ft and 45ft units</h2>
            <p>
              These figures list single-tier floor positions for familiar pallet bases, using the most effective combination of
              lengthwise and turned columns. The floor geometry alone is considered; double-stacking is possible only where two loaded
              pallets fit below the internal roof and the lower tier can carry the upper tier.
            </p>
            <div className="cl-tw">
              <table>
                <caption>Single-tier pallet floor capacity by base size and container</caption>
                <thead>
                  <tr>
                    <th scope="col">Pallet</th>
                    {BOXES.map((b) => <th scope="col" key={b.key}>{b.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {palletTable.map(({ pl, counts }) => (
                    <tr key={pl.key}>
                      <td>{pl.label}</td>
                      {counts.map((n, i) => <td key={i}>{n}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cl-fine">
              The table reflects geometric maximums from the internal floor measurements below. Tight clearances—such as 32 mm for an ISO
              1200 × 1000 mm pallet in a 40′—leave little allowance for wrap or loading variation, so planning should allow a margin.
              Receiving facilities and racking may also require a particular pallet base.
            </p>
          </section>

          <section className="cl-sec" id="container-specifications">
            <h2>Container specifications</h2>
            <p>Reference internal measurements, doorway sizes, tare, payload and capacity for the four dry-container types in this tool.</p>
            <div className="cl-tw">
              <table>
                <caption>Dry container internal dimensions, door openings, tare, payload and cubic capacity</caption>
                <thead>
                  <tr>
                    <th scope="col">Container</th><th scope="col">ISO type</th><th scope="col">Internal L × W × H (m)</th>
                    <th scope="col">Door opening W × H (m)</th><th scope="col">Tare (kg)</th><th scope="col">Max gross (kg)</th>
                    <th scope="col">Payload (kg)</th><th scope="col">Capacity (m³)</th>
                  </tr>
                </thead>
                <tbody>
                  {BOXES.map((b) => (
                    <tr key={b.key}>
                      <td>{b.name}</td>
                      <td>{b.iso}</td>
                      <td>{fmt(b.L, 3)} × {fmt(b.W, 3)} × {fmt(b.H, 3)}</td>
                      <td>{fmt(b.doorW, 2)} × {fmt(b.doorH, 3).replace(/0$/, "")}</td>
                      <td>{fmt(b.tare)}</td>
                      <td>{fmt(b.maxGross)}</td>
                      <td>{fmt(b.payload)}</td>
                      <td>{fmt(b.cap, 1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="cl-pts">
              {BOXES.map((b) => (
                <li key={b.key}><b>{b.key}</b> — {b.note}</li>
              ))}
            </ul>
            <p className="cl-fine">
              The figures follow the ISO 668 series 1 framework and typical carrier specifications. Internal size, tare and payload vary
              by build, manufacturer and operator; the values for a specific unit appear on its CSC safety-approval plate. Payload is
              calculated here as maximum gross weight minus the tare shown. Local road or rail limits can be lower than that figure.
              Confirm the exact equipment with the operator before booking.
            </p>
          </section>

          <div className="cl-prose">
            <p>
              Enter one carton size, shipment quantity and weight per carton, or switch to pallet mode and choose a base size. The
              calculator compares estimated carton or pallet capacity across 20′, 40′, 40′ high-cube and 45′ high-cube units, illustrates
              pallet floor placement and identifies the volume or payload constraint. It is based on typical published dimensions; carrier
              terms and the exact unit supplied still determine the final arrangement.
            </p>

            <h2>Dense freight reaches payload; light freight reaches volume</h2>
            <p>
              A 20′ container offers about 33 cubic metres and roughly 28 metric tons of payload. Cargo denser than approximately
              850 kg per cubic metre can reach weight limits before the floor, walls or roof are fully used. Stone, tiles, machinery,
              fasteners and liquids commonly follow this pattern.
            </p>
            <p>
              Dense freight therefore often uses 20′ units, while light, bulky freight can benefit from 40′ or high-cube units.
              Furniture, apparel, plastics, packaging and consumer goods commonly fill space before payload. A high cube can add another
              carton tier compared with a standard 40′, while a 45′ high cube offers about 13% additional volume.
            </p>

            <h2>Ways to improve container utilisation</h2>
            <p>
              Minor packaging changes can have a large combined effect. A carton footprint that divides evenly across the 2.35 m internal
              width leaves less unusable space than a footprint that leaves a wide strip near the wall. A centimetre or two of height
              reduction may also create another tier. Test several sizes before approving the pack.
            </p>
            <p>
              For an incomplete container, compare LCL consolidation. It is commonly assessed in revenue tons and may become relevant around
              13 to 15 cubic metres. Calculate the shipment’s CBM and revenue tons with the{" "}
              <a href="/tools/chargeable-weight-calculator/">chargeable weight calculator</a>, then compare FCL and LCL quotations.
            </p>

            <h2>Payload, tare and operating weight limits</h2>
            <p>
              Payload is the maximum gross weight minus tare, the weight of the empty container. Both values are marked on the unit&rsquo;s CSC
              plate and vary between units. The table presents typical published values, not the limit assigned to every individual box.
            </p>
            <p>
              The container plate may not be the tightest constraint. Road, rail and port rules at the origin or destination may be lower.
              Certain routes require specialised permits or chassis arrangements. Planning should use the lowest applicable limit across
              the complete journey.
            </p>
            <p>
              Verified Gross Mass is also required for ocean transport. Under SOLAS, the shipper declares VGM—cargo, dunnage and container
              tare combined—before vessel loading. Add the estimated load weight to the relevant tare for a working VGM estimate.
            </p>

            <h2>Planning pallet layouts in containers</h2>
            <p>
              A container is 2.35 m wide internally. This accommodates two 40-inch pallet sides or two 1,000 mm sides, but not two 48-inch
              or two 1,200 mm sides without overlap. Layouts therefore combine lengthwise and turned columns: a 20′ can hold 11 Euro pallets
              or 9 GMA pallets; a 40′ or 40′ HC can hold 25 Euro or 20 GMA; and a 45′ HC can hold 27 Euro or 24 GMA. The table above lists
              every preset footprint.
            </p>
            <p>
              These values assume zero clearance. Very tight layouts—22 ISO 1200 × 1000 mm pallets leave only 32 mm in one 40′ orientation—
              may lose a position to stretch wrap, deck damage or loading tolerances. Confirm stacking practice at the loading point and
              allow a safety margin for a critical shipment.
            </p>
            <p>
              Double stacking doubles the count only where two loaded pallets fit under the ceiling: 2.39 m in a standard container, 2.69 m
              in a high cube. Two 1.20 m pallets fit in a high cube but not in a standard 40′, which is the main reason palletised consumer
              goods ship in high cubes. The lower pallets must also support the upper ones, so the cartons set the stacking limit, not the
              container.
            </p>

            <h2>How this loading estimate works</h2>
            <p>
              In carton mode, the calculator tests all six rectangular orientations aligned square to the container walls and retains the
              arrangement producing the highest count. Each orientation divides internal length, width and height by the matching carton
              side, rounds every result down to a whole value and multiplies the totals.
            </p>
            <p>
              The output is a regular block with cartons in a consistent orientation. It does not model alternating rows, pallets, dunnage,
              airbags, bulkheads or lashing, and it is not a full 3D bin-packing engine. Practical loads are often several percent below
              the geometric count after securing space and irregular door-end rows are allowed for.
            </p>
            <p>
              Weight creates a separate limit: payload divided by the weight of one carton or pallet. The lower of the volume and weight
              limits determines the usable capacity, and each container card identifies the controlling factor.
            </p>
            <p>
              Pallet mode evaluates the floor plan. It divides internal width into possible columns, tests combinations of lengthwise and
              turned positions, fills each column along the length and retains the highest floor count. Loaded height is then checked
              against container clearance for the selected tiers, and pallet weight is compared with payload.
            </p>
            <p>
              Ready to arrange a container? Explore our <a href="/services/">freight services</a> or{" "}
              <a href="/contact/">request a quote</a>. If the cargo is insufficient for FCL, compare LCL revenue-ton pricing using the{" "}
              <a href="/tools/chargeable-weight-calculator/">CBM and chargeable-weight calculator</a>.
            </p>
          </div>

          {/* ------------------------------ FAQ ------------------------------ */}
          <section className="cl-faqs" aria-labelledby="cl-faq-h">
            <h2 id="cl-faq-h">Frequently asked container-loading questions</h2>
            {FAQS.map((f) => (
              <details className="cl-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <div className="cl-more">
            <a href="/tools/chargeable-weight-calculator/">
              <b>CBM &amp; Chargeable Weight Calculator</b>
              <span>Review shipment CBM, air volumetric and DIM weight, LCL revenue tons and the final chargeable-weight basis.</span>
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
  );
}