import { useEffect, useMemo } from "react";
// Adjust this path to wherever you place commodityGuides.ts (see the notes in the reply).
import { GUIDES, type Guide } from "../data/commodityGuides";

/**
 * One page for every guide at /commodity/<slug>/
 * - Pass `slug` as a prop if your router gives it to you (e.g. from useParams()).
 * - Otherwise the slug is read from the last segment of the URL.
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

const CORE_DOCS = [
  "Commercial invoice",
  "Packing list with carton counts, gross weights and dimensions",
  "Bill of lading (sea) or air waybill (air)",
];

const css = `
.cg-root{background:${C.parchment};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.cg-root *{box-sizing:border-box}
.cg-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.cg-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.cg-back{display:inline-block;margin-bottom:18px;font-size:14.5px;color:${C.lightMutedTeal};text-decoration:none}
.cg-back:hover{text-decoration:underline}
.cg-group{margin:0 0 8px;font-size:14px;font-weight:600;color:${C.mutedTeal}}
.cg-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;letter-spacing:-.015em;color:${C.ivory};max-width:860px}
.cg-lede{font-size:18px;max-width:760px;margin:0 0 24px;color:${C.lightMutedTeal}}
.cg-btn{appearance:none;font:inherit;font-size:15px;font-weight:700;border-radius:9px;padding:12px 22px;cursor:pointer;border:1px solid ${C.chocolateBrown};background:${C.chocolateBrown};color:${C.ivory};text-decoration:none;display:inline-block;transition:background .15s,border-color .15s}
.cg-btn:hover{background:#7f3a0c;border-color:#7f3a0c}
.cg-btn.ghost{background:transparent;color:${C.darkTeal};border-color:${C.darkTeal}}
.cg-btn.ghost:hover{background:${C.darkTeal};color:${C.ivory}}
.cg-root a:focus-visible,.cg-btn:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.cg-body{padding:48px 0 72px}
.cg-col{max-width:820px}
.cg-fit{margin:0 0 8px;padding:18px 22px;background:${C.ivory};border-left:4px solid ${C.teal};border-radius:0 10px 10px 0;font-size:16px}
.cg-fit b{color:${C.darkTeal}}
.cg-sec{margin-top:44px}
.cg-sec h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);line-height:1.2;font-weight:400;margin:0 0 14px;color:${C.inkBlack};letter-spacing:-.01em}
.cg-sec p{margin:0 0 14px;font-size:16px}
.cg-sec a{color:${C.chocolateBrown};font-weight:600}
.cg-list{list-style:none;margin:0;padding:0}
.cg-list li{position:relative;padding:0 0 12px 26px;font-size:16px}
.cg-list li::before{content:"";position:absolute;left:2px;top:.62em;width:10px;height:10px;border-radius:2px;background:${C.teal}}
.cg-probs{display:grid;gap:12px}
.cg-prob{background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:16px 18px}
.cg-prob b{display:block;color:${C.darkTeal};font-size:17px;margin-bottom:4px}
.cg-prob span{font-size:16px;display:block}
.cg-tw{overflow-x:auto;border:1px solid ${C.lightMutedTeal};border-radius:10px;background:#fff}
.cg-tw table{border-collapse:collapse;width:100%;min-width:520px;font-size:15.5px}
.cg-tw th{background:${C.darkTeal};color:${C.ivory};text-align:left;padding:10px 14px;font-size:13.5px;white-space:nowrap}
.cg-tw td{padding:11px 14px;border-top:1px solid ${C.bone};vertical-align:top}
.cg-tw td:first-child{font-weight:700;color:${C.inkBlack};white-space:nowrap}
.cg-tw tbody tr:nth-child(even){background:${C.parchment}}
.cg-fine{font-size:14px!important;color:${C.teal}}
.cg-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.cg-links a{display:block;text-decoration:none!important;color:${C.spaceIndigo}!important;font-weight:400!important;background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:14px 16px;font-size:15px;transition:border-color .15s}
.cg-links a:hover{border-color:${C.teal}}
.cg-links b{display:block;color:${C.darkTeal};font-size:16px;margin-bottom:2px}
.cg-end{margin-top:56px;padding-top:28px;border-top:1px solid ${C.almondSilk};display:flex;flex-wrap:wrap;gap:16px 32px;align-items:center;justify-content:space-between}
.cg-end h2{font-family:"Sentient",serif;margin:0 0 6px;font-size:clamp(28px,2.6vw,34px);font-weight:400;color:${C.inkBlack}}
.cg-end p{margin:0;max-width:560px;font-size:16px}
@media (max-width:860px){.cg-hero{padding-top:120px}}
@media (prefers-reduced-motion:reduce){.cg-root *{transition:none!important}}
`;

function slugFromUrl(): string {
  if (typeof window === "undefined") return "";
  const parts = window.location.pathname.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

export default function CommodityGuidePage({ slug }: { slug?: string }) {
  const key = slug ?? slugFromUrl();
  const guide: Guide | undefined = useMemo(() => GUIDES.find((g) => g.slug === key), [key]);
  const siblings = useMemo(
    () => (guide ? GUIDES.filter((g) => g.group === guide.group && g.slug !== guide.slug) : []),
    [guide]
  );

  useEffect(() => {
    document.title = guide ? `${guide.title}: Shipping Guide | Saudex Global` : "Guide not found | Saudex Global";
  }, [guide]);

  if (!guide) {
    return (
      <main className="cg-root" id="main-content">
        <style>{css}</style>
        <section className="cg-hero">
          <div className="cg-wrap">
            <h1 className="cg-h1">We couldn&rsquo;t find that guide</h1>
            <p className="cg-lede">The cargo guide you asked for isn&rsquo;t available. Browse the full list instead.</p>
            <a className="cg-btn" href="/commodity/">All commodity guides</a>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="cg-root" id="main-content">
      <style>{css}</style>

      <section className="cg-hero">
        <div className="cg-wrap">
          <a className="cg-back" href="/commodity/">← All commodity guides</a>
          <p className="cg-group">{guide.group}</p>
          <h1 className="cg-h1">{guide.title}: shipping guide</h1>
          <p className="cg-lede">{guide.summary}</p>
          <a className="cg-btn" href="/contact/">Get a quote</a>
        </div>
      </section>

      <div className="cg-wrap">
        <div className="cg-body">
          <div className="cg-col">
            <p className="cg-fit"><b>Equipment and mode:</b> {guide.fit}</p>

            <section className="cg-sec">
              <h2>Packing and loading</h2>
              <ul className="cg-list">{guide.packing.map((t) => <li key={t}>{t}</li>)}</ul>
            </section>

            <section className="cg-sec">
              <h2>Documents you will need</h2>
              <p>Every shipment needs the basics:</p>
              <ul className="cg-list">{CORE_DOCS.map((t) => <li key={t}>{t}</li>)}</ul>
              <p style={{ marginTop: 6 }}>For this cargo, expect to add:</p>
              <ul className="cg-list">{guide.docs.map((t) => <li key={t}>{t}</li>)}</ul>
            </section>

            <section className="cg-sec">
              <h2>Rules and compliance</h2>
              <ul className="cg-list">{guide.rules.map((t) => <li key={t}>{t}</li>)}</ul>
              <p className="cg-fine">
                Rules differ by country and change often. Confirm current requirements with the destination authority or your customs
                broker before you book.
              </p>
            </section>

            <section className="cg-sec">
              <h2>Common problems and how to avoid them</h2>
              <div className="cg-probs">
                {guide.problems.map(([t, d]) => (
                  <div className="cg-prob" key={t}>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="cg-sec">
              <h2>HS code starting points</h2>
              <div className="cg-tw">
                <table>
                  <thead><tr><th scope="col">HS reference</th><th scope="col">Covers</th></tr></thead>
                  <tbody>
                    {guide.hs.map(([c, d]) => (
                      <tr key={c}><td>{c}</td><td>{d}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="cg-fine" style={{ marginTop: 12 }}>
                The first six digits are shared worldwide; countries add their own digits after that. These are starting points, not a
                classification ruling. The exact code depends on the product&rsquo;s composition, form and use.
              </p>
            </section>

            <section className="cg-sec">
              <h2>Plan your load</h2>
              <div className="cg-links">
                <a href="/tools/container_load_calculator/"><b>Container load calculator</b>How many cartons or pallets fit each container size.</a>
                <a href="/tools/chargeable_weight_calculator/"><b>Chargeable weight calculator</b>CBM, volumetric weight and LCL revenue tons.</a>
                <a href="/tools/airport_codes/"><b>Airport code finder</b>IATA and ICAO codes for air freight bookings.</a>
              </div>
            </section>

            {siblings.length > 0 && (
              <section className="cg-sec">
                <h2>Related guides</h2>
                <div className="cg-links">
                  {siblings.map((s) => (
                    <a key={s.slug} href={`/commodity/${s.slug}/`}><b>{s.title}</b>{s.summary.split(".")[0]}.</a>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}