import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";

/**
 * Request a Quote — Saudex Global
 * Route: /request-quote/ (or wherever you mount it)
 *
 * - One file, React + TypeScript, no extra packages. EmailJS is called through its REST API
 *   with fetch(), so you do not need to install @emailjs/browser.
 * - Fill in EMAILJS below when your service and template are ready. Until then the form
 *   validates normally and shows a friendly "not configured yet" message on submit.
 * - If your Content Security Policy restricts fetch, add https://api.emailjs.com to connect-src.
 */

/* ------------------------------------------------------------------ */
/* EmailJS settings: paste your public IDs here                        */
/* ------------------------------------------------------------------ */
const EMAILJS = {
  serviceId: "", // e.g. "service_xxxxxxx"
  templateId: "", // e.g. "template_xxxxxxx"
  publicKey: "", // Account > General > Public Key
};

/**
 * Template variables sent to EmailJS. Use these names in your template, e.g. {{from_name}}:
 * from_name, company, reply_to, phone, origin, destination, service, cargo_types,
 * quantity, ready_date, message
 */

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
/* Form data                                                           */
/* ------------------------------------------------------------------ */
const SERVICES = [
  "Air freight",
  "Sea freight (full container)",
  "Sea freight (LCL)",
  "Land freight",
  "Customs clearance",
  "Warehousing and storage",
  "Not sure yet",
];

const CARGO = [
  "Food and agriculture",
  "Retail and e-commerce",
  "Hospitality supplies",
  "Furniture and home",
  "Textiles and apparel",
  "Machinery and equipment",
  "Building materials",
  "Chemicals",
  "Other",
];

const CHECKLIST = [
  { t: "Cargo", d: "What you are shipping, with brands, materials or specifications where they matter." },
  { t: "Quantities and size", d: "Number of cartons or pallets, their dimensions and weights. Our calculators can help you work these out." },
  { t: "Route", d: "Where the goods are collected and the country, port or airport they are going to." },
  { t: "Timing", d: "When the cargo is ready and when it needs to arrive." },
];

type Values = {
  name: string; company: string; email: string; phone: string;
  origin: string; destination: string; service: string;
  quantity: string; readyDate: string; message: string; website: string; // website = honeypot
};
type Errors = Partial<Record<keyof Values, string>>;
type Status = { kind: "idle" | "pending" | "success" | "error"; message?: string };

const EMPTY: Values = {
  name: "", company: "", email: "", phone: "", origin: "", destination: "", service: "",
  quantity: "", readyDate: "", message: "", website: "",
};

