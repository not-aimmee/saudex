import  { useEffect, useMemo, useRef, useState } from "react";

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
  ivory: "#FFFFFF",
  almondSilk: "#c9ada7",
  chocolateBrown: "#9D4810",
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
    note: "The workhorse for dense cargo. It usually reaches its weight limit long before it fills up." },
  { key: "40GP", name: "40′ General Purpose", short: "40′ GP", iso: "42G1", L: 12.032, W: 2.352, H: 2.393, doorW: 2.34, doorH: 2.28, tare: 3750, maxGross: 30480, payload: 26730, cap: 67.7,
    note: "Twice the floor of a 20′, but a slightly lower payload because the box itself weighs more." },
  { key: "40HC", name: "40′ High Cube", short: "40′ HC", iso: "45G1", L: 12.032, W: 2.352, H: 2.698, doorW: 2.34, doorH: 2.585, tare: 3940, maxGross: 30480, payload: 26540, cap: 76.3,
    note: "About 30 cm more internal height, often enough for one extra tier of light, bulky cartons." },
  { key: "45HC", name: "45′ High Cube", short: "45′ HC", iso: "L5G1", L: 13.556, W: 2.352, H: 2.698, doorW: 2.34, doorH: 2.585, tare: 4800, maxGross: 32500, payload: 27700, cap: 86.0,
    note: "Around 13% more cube than a 40′ HC. Supply is thinner and some inland routings restrict it." },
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
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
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
    q: "How many cartons fit in a 20ft container?",
    a: "That depends on the carton's size and weight. A 20′ general purpose container is roughly 5.90 m × 2.35 m × 2.39 m inside, about 33 cubic metres, with a payload close to 28 metric tons. Type your carton dimensions into the calculator to get an estimate for a 20′, 40′, 40′ HC and 45′ HC, and to see whether space or weight runs out first.",
  },
  {
    q: "What are the internal dimensions of a 40ft high cube container?",
    a: "Roughly 12.03 m long, 2.35 m wide and 2.70 m high inside, with a door opening near 2.34 m wide and 2.58 m high and a capacity around 76 m³. That is about 30 cm more height than a standard 40′, which can mean one extra tier of cartons. The specifications table above lists all four sizes.",
  },
  {
    q: "What is the maximum weight I can load into a container?",
    a: "On paper, the payload on the container's CSC plate: maximum gross weight minus tare, typically about 28 metric tons for a 20′ and 26 to 27 for a 40′. In practice, road weight limits at origin and destination usually cap the load well below that, so check the legal limit for the trucking leg before you plan to load to the plate.",
  },
  {
    q: "Should I use a 20ft or a 40ft container?",
    a: "Choose a 20′ for dense cargo and a 40′ or 40′ high cube for light, bulky cargo. Stone, tiles, machinery and liquids tend to hit the weight limit, and two 20′ boxes carry more total weight than one 40′. Light, bulky goods hit the space limit first, so a 40′ or 40′ HC moves far more per container. The calculator shows which limit you reach in every size side by side.",
  },
  {
    q: "How accurate is this container load estimate?",
    a: "Accurate enough for planning and choosing equipment, but it is not a loading instruction. It assumes a single carton size stacked the same way up in a regular block, using the best of the six possible orientations. Pallets, dunnage, bracing, mixed orientations and uneven rows at the door are left out, so a real stuffing plan usually lands a few percent lower.",
  },
  {
    q: "How many pallets fit in a 40ft container?",
    a: "With standard GMA 48 × 40 in pallets, 20 on the floor of a 40′ or 40′ HC: a column of 11 turned pallets (40 in along the container) beside a column of 9 lengthwise, using 2.24 m of the 2.35 m width. Euro 1200 × 800 mm pallets give 25 (15 turned beside 10 lengthwise), ISO 1200 × 1000 mm pallets give 22 on paper and often 20 to 21 in practice, and 1100 × 1100 mm pallets give 20. Switch the calculator to Pallets to see the layout for your own footprint.",
  },
  {
    q: "How many pallets fit in a 20ft container?",
    a: "11 Euro pallets (7 turned beside 4 lengthwise), 9 GMA 48 × 40 in pallets (5 turned beside 4 lengthwise), 9 ISO 1200 × 1000 mm pallets, or 10 of the 1100 × 1100 mm square pallets, all single stacked. People often quote 10 GMA pallets, but two turned 48-inch sides need 2.44 m across and the container is only 2.35 m wide, so the tenth position does not exist without overhang.",
  },
  {
    q: "What is the difference between a GMA pallet and a Euro pallet?",
    a: "A GMA pallet is the North American grocery standard at 48 × 40 inches (1219 × 1016 mm), usually wooden with four-way entry. A Euro pallet (EUR or EPAL) is 1200 × 800 mm, stamped and licensed, and built for European trucks and racking. Euro pallets are narrower, so more fit across a container, but US receivers, racking and forklifts are set up for 48 × 40. Cargo bound for a US distribution centre is normally palletised on GMA or 1200 × 1000 mm footprints.",
  },
  {
    q: "Can I double-stack pallets in a container?",
    a: "Only if two loaded pallets fit under the ceiling and the lower one can carry the upper one. Internal height is about 2.39 m in a standard box and 2.69 m in a high cube, so two 1.20 m pallets fit a high cube with a little room to spare and do not fit a standard container. The forklift must also get each pallet through the door, which is 2.28 m high on a standard box and 2.58 m on a high cube. Crushable cartons, drums and loosely wrapped goods usually ship single stacked.",
  },
  {
    q: "Why does the door opening matter if the carton fits inside?",
    a: "Because the cargo has to get through the doors first. The opening is slightly narrower and noticeably lower than the inside of the box, particularly on a high cube, so an oversized or non-stackable item can fit the interior and still not pass the doorway. The calculator warns you when a carton's two smallest dimensions exceed the door opening.",
  },
  {
    q: "Do I need to declare the container weight to customs?",
    a: "Not as a separate figure. Customs entries depend on the goods, their classification and their value, although the gross weights on your packing list and bill of lading should match what was loaded. Separately, SOLAS requires a Verified Gross Mass (VGM) declaration to the carrier before the container is loaded on a vessel. We can walk you through the VGM step as part of your booking.",
  },
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.cl-root{background:${C.parchment};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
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
.cl-btn.solid:hover{background:#7f3a0c;border-color:#7f3a0c}
.cl-hint{font-size:13px;color:${C.teal}}
.cl-warn{margin:16px 0 0;padding:12px 16px;border-radius:10px;background:${C.vanillaCream};border:1px solid ${C.almondSilk};color:${C.chocolateBrown};font-size:14.5px;font-weight:600}
.cl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;margin-top:26px;background:${C.lightMutedTeal};border:1px solid ${C.lightMutedTeal};border-radius:10px;overflow:hidden}
.cl-res{background:${C.parchment};padding:24px;display:flex;flex-direction:column}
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
      <text x={box.L * s - 8} y={box.W * s - 8} textAnchor="end" fontSize={20} fill={C.darkTeal} fontWeight={700}>doors →</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function ContainerLoadCalculatorPage() {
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

  useEffect(() => {
    document.title = "Container Load Calculator: Cartons & Pallets per 20ft, 40ft | Saudex Global";
  }, []);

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
        placed = `with each carton placed ${d[0]} × ${d[1]} × ${d[2]} ${lenUnit}.`;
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
        if (maxTiers === 0) tierNote = `A loaded height of ${fmt(toDisp(c), 0)} ${lenUnit} is taller than this container's ${fmt(box.H, 2)} m inside.`;
        else if (tiersUsed < tiersReq) tierNote = `Only ${tiersUsed} tier(s) clear the ${fmt(box.H, 2)} m internal height, so the count uses ${tiersUsed}.`;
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
          <h1 className="cl-h1">Container Load Calculator</h1>
          <p className="cl-lede">
            Check how many of your cartons or pallets fit in a 20′, 40′, 40′ high cube or 45′ high cube container, how many containers the
            order needs, and whether space or payload runs out first. Internal dimensions, door openings and payloads are in the{" "}
            <a href="#container-specifications">container specifications table</a>; standard pallet counts are in the{" "}
            <a href="#pallets-per-container">pallets-per-container table</a>.
          </p>
        </div>
      </section>

      <div className="cl-wrap">
        {/* ------------------------- calculator ------------------------- */}
        <section className="cl-card cl-calc" aria-label="Container load calculator">
          <div className="cl-opts">
            <Seg<Mode> label="Load type" value={mode} onChange={setMode}
              options={[{ v: "cartons", t: "Cartons" }, { v: "pallets", t: "Pallets" }]} />
            <Seg<LenUnit> label="Dimensions" value={lenUnit} onChange={changeLen}
              options={[{ v: "cm", t: "cm" }, { v: "in", t: "inches" }]} />
            <Seg<WtUnit> label="Weight" value={wtUnit} onChange={changeWt}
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
                <span className="cl-lab">Pallet footprint</span>
                <select className="cl-in" name="pallet-footprint" id="pallet-footprint" value={fp} onChange={(e) => setFp(e.target.value)}>
                  {PALLETS.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
                  <option value="CUSTOM">Custom size</option>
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
                <span className="cl-lab">Tiers (stacked high)</span>
                <select className="cl-in" name="tiers" id="tiers" value={pTiers} onChange={(e) => setPTiers(e.target.value)}>
                  <option value="1">1 (single stacked)</option>
                  <option value="2">2 (double stacked)</option>
                  <option value="3">3</option>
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
              : `Enter the ${noun} dimensions to see how many fit.`}
          </p>

          <div className="cl-tools">
            <button type="button" className="cl-btn" onClick={copyLink}>{copied ? "Link copied" : "Copy shareable link"}</button>
            <span className="cl-hint">Anyone who opens the link sees the same {noun} and results.</span>
            <span className="sr" role="status" aria-live="polite">{copied ? "Shareable link copied to clipboard" : ""}</span>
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
                        {model.isC ? "This carton does not fit inside the container in any orientation." : "These pallets do not fit this container."}
                      </p>
                    ) : (
                      <p className="cl-how">{r.how}, {r.placed}</p>
                    )}
                    {r.tiersNote && <p className="cl-how" style={{ color: C.chocolateBrown, fontWeight: 600 }}>{r.tiersNote}</p>}
                    {!dash && (
                      <p className="cl-bind">
                        {r.binding === "payload"
                          ? "Payload limit binds first: the container reaches its weight limit before it fills up."
                          : model.hasWt
                          ? "Space limit binds first: the container fills up before the payload does."
                          : "Space limit applies. Add a weight to check the payload as well."}
                      </p>
                    )}
                    {!model.isC && r.plan && !dash && <FloorPlan box={box} p={model.fpL} q={model.fpW} plan={r.plan} />}
                    {r.doorWarn && (
                      <p className="cl-how" style={{ color: C.chocolateBrown, fontWeight: 600 }}>
                        Check the doors: the two smallest sides are larger than the {fmt(box.doorW, 2)} × {fmt(box.doorH, 2)} m door opening.
                      </p>
                    )}
                    {!dash && (
                      <ul className="cl-list">
                        <li>
                          Space allows {fmt(r.space)} · payload allows {model.hasWt ? fmt(r.payloadCap) : "not checked"}
                        </li>
                        <li>
                          {model.hasWt
                            ? `Loaded weight ${fmt(r.loaded)} kg of ${fmt(box.payload)} kg payload (${fmt((r.loaded / box.payload) * 100, 1)}%)`
                            : `Payload ${fmt(box.payload)} kg (no weight entered)`}
                        </li>
                        <li>
                          Space used {fmt(r.spaceUsed * 100, 1)}% of {fmt(box.cap, 1)} m³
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
            Planning estimate: one {noun} size, stacked the same way up in a regular block
            {model.isC ? ", using the best of six orientations" : ", using the best split of lengthwise and turned columns"}. Dunnage, bracing and mixed orientations are not modelled
            {model.isC ? "; for palletised cargo switch to Pallets above" : ""}. The carrier&rsquo;s tariff and the equipment supplied decide the real load.
          </p>
        </section>

        {/* ---------------------------- tables ---------------------------- */}
        <div className="cl-body">
          <section className="cl-sec" id="pallets-per-container">
            <h2>How many pallets fit in a 20ft, 40ft and 45ft container</h2>
            <p>
              These are the floor positions for the common pallet footprints: single stacked, using the best split of lengthwise and turned
              columns, with no weight cap. Double stacking doubles the figure where two loaded pallets clear the internal height.
            </p>
            <div className="cl-tw">
              <table>
                <caption>Pallets per container by footprint and container size, single tier</caption>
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
              These are geometric maximums on the internal floor shown in the specifications table below. Where slack is only a few
              centimetres (ISO 1200 × 1000 in a 40′ leaves 32 mm), expect to load one fewer in practice. US receivers and racking are built
              around the GMA 48 × 40 in footprint.
            </p>
          </section>

          <section className="cl-sec" id="container-specifications">
            <h2>Container specifications</h2>
            <p>Typical internal dimensions, door openings, tare, payload and capacity for the four dry container types the calculator covers.</p>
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
              Figures follow the ISO 668 series 1 container standard and typical values published by major carriers. Internal size, tare and
              payload differ by build year, manufacturer and carrier; the binding numbers for any one unit are stamped on its CSC
              safety-approval plate. Payload here is maximum gross weight minus the tare shown, and road weight limits at either end often
              cap the usable payload well below it. Confirm against your carrier&rsquo;s equipment guide before booking.
            </p>
          </section>

          <div className="cl-prose">
            <p>
              Enter one carton size, the quantity and the weight per carton, or switch to pallets and choose a footprint. The calculator
              estimates how many cartons or pallets fit in a 20′, 40′, 40′ high cube and 45′ high cube, draws the floor layout for pallets
              and tells you whether space or payload runs out first. It is a planning estimate built on published internal dimensions; the
              carrier&rsquo;s tariff and the equipment actually supplied decide the real load.
            </p>

            <h2>Heavy cargo fills the payload, light cargo fills the space</h2>
            <p>
              A 20′ container holds about 33 cubic metres and carries close to 28 metric tons. Anything denser than roughly 850 kg per cubic
              metre hits the weight limit before it fills the box, which is why stone, tiles, machinery, fasteners, canned food and liquids
              often fill a 20′ only halfway up the walls.
            </p>
            <p>
              So heavy cargo goes into 20′ boxes and light, bulky cargo goes into 40′ high cubes. You pay per container either way, so you
              want the limit you reach to be the one you are paying for. Furniture, apparel, plastics, packaging and most consumer goods run
              out of space first. Moving from a standard 40′ to a 40′ high cube often adds another tier of cartons for a modest price
              difference, and a 45′ high cube adds about 13% more volume again.
            </p>

            <h2>Getting more into the box</h2>
            <p>
              Small carton changes add up. A carton whose footprint divides neatly into the 2.35 m internal width wastes far less floor than
              one that leaves a 30 cm strip along the wall, and trimming a centimetre off the height can add a whole tier. Test a couple of
              carton sizes in the calculator before you finalise packaging; it is the cheapest saving an importer has.
            </p>
            <p>
              If you will not fill a whole container, LCL consolidation prices by revenue ton instead, with the crossover usually around 13
              to 15 cubic metres. Work out your CBM and revenue tons with the{" "}
              <a href="/tools/chargeable-weight-calculator">chargeable weight calculator</a>, then compare the two prices.
            </p>

            <h2>Payload, tare and the weight limits that really apply</h2>
            <p>
              Payload is a container&rsquo;s maximum gross weight minus its tare, the weight of the empty box. Both figures are stamped on
              the CSC plate on the door and differ from unit to unit. Read the table as typical published values, not the limit for your
              specific container.
            </p>
            <p>
              In practice the container&rsquo;s own payload is rarely the constraint. Road limits at origin and destination usually bite
              first. On US interstates the federal gross vehicle weight limit often means a standard chassis and tractor can legally move
              only part of a container&rsquo;s rated payload without an overweight permit or a specialised chassis, and ports, rail ramps and
              some inland corridors set caps of their own. Plan around the tightest leg of the route, not the plate.
            </p>
            <p>
              Verified Gross Mass (VGM) applies as well. Under SOLAS the shipper must declare the VGM (cargo, dunnage and tare together)
              before the container can go on a vessel. Add the calculator&rsquo;s loaded weight to the tare in the table for a working VGM
              estimate.
            </p>

            <h2>How many pallets fit in a container</h2>
            <p>
              The inside of a container is 2.35 m wide. That takes two 40-inch pallet sides (2.03 m) or two 1,000 mm sides (2.00 m), but not
              two 48-inch or two 1,200 mm sides, so the count depends on which way the pallets face. The usual plan pairs one set of
              lengthwise columns with one set of turned columns: a 20′ takes 11 Euro pallets (7 turned beside 4 lengthwise) or 9 GMA pallets
              (5 turned beside 4 lengthwise); a 40′ or 40′ HC takes 25 Euro or 20 GMA; a 45′ HC takes 27 Euro or 24 GMA. The table above
              lists every preset.
            </p>
            <p>
              Those figures are the geometric maximum with zero clearance. Where slack is under a few centimetres (22 ISO 1200 × 1000
              pallets in a 40′ leave 32 mm lengthwise), expect to lose one to overhanging stretch wrap, a bent deck board or a loader who
              cannot square the last row. For a tight plan, count on the figure minus one and ask the loading point how they stack.
            </p>
            <p>
              Double stacking doubles the count only where two loaded pallets clear the ceiling: 2.39 m in a standard box, 2.69 m in a high
              cube. Two 1.20 m pallets fit a high cube but not a standard 40′, which is the main reason palletised consumer goods ship in
              high cubes. The lower pallets must also carry the upper ones, so the cartons set the stacking limit, not the container.
            </p>

            <h2>How the estimate is calculated</h2>
            <p>
              For cartons, the calculator tries all six ways a rectangular box can sit square to the container walls and keeps the one that
              fits the most. For each, it divides the internal length, width and height by the matching carton side, rounds each result down
              to a whole number and multiplies the three together.
            </p>
            <p>
              The result is a floor-loaded block with every carton the same way up. It does not mix orientations, turn end rows, or allow for
              pallets, dunnage, airbags, bulkheads or lashing, and it is deliberately not a 3D bin-packing solver. Real stuffing plans
              usually come in a few percent below the geometric number once bracing and uneven last rows are counted, and occasionally above
              it when a loader mixes orientations at the door end.
            </p>
            <p>
              Weight is a separate cap: the container&rsquo;s payload divided by the weight of one carton. The lower of the two caps is what
              the container can really take, and each result card says which one applies.
            </p>
            <p>
              Pallet mode works from the floor plan. It splits the internal width into columns, tries every mix of lengthwise and turned
              columns, fills each column along the length and keeps the plan with the most positions. The loaded height is then checked
              against the internal height for the tiers you asked for, and the weight per pallet, if you entered one, is checked against the
              payload.
            </p>
            <p>
              Filling a container? See our <a href="/services/">freight services</a> or{" "}
              <a href="/contact/">ask for a quote</a>. Not enough cargo to fill one? LCL consolidation prices per revenue ton; work yours out
              with the <a href="/tools/chargeable-weight-calculator">chargeable weight and CBM calculator</a>.
            </p>
          </div>

          {/* ------------------------------ FAQ ------------------------------ */}
          <section className="cl-faqs" aria-labelledby="cl-faq-h">
            <h2 id="cl-faq-h">Container loading questions</h2>
            {FAQS.map((f) => (
              <details className="cl-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <div className="cl-more">
            <a href="/tools/chargeable-weight-calculator">
              <b>CBM &amp; Chargeable Weight Calculator</b>
              <span>Total CBM, air volumetric and DIM weight, LCL revenue tons and chargeable weight.</span>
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
      </div>
    </main>
  );
}