const configured = () => Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email address does not look right.";
  if (!v.message.trim()) e.message = "Please tell us a little about the shipment.";
  return e;
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.rq-root{background:#FFFFFF;color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.rq-root *{box-sizing:border-box}
.rq-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.rq-hero{position:relative;overflow:hidden;background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 72px}
.rq-hero .rq-wrap{position:relative;z-index:1}
.rq-kicker{margin:0 0 12px;font-size:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${C.mutedTeal}}
.rq-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.6vw,56px);line-height:1.1;font-weight:400;margin:0 0 16px;max-width:760px;letter-spacing:-.015em;color:${C.ivory}}
.rq-lede{font-size:18px;max-width:620px;margin:0;color:${C.lightMutedTeal}}
.rq-hero-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:48px;align-items:center}
.rq-mark{background:transparent;padding:0}
.rq-mark svg{width:100%;height:auto;display:block;overflow:visible}
.rq-draw{fill:none;stroke-width:8;stroke-linejoin:round;stroke-linecap:butt;stroke-dasharray:1 100}
.rq-body{padding:56px 0 88px}
.rq-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:56px;align-items:start}
.rq-h2{font-family:"Sentient",serif;font-size:clamp(28px,2.8vw,34px);line-height:1.2;font-weight:400;margin:0 0 6px;color:${C.inkBlack};letter-spacing:-.01em}
.rq-sub{margin:0 0 26px;color:${C.spaceIndigo}}
.rq-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.rq-f{display:flex;flex-direction:column;gap:6px;min-width:0}
.rq-f.wide,.rq-fs{grid-column:1/-1}
.rq-lab{font-size:14px;font-weight:600;color:${C.darkTeal}}
.rq-lab i{font-style:normal;color:${C.chocolateBrown};margin-left:3px}
.rq-in{width:100%;min-height:46px;border:1px solid ${C.mutedTeal};border-radius:8px;background:#fff;padding:10px 12px;font:inherit;font-size:16px;color:${C.inkBlack}}
textarea.rq-in{min-height:140px;resize:vertical}
.rq-in:hover{border-color:${C.teal}}
.rq-in[aria-invalid="true"]{border-color:${C.chocolateBrown};background:#fffaf5}
.rq-err{font-size:13.5px;font-weight:600;color:${C.chocolateBrown}}
.rq-in:focus-visible,.rq-btn:focus-visible,.rq-chip input:focus-visible+span,.rq-root a:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.rq-fs{border:0;margin:0;padding:0;min-width:0}
.rq-fs legend{padding:0;font-size:14px;font-weight:600;color:${C.darkTeal}}
.rq-hint{margin:2px 0 10px;font-size:14px;color:${C.teal}}
.rq-chips{display:flex;flex-wrap:wrap;gap:8px}
.rq-chip{position:relative;cursor:pointer}
.rq-chip input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.rq-chip span{display:inline-block;min-height:42px;padding:9px 14px;border:1px solid ${C.lightMutedTeal};border-radius:999px;font-size:14.5px;color:${C.spaceIndigo};background:#fff;transition:background .15s,border-color .15s,color .15s}
.rq-chip:hover span{border-color:${C.teal}}
.rq-chip input:checked+span{background:${C.darkTeal};border-color:${C.darkTeal};color:${C.ivory}}
.rq-btn{appearance:none;font:inherit;font-size:16px;font-weight:700;border-radius:9px;padding:14px 26px;cursor:pointer;border:1px solid ${C.chocolateBrown};background:${C.chocolateBrown};color:${C.ivory};transition:background .15s}
.rq-btn:hover:not(:disabled){background:#7f3a0c;border-color:#7f3a0c}
.rq-btn:disabled{opacity:.6;cursor:wait}
.rq-note{margin:12px 0 0;font-size:13.5px;color:${C.teal}}
.rq-status{margin-top:16px;padding:14px 16px;border-radius:10px;font-size:15px;font-weight:600}
.rq-status.ok{background:${C.lightMutedTeal};color:${C.inkBlack}}
.rq-status.bad{background:${C.vanillaCream};color:${C.chocolateBrown};border:1px solid ${C.almondSilk}}
.rq-aside{position:sticky;top:110px;border:1px solid ${C.lightMutedTeal};border-top:4px solid ${C.teal};border-radius:12px;background:${C.parchment};padding:28px}
.rq-aside h2{font-family:"Sentient",serif;font-size:28px;line-height:1.2;font-weight:400;margin:0 0 6px;color:${C.inkBlack}}
.rq-aside>p{margin:0 0 16px;font-size:15.5px}
.rq-aside ol{list-style:none;margin:0;padding:0;border-top:1px solid ${C.bone}}
.rq-aside li{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:14px 0;border-bottom:1px solid ${C.bone}}
.rq-aside li:last-child{border-bottom:0;padding-bottom:0}
.rq-num{font-weight:800;color:${C.chocolateBrown};font-variant-numeric:tabular-nums}
.rq-aside b{display:block;color:${C.darkTeal};font-size:16px}
.rq-aside span.d{font-size:14.5px;line-height:1.5;display:block}
.rq-tools{margin-top:18px;padding-top:16px;border-top:1px solid ${C.bone};font-size:14.5px}
.rq-tools a{color:${C.chocolateBrown};font-weight:600}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.rq-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
@media (max-width:900px){.rq-hero{padding-top:120px}.rq-hero-grid{grid-template-columns:1fr;gap:32px}.rq-mark{padding:0}.rq-grid{grid-template-columns:1fr;gap:40px}.rq-aside{position:static}}
@media (max-width:560px){.rq-form{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.rq-root *{transition:none!important}}
`;

/* ------------------------------------------------------------------ */
/* Hero animation: the Saudex logo draws itself as a line drawing.     */
/* The wordmark traces left to right, then GLOBAL follows. The finished */
/* logo holds for a moment, clears instantly and the loop repeats.     */
/* Tweak the timing here (all values are in seconds).                  */
/* ------------------------------------------------------------------ */
const LOGO_VIEWBOX = "539 285 3134 945";
const CYCLE = 3.0; // length of one full loop
const REST = 0.15; // blank pause before drawing starts
const TIMING = [
  { off: 0, span: 0.55, dur: 0.85 }, // wordmark: starts spread across 0.55s, each part takes 0.85s
  { off: 0.55, span: 0.4, dur: 0.6 }, // GLOBAL letters
];

/* [path d, left-to-right position 0..1, group (0 = wordmark, 1 = GLOBAL)] */
const LOGO_PARTS: [string, number, number][] = [
  ["M734.5,757.4C676.3,752.8 621.2,738.2 588.5,718.7C578.9,712.9 578.3,712.3 580.2,709.7C581.4,708.1 592.5,708.0 764.0,708.2L946.5,708.5L941.5,712.2C912.8,733.5 868.1,749.2 818.0,755.7C807.0,757.1 746.5,758.3 734.5,757.4Z", 0.06, 0],
  ["M597.7,685.6C598.1,684.9 603.9,676.6 610.5,667.2L622.5,650.1L656.8,650.0L691.1,650.0L703.9,653.9C747.0,667.2 799.6,670.4 833.5,661.9C841.7,659.8 857.2,653.1 858.4,651.1C859.1,650.0 995.0,649.4 995.0,650.5C995.0,653.4 984.6,670.0 976.2,680.2L970.8,687.0L783.8,687.0C625.2,687.0 597.0,686.8 597.7,685.6Z", 0.071, 0],
  ["M705.5,566.1C659.6,547.6 638.4,523.7 637.2,488.9C635.0,425.8 679.8,371.2 756.5,343.5C837.3,314.2 959.7,319.9 1030.9,356.3C1035.5,358.6 1039.3,360.8 1039.4,361.1C1039.5,361.7 981.1,448.0 980.6,448.0C980.5,448.0 973.9,445.1 966.1,441.5C919.3,420.1 870.8,412.1 826.0,418.5C793.1,423.2 772.7,438.5 772.5,458.6C772.4,475.9 786.6,482.6 852.0,495.9C947.3,515.3 981.1,531.0 998.4,564.0L1002.1,571.0L859.8,571.0L717.5,571.0L705.5,566.1Z", 0.085, 0],
  ["M871.5,625.2C868.9,611.4 853.9,602.8 816.5,594.1L808.5,592.2L907.8,592.1L1007.0,592.0L1007.0,599.8C1007.0,607.0 1004.8,623.7 1003.4,627.4C1002.8,628.9 996.8,629.0 937.5,629.0L872.2,629.0L871.5,625.2Z", 0.108, 0],
  ["M983.7,748.7C984.1,747.9 990.8,738.5 998.4,727.7L1012.3,708.0L1079.2,708.0C1115.9,708.0 1146.0,708.2 1146.0,708.5C1146.0,708.8 1139.9,718.2 1132.3,729.5L1118.7,750.0L1050.8,750.0C994.1,750.0 983.0,749.8 983.7,748.7Z", 0.159, 0],
  ["M1028.2,686.1C1028.3,685.6 1034.1,677.3 1041.0,667.6L1053.4,650.0L1277.6,650.0L1501.7,650.0L1506.9,667.8C1509.7,677.5 1512.0,685.8 1512.0,686.2C1512.0,686.7 1481.5,687.0 1444.2,687.0L1376.3,687.0L1375.1,681.7C1374.5,678.7 1373.5,674.7 1372.9,672.7L1371.9,669.0L1272.2,669.0L1172.5,669.0L1166.6,678.0L1160.7,687.0L1094.3,687.0C1056.7,687.0 1028.0,686.6 1028.2,686.1Z", 0.226, 0],
  ["M1069.2,628.2C1069.3,627.8 1075.1,619.4 1082.0,609.7L1094.5,592.0L1289.7,592.0C1474.7,592.0 1484.9,592.1 1485.4,593.8C1489.0,605.7 1495.0,627.0 1495.0,627.9C1495.0,628.7 1439.9,629.0 1281.9,629.0C1164.7,629.0 1069.0,628.6 1069.2,628.2Z", 0.23, 0],
  ["M1111.6,568.2C1112.7,566.6 1150.6,513.0 1195.9,449.1L1278.3,333.0L1343.9,333.0L1409.6,333.0L1443.8,450.8C1462.6,515.5 1478.0,569.1 1478.0,569.8C1478.0,570.8 1464.7,571.0 1413.3,570.8L1348.5,570.5L1333.9,511.0C1325.9,478.3 1319.2,450.9 1318.9,450.1C1318.6,449.4 1300.2,476.1 1278.0,509.6L1237.5,570.5L1173.6,570.8L1109.8,571.0L1111.6,568.2Z", 0.234, 0],
  ["M1387.1,729.5C1384.3,718.3 1382.0,708.8 1382.0,708.5C1382.0,708.2 1412.7,708.0 1450.3,708.0L1518.6,708.0L1524.7,729.0L1530.8,750.0L1461.5,750.0L1392.2,750.0L1387.1,729.5Z", 0.287, 0],
  ["M1598.7,628.3C1597.8,627.5 1597.8,606.2 1598.6,598.1L1599.3,592.0L1666.7,592.0C1708.8,592.0 1733.9,592.4 1733.5,592.9C1732.4,594.8 1735.0,615.2 1737.3,622.0L1739.6,629.0L1669.5,629.0C1630.9,629.0 1599.0,628.7 1598.7,628.3Z", 0.357, 0],
  ["M1603.0,569.0C1603.0,567.5 1639.4,392.6 1651.2,337.8L1652.2,333.0L1718.6,333.0C1755.1,333.0 1785.0,333.3 1785.0,333.8C1785.0,334.2 1773.9,387.7 1760.3,452.7L1735.5,571.0L1669.2,571.0C1603.4,571.0 1603.0,571.0 1603.0,569.0Z", 0.365, 0],
  ["M1755.0,757.4C1705.2,753.0 1664.5,738.0 1639.5,714.6L1632.5,708.1L1794.5,708.1L1956.5,708.1L1953.7,710.5C1949.6,714.1 1928.5,726.4 1918.8,730.9C1891.4,743.5 1863.9,751.2 1831.0,755.6C1819.1,757.2 1766.7,758.4 1755.0,757.4Z", 0.398, 0],
  ["M1612.1,679.2C1608.3,671.5 1603.8,659.5 1602.5,653.2L1601.8,650.0L1680.8,650.0L1759.8,650.0L1766.1,653.0C1788.4,663.3 1825.8,663.1 1851.2,652.4L1857.0,650.0L1934.6,650.2L2012.2,650.5L2008.5,656.0C2003.9,662.8 1997.8,670.3 1989.3,679.8L1982.9,687.0L1799.4,687.0L1616.0,687.0L1612.1,679.2Z", 0.402, 0],
  ["M1886.6,627.9C1887.0,627.2 1889.4,623.9 1892.1,620.4C1894.7,617.0 1899.2,609.2 1902.2,603.1L1907.5,592.0L1973.2,592.0C2013.2,592.0 2039.0,592.4 2039.0,592.9C2039.0,594.5 2033.2,609.8 2028.8,619.8L2024.8,629.0L1955.3,629.0C1903.7,629.0 1886.1,628.7 1886.6,627.9Z", 0.453, 0],
  ["M1914.5,568.3C1914.9,566.7 1925.9,514.2 1939.1,451.5C1952.2,388.8 1963.2,336.5 1963.5,335.2L1964.0,333.0L2029.5,333.0C2065.5,333.0 2095.0,333.3 2095.0,333.6C2095.0,334.6 2047.0,563.2 2045.9,567.2L2044.9,571.0L1979.4,571.0L1913.8,571.0L1914.5,568.3Z", 0.467, 0],
  ["M2124.0,627.6C2124.0,626.8 2125.6,618.7 2127.5,609.6C2129.4,600.4 2131.0,592.7 2131.0,592.5C2131.0,592.2 2160.9,592.0 2197.5,592.0C2247.8,592.0 2264.0,592.3 2264.0,593.2C2264.0,593.8 2262.4,602.1 2260.3,611.7L2256.7,629.0L2190.3,629.0C2133.9,629.0 2124.0,628.8 2124.0,627.6Z", 0.529, 0],
  ["M2098.4,748.2C2098.6,747.3 2100.5,738.3 2102.6,728.3C2104.7,718.3 2106.6,709.6 2107.0,709.0C2107.4,708.3 2168.3,708.1 2302.6,708.2L2497.5,708.5L2489.4,712.7C2457.8,729.0 2416.9,741.2 2376.5,746.4C2351.6,749.6 2334.5,750.0 2216.7,750.0C2104.0,750.0 2097.9,749.9 2098.4,748.2Z", 0.563, 0],
  ["M2114.6,670.8C2116.5,661.8 2118.2,653.5 2118.5,652.2L2119.0,650.0L2185.6,650.0L2252.2,650.0L2251.7,653.0L2251.1,656.0L2297.9,656.0C2345.7,656.0 2358.8,655.3 2376.5,651.9C2385.9,650.1 2391.9,650.0 2480.0,650.0L2573.5,650.0L2562.0,661.3C2555.7,667.5 2546.5,675.8 2541.5,679.8L2532.5,687.0L2321.9,687.0L2111.3,687.0L2114.6,670.8Z", 0.577, 0],
  ["M2136.3,568.2C2136.6,566.7 2147.8,513.2 2161.1,449.2L2185.5,332.9L2313.5,333.3C2446.0,333.7 2446.5,333.7 2472.5,338.1C2559.0,352.5 2617.0,399.9 2630.0,466.7C2635.4,494.4 2632.5,531.0 2622.4,563.2L2619.9,571.0L2552.1,571.0L2484.3,571.0L2488.1,559.8C2494.2,541.5 2495.5,533.9 2495.5,514.5C2495.5,495.4 2494.4,489.7 2488.5,477.5C2474.6,448.9 2445.4,432.1 2402.5,428.0C2392.6,427.1 2299.0,426.5 2299.0,427.4C2299.0,427.8 2272.6,553.6 2270.4,563.8L2268.8,571.0L2202.3,571.0L2135.8,571.0L2136.3,568.2Z", 0.591, 0],
  ["M2435.1,628.6C2435.3,628.4 2438.4,626.0 2442.0,623.4C2449.8,617.7 2462.0,605.6 2467.9,597.8L2472.2,592.0L2541.6,592.0C2579.8,592.0 2611.0,592.2 2611.0,592.5C2611.0,593.9 2602.0,610.6 2596.6,619.2L2590.6,629.0L2512.6,629.0C2469.7,629.0 2434.9,628.8 2435.1,628.6Z", 0.636, 0],
  ["M2680.3,626.8C2680.6,625.5 2682.3,617.2 2684.2,608.2L2687.5,592.0L2753.2,592.0C2805.2,592.0 2819.0,592.3 2819.0,593.2C2819.0,593.9 2817.4,601.9 2815.5,611.0C2813.6,620.1 2812.0,627.8 2812.0,628.2C2812.0,628.7 2782.3,629.0 2745.9,629.0L2679.8,629.0L2680.3,626.8Z", 0.711, 0],
  ["M2657.6,734.8C2659.3,726.4 2661.3,716.9 2662.0,713.8L2663.1,708.0L2852.1,708.0C3016.0,708.0 3041.0,708.2 3041.0,709.4C3041.0,710.2 3039.2,719.5 3037.0,730.0C3034.8,740.5 3033.0,749.3 3033.0,749.6C3033.0,749.8 2947.8,750.0 2843.7,750.0L2654.3,750.0L2657.6,734.8Z", 0.743, 0],
  ["M2668.0,686.2C2668.0,685.8 2669.6,677.5 2671.6,667.8L2675.3,650.0L2741.2,650.0L2807.1,650.0L2806.4,654.5L2805.8,659.0L2928.9,659.0L3052.0,659.0L3051.5,661.2C3051.2,662.5 3050.1,667.8 3049.0,673.0C3047.9,678.2 3046.8,683.5 3046.5,684.8L3046.0,687.0L2857.0,687.0C2753.0,687.0 2668.0,686.7 2668.0,686.2Z", 0.747, 0],
  ["M2692.3,568.8C2692.7,567.5 2703.8,514.8 2717.0,451.5C2730.3,388.2 2741.3,335.7 2741.6,334.8C2742.1,333.1 2751.8,333.0 2926.9,333.0L3111.6,333.0L3102.1,378.5L3092.6,424.0L2973.6,424.2L2854.7,424.5L2847.4,459.0C2843.4,477.9 2840.4,493.8 2840.6,494.2C2840.9,494.7 2887.9,495.0 2945.1,495.0C3027.6,495.0 3049.0,495.3 3049.0,496.2C3048.9,496.9 3045.4,513.9 3041.2,534.0L3033.5,570.5L2862.6,570.8L2691.8,571.0L2692.3,568.8Z", 0.76, 0],
  ["M3080.0,729.0L3101.5,708.1L3175.8,708.0L3250.2,708.0L3247.5,711.1C3246.1,712.9 3237.2,722.3 3227.8,732.1L3210.6,750.0L3134.6,750.0L3058.5,749.9L3080.0,729.0Z", 0.843, 0],
  ["M3142.0,668.5L3160.5,650.0L3233.4,650.0L3306.2,650.0L3288.5,668.5L3270.8,687.0L3197.1,687.0L3123.5,687.0L3142.0,668.5Z", 0.863, 0],
  ["M3201.5,610.5L3220.5,592.0L3341.9,592.3L3463.4,592.5L3472.7,608.0C3477.9,616.5 3482.8,624.7 3483.6,626.2L3485.1,629.0L3411.7,629.0L3338.3,629.0L3336.5,625.0C3335.5,622.8 3334.4,621.0 3334.0,621.0C3333.6,621.0 3331.9,622.8 3330.1,625.0L3326.9,629.0L3254.7,629.0L3182.5,628.9L3201.5,610.5Z", 0.902, 0],
  ["M3243.0,570.5C3243.0,570.2 3250.0,563.2 3258.5,554.9C3267.0,546.5 3274.0,539.4 3274.0,539.0C3274.0,538.5 3247.0,492.2 3214.0,436.0C3181.0,379.9 3154.0,333.7 3154.0,333.4C3154.0,333.2 3187.7,333.0 3228.8,333.0L3303.6,333.0L3337.3,391.8C3355.9,424.1 3371.4,451.1 3371.8,451.8C3372.7,453.1 3393.1,432.8 3461.0,363.4L3490.5,333.2L3562.2,333.1C3601.7,333.1 3634.0,333.2 3634.0,333.5C3634.0,333.7 3588.0,378.8 3531.8,433.6C3475.5,488.4 3429.4,533.7 3429.2,534.4C3429.1,535.0 3433.7,543.3 3439.5,552.8C3445.3,562.3 3450.0,570.3 3450.0,570.6C3450.0,570.8 3403.4,571.0 3346.5,571.0C3289.6,571.0 3243.0,570.8 3243.0,570.5Z", 0.921, 0],
  ["M3360.3,668.5L3350.2,650.0L3424.2,650.2L3498.3,650.5L3507.7,666.0C3512.9,674.5 3517.8,682.7 3518.6,684.2L3520.1,687.0L3445.2,687.0L3370.3,687.0L3360.3,668.5Z", 0.935, 0],
  ["M3398.8,739.2C3395.6,733.3 3390.5,723.9 3387.5,718.2L3381.9,708.0L3457.4,708.0L3532.9,708.0L3544.1,726.8C3550.3,737.1 3556.0,746.5 3556.8,747.8L3558.2,750.0L3481.4,750.0L3404.5,750.0L3398.8,739.2Z", 0.946, 0],
  ["M2181.8 1155Q2200.9 1155 2218.8 1149.4Q2236.8 1143.8 2246.6 1135.2V1102.8H2189.4V1066.7H2291.4V1152.6Q2272.8 1171.7 2243 1182.5Q2213.2 1193.3 2180.5 1193.3Q2123.4 1193.3 2092.7 1161.7Q2061.9 1130.1 2061.9 1072Q2061.9 1014.2 2092.8 983.4Q2123.7 952.6 2181.6 952.6Q2264 952.6 2286.4 1013.5L2241.2 1027.1Q2233.9 1009.4 2218.3 1000.2Q2202.7 991.1 2181.6 991.1Q2147.1 991.1 2129.2 1012Q2111.3 1032.9 2111.3 1072Q2111.3 1111.6 2129.8 1133.3Q2148.3 1155 2181.8 1155Z", 0.0, 1],
  ["M2365.2 1190V956.1H2414.2V1152.1H2539.7V1190Z", 0.2, 1],
  ["M2830.3 1072Q2830.3 1108.5 2815.9 1136.2Q2801.4 1163.9 2774.6 1178.6Q2747.7 1193.3 2711.8 1193.3Q2656.7 1193.3 2625.4 1160.9Q2594.1 1128.4 2594.1 1072Q2594.1 1015.7 2625.3 984.1Q2656.5 952.6 2712.1 952.6Q2767.7 952.6 2799 984.5Q2830.3 1016.3 2830.3 1072ZM2780.4 1072Q2780.4 1034.1 2762.4 1012.6Q2744.5 991.1 2712.1 991.1Q2679.3 991.1 2661.3 1012.4Q2643.4 1033.8 2643.4 1072Q2643.4 1110.5 2661.7 1132.6Q2680.1 1154.8 2711.8 1154.8Q2744.7 1154.8 2762.5 1133.2Q2780.4 1111.6 2780.4 1072Z", 0.4, 1],
  ["M3104.7 1123.3Q3104.7 1155.1 3080.8 1172.6Q3056.9 1190 3014.4 1190H2897.4V956.1H3004.4Q3047.3 956.1 3069.3 970.9Q3091.3 985.8 3091.3 1014.9Q3091.3 1034.8 3080.2 1048.5Q3069.2 1062.2 3046.6 1067Q3075 1070.3 3089.9 1084.8Q3104.7 1099.4 3104.7 1123.3ZM3042 1021.5Q3042 1005.7 3031.9 999.1Q3021.9 992.4 3002.1 992.4H2946.3V1050.4H3002.4Q3023.2 1050.4 3032.6 1043.2Q3042 1035.9 3042 1021.5ZM3055.6 1119.4Q3055.6 1086.6 3008.4 1086.6H2946.3V1153.6H3010.2Q3033.8 1153.6 3044.7 1145.1Q3055.6 1136.5 3055.6 1119.4Z", 0.6, 1],
  ["M3338.2 1190 3317.5 1130.2H3228.3L3207.6 1190H3158.6L3243.9 956.1H3301.7L3386.7 1190ZM3272.8 992.1 3271.8 995.8Q3270.2 1001.7 3267.9 1009.4Q3265.5 1017 3239.3 1093.4H3306.5L3283.5 1026.1L3276.3 1003.6Z", 0.8, 1],
  ["M3448.4 1190V956.1H3497.4V1152.1H3622.9V1190Z", 1.0, 1],
];

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function LogoDraw() {
  const svgRef = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const els = paths.current;
    const show = (i: number, p: number) => {
      const el = els[i];
      if (!el) return;
      el.style.opacity = p > 0 ? "1" : "0";
      el.style.strokeDashoffset = String(1 - ease(p));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((_, i) => show(i, 1)); // finished logo, no movement
      return;
    }
    let raf = 0;
    let visible = true;
    const t0 = performance.now();
    const frame = (now: number) => {
      if (visible) {
        const t = (((now - t0) / 1000) % CYCLE);
        LOGO_PARTS.forEach(([, x, g], i) => {
          const m = TIMING[g];
          show(i, Math.min(1, Math.max(0, (t - (REST + m.off + x * m.span)) / m.dur)));
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = svgRef.current ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; }) : null;
    if (svgRef.current) io?.observe(svgRef.current);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return (
    <div className="rq-mark" aria-hidden="true">
      <svg ref={svgRef} viewBox={LOGO_VIEWBOX} focusable="false">
        {LOGO_PARTS.map(([d, , g], i) => (
          <path
            key={i}
            ref={(el) => { paths.current[i] = el; }}
            className="rq-draw"
            d={d}
            pathLength={1}
            stroke={g ? C.vanillaCream : C.lightMutedTeal}
          />
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function RequestQuotePage() {
  const [v, setV] = useState<Values>(EMPTY);
  const [cargo, setCargo] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    document.title = "Request a Quote | Saudex Global";
  }, []);

  const set =
    (key: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setV((p) => ({ ...p, [key]: e.target.value }));
      if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
    };

  const toggle = (c: string) => setCargo((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === "pending") return;
    if (v.website) return; // honeypot: real people never fill this in

    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ kind: "error", message: "Please check the highlighted fields and try again." });
      return;
    }
    if (!configured()) {
      setStatus({ kind: "error", message: "The quote form is not connected to email yet. Please use our contact page for now." });
      return;
    }

    setStatus({ kind: "pending" });
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: {
            from_name: v.name.trim(),
            company: v.company.trim(),
            reply_to: v.email.trim(),
            phone: v.phone.trim(),
            origin: v.origin.trim(),
            destination: v.destination.trim(),
            service: v.service,
            cargo_types: cargo.join(", "),
            quantity: v.quantity.trim(),
            ready_date: v.readyDate,
            message: v.message.trim(),
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setV(EMPTY);
      setCargo([]);
      setStatus({ kind: "success", message: "Thank you. Your request is with our team and we will reply by email soon." });
    } catch {
      setStatus({ kind: "error", message: "Something went wrong while sending. Please try again, or reach us through the contact page." });
    }
  };

  const Field = (p: {
    name: keyof Values; label: string; required?: boolean; wide?: boolean; type?: string;
    placeholder?: string; auto?: string; multiline?: boolean; min?: string;
  }) => {
    const id = `rq-${p.name}`;
    const err = errors[p.name];
    const common = {
      id, name: p.name, value: v[p.name], onChange: set(p.name), placeholder: p.placeholder, autoComplete: p.auto,
      className: "rq-in", "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${id}-err` : undefined,
      "aria-required": p.required || undefined,
    } as const;
    return (
      <div className={`rq-f${p.wide ? " wide" : ""}`}>
        <label className="rq-lab" htmlFor={id}>{p.label}{p.required && <i aria-hidden="true">*</i>}</label>
        {p.multiline ? <textarea {...common} rows={5} /> : <input {...common} type={p.type ?? "text"} min={p.min} />}
        {err && <span className="rq-err" id={`${id}-err`}>{err}</span>}
      </div>
    );
  };

  return (
    <main className="rq-root" id="main-content">
      <style>{css}</style>

      <section className="rq-hero">
        <div className="rq-wrap">
          <div className="rq-hero-grid">
            <div>
              <p className="rq-kicker">Freight enquiries</p>
              <h1 className="rq-h1">Request a quote</h1>
              <p className="rq-lede">
                Tell us what you are shipping and where it needs to go. We will come back with routing options, pricing and the next steps.
              </p>
            </div>
            <LogoDraw />
          </div>
        </div>
      </section>

      <div className="rq-wrap">
        <div className="rq-body">
          <div className="rq-grid">
            <section aria-labelledby="rq-form-h">
              <h2 className="rq-h2" id="rq-form-h">Tell us about your shipment</h2>
              <p className="rq-sub">A few details are enough to get started. Fields marked * are required.</p>

              <form className="rq-form" onSubmit={submit} noValidate aria-busy={status.kind === "pending"}>
                <Field name="name" label="Name" required auto="name" placeholder="Full name" />
                <Field name="company" label="Company" auto="organization" placeholder="Company name" />
                <Field name="email" label="Email" required wide type="email" auto="email" placeholder="you@company.com" />
                <Field name="phone" label="Phone" type="tel" auto="tel" placeholder="With country code" />
                <div className="rq-f">
                  <label className="rq-lab" htmlFor="rq-service">Service needed</label>
                  <select className="rq-in" id="rq-service" name="service" value={v.service} onChange={set("service")}>
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <Field name="origin" label="Origin" placeholder="City, port or airport" />
                <Field name="destination" label="Destination" placeholder="City, port or airport" />

                <fieldset className="rq-fs">
                  <legend>Type of cargo</legend>
                  <p className="rq-hint">Select all that apply.</p>
                  <div className="rq-chips">
                    {CARGO.map((c) => (
                      <label className="rq-chip" key={c}>
                        <input type="checkbox" name="cargo" value={c} checked={cargo.includes(c)} onChange={() => toggle(c)} />
                        <span>{c}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field name="quantity" label="Quantity, weight or volume" placeholder="e.g. 20 pallets, 3 CBM" />
                <Field name="readyDate" label="Cargo ready date" type="date" min={today} />
                <Field name="message" label="Message" required wide multiline placeholder="Products, special handling and anything else we should know." />

                <div className="rq-hp" aria-hidden="true">
                  <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label>
                </div>

                <div className="rq-fs">
                  <button className="rq-btn" type="submit" disabled={status.kind === "pending"}>
                    {status.kind === "pending" ? "Sending…" : "Send quote request"}
                  </button>
                  <p className="rq-note">We use your details only to reply to this request.</p>
                  <div role="status" aria-live="polite">
                    {status.kind === "success" && <p className="rq-status ok">{status.message}</p>}
                    {status.kind === "error" && <p className="rq-status bad">{status.message}</p>}
                  </div>
                </div>
              </form>
            </section>

            <aside className="rq-aside" aria-labelledby="rq-aside-h">
              <h2 id="rq-aside-h">What to include</h2>
              <p>These details help us prepare a useful quote.</p>
              <ol>
                {CHECKLIST.map((c, i) => (
                  <li key={c.t}>
                    <span className="rq-num" aria-hidden="true">0{i + 1}</span>
                    <div><b>{c.t}</b><span className="d">{c.d}</span></div>
                  </li>
                ))}
              </ol>
              <p className="rq-tools">
                Not sure of your numbers? Try the <a href="/tools/chargeable_weight_calculator/">chargeable weight calculator</a> or the{" "}
                <a href="/tools/container_load_calculator/">container load calculator</a>.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}