import { useEffect, useMemo, useState } from "react";
import { SEO } from "../../components/SEO";
import type { AirportRow } from "../data/airports";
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
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const PAGE = 50;
const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

type Entry = {
  row: AirportRow;
  iata: string;
  icao: string;
  local: string;
  name: string;
  city: string;
  text: string;
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "When should I use an IATA code rather than an ICAO code?",
    a: "The three-character IATA code is the one normally entered on an air waybill, booking or passenger itinerary: for example, SIN for Singapore Changi or KUL for Kuala Lumpur International. The four-letter ICAO identifier is used by pilots, air traffic control and flight-planning systems. Check the carrier's instructions if a document asks for a particular format.",
  },
  {
    q: "Which code belongs in the airport boxes on an air waybill?",
    a: "Use the three-letter IATA airport code for the departure and arrival points unless your airline or forwarder requests a different identifier. Some cities have more than one airport, so confirm the cargo terminal and airport before the booking is issued.",
  },
  {
    q: "Can I use an airport code on a customs declaration?",
    a: "Not automatically. IATA and ICAO identify airports for aviation and booking systems; customs authorities may use separate codes for ports, terminals or offices. Ask your broker which location identifier the declaration for the destination country requires.",
  },
  {
    q: "What airports are included in this finder?",
    a: "The list contains large and medium airports in the OurAirports snapshot that have an IATA code and scheduled passenger or cargo service—about 3,200 entries. It excludes small airfields, heliports and places without an IATA code. Codes are shown as recorded in the source rather than inferred from a place name.",
  },
  {
    q: "Does a listing mean Saudex operates a direct service there?",
    a: "No. The list identifies airports in the source data; it does not confirm a Saudex route or direct flight. Share your origin, destination, cargo and weight with our team and we can check available routing and handling.",
  },
  {
    q: "How should I verify an airport code before shipping?",
    a: "This finder uses a snapshot of the community-maintained OurAirports dataset. Airports can open, close or receive new codes, so confirm the current IATA code and cargo terminal with your airline or forwarder before printing shipping documents.",
  },
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.ap-root{background:${C.white};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
.ap-root *{box-sizing:border-box}
.ap-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.ap-hero{background:linear-gradient(135deg,${C.almostBlack} 0%,${C.inkBlack} 45%,${C.darkTeal} 100%);color:${C.ivory};padding:150px 0 56px}
.ap-h1{font-family:"Sentient",serif;font-size:clamp(36px,4.4vw,48px);line-height:1.12;font-weight:400;margin:0 0 16px;max-width:860px;letter-spacing:-.015em;color:${C.ivory}}
.ap-lede{font-size:18px;max-width:780px;margin:0 0 12px;color:${C.lightMutedTeal}}
.ap-lede.sm{font-size:15px;color:${C.mutedTeal}}
.ap-lede a{color:${C.vanillaCream}}
.ap-search{margin-top:48px;display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:14px}
.ap-field{display:flex;flex-direction:column;gap:6px}
.ap-lab{font-size:13px;font-weight:600;color:${C.darkTeal}}
.ap-in{width:100%;height:48px;border:1px solid ${C.mutedTeal};border-radius:8px;background:#fff;padding:0 14px;font:inherit;font-size:16px;color:${C.inkBlack}}
.ap-in:hover{border-color:${C.teal}}
.ap-in:focus-visible,.ap-btn:focus-visible,.ap-faq summary:focus-visible,.ap-root a:focus-visible{outline:3px solid ${C.chocolateBrown};outline-offset:2px}
.ap-meta{margin:14px 0 10px;font-size:14px;color:${C.teal};font-weight:600;min-height:22px}
.ap-tw{overflow-x:auto;border:1px solid ${C.lightMutedTeal};border-radius:10px;background:#fff}
.ap-tw table{border-collapse:collapse;width:100%;min-width:720px;font-size:15px}
.ap-tw th{background:${C.darkTeal};color:${C.ivory};text-align:left;padding:11px 14px;font-size:13.5px;font-weight:700;white-space:nowrap}
.ap-tw td{padding:11px 14px;border-top:1px solid ${C.bone};vertical-align:top}
.ap-tw tbody tr:nth-child(even){background:${C.parchment}}
.ap-code{font-weight:800;font-size:17px;letter-spacing:.04em;color:${C.inkBlack};font-variant-numeric:tabular-nums}
.ap-sub{display:block;font-size:12.5px;color:${C.teal}}
.ap-type{display:inline-block;font-size:12.5px;font-weight:700;border-radius:6px;padding:2px 8px;background:${C.lightMutedTeal};color:${C.darkTeal}}
.ap-type.l{background:${C.darkTeal};color:${C.ivory}}
.ap-empty{padding:28px 20px;text-align:center;color:${C.spaceIndigo}}
.ap-btn{appearance:none;font:inherit;font-size:14.5px;font-weight:700;border-radius:9px;padding:10px 18px;cursor:pointer;border:1px solid ${C.darkTeal};background:transparent;color:${C.darkTeal};text-decoration:none;display:inline-block;transition:background .15s,color .15s}
.ap-btn:hover{background:${C.darkTeal};color:${C.ivory}}
.ap-more{margin-top:16px;text-align:center}
.ap-body{padding:56px 0 72px}
.ap-prose{max-width:780px}
.ap-prose h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);line-height:1.2;font-weight:400;margin:44px 0 12px;color:${C.inkBlack};letter-spacing:-.01em}
.ap-prose h2:first-child{margin-top:0}
.ap-prose p{margin:0 0 14px;font-size:16px}
.ap-prose a{color:${C.chocolateBrown};font-weight:600}
.ap-codes{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:16px 0}
.ap-codes div{background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:14px 16px;font-size:14.5px}
.ap-codes b{display:block;color:${C.darkTeal};font-size:18px;letter-spacing:.04em}
.ap-next{margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.ap-next a{display:block;text-decoration:none;color:${C.spaceIndigo};background:${C.ivory};border:1px solid ${C.lightMutedTeal};border-radius:10px;padding:14px 16px;font-size:14.5px;transition:border-color .15s}
.ap-next a:hover{border-color:${C.teal}}
.ap-next b{display:block;color:${C.darkTeal};font-size:16px;margin-bottom:2px}
.ap-faqs{margin-top:56px;max-width:860px}
.ap-faqs h2{font-family:"Sentient",serif;font-size:clamp(28px,2.6vw,34px);font-weight:400;margin:0 0 6px;color:${C.inkBlack}}
.ap-faq{border-bottom:1px solid ${C.almondSilk}}
.ap-faq summary{list-style:none;cursor:pointer;padding:18px 40px 18px 0;font-weight:700;font-size:17px;color:${C.inkBlack};position:relative}
.ap-faq summary::-webkit-details-marker{display:none}
.ap-faq summary::after{content:"+";position:absolute;right:6px;top:14px;font-size:26px;font-weight:400;color:${C.chocolateBrown}}
.ap-faq[open] summary::after{content:"−"}
.ap-faq p{margin:0 0 18px;font-size:16px;max-width:760px}
.ap-credit{margin-top:28px;font-size:13.5px;color:${C.teal};max-width:860px}
.ap-credit a{color:${C.chocolateBrown}}
@media (max-width:860px){.ap-hero{padding-top:120px}.ap-search{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.ap-root *{transition:none!important}}
`;

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function AirportCodesPage() {
  const [data, setData] = useState<{ rows: AirportRow[]; countries: Record<string, string> } | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");
  const [cc, setCc] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [ready, setReady] = useState(false);

  /* load the airport index on demand so it stays out of the main bundle */
  useEffect(() => {
    let alive = true;
    import("../data/airports")
      .then((m) => alive && setData({ rows: m.AIRPORTS, countries: m.COUNTRIES }))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  /* shareable search: ?q=sin&c=SG */
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      setQ((p.get("q") ?? "").slice(0, 60));
      const c = (p.get("c") ?? "").toUpperCase();
      if (/^[A-Z]{2}$/.test(c)) setCc(c);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      const p = new URLSearchParams();
      if (q.trim()) p.set("q", q.trim());
      if (cc) p.set("c", cc);
      const qs = p.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
    } catch {
      /* ignore */
    }
  }, [q, cc, ready]);

  useEffect(() => setLimit(PAGE), [q, cc]);

  const index: Entry[] = useMemo(() => {
    if (!data) return [];
    return data.rows.map((row) => {
      const [iata, icao, name, city, iso, , local] = row;
      return {
        row, iata, icao, local, name: norm(name), city: norm(city),
        text: norm(`${name} ${city} ${data.countries[iso] ?? iso}`),
      };
    });
  }, [data]);

  const countryList = useMemo(
    () => (data ? Object.entries(data.countries).sort((a, b) => a[1].localeCompare(b[1])) : []),
    [data]
  );

  const results = useMemo(() => {
    const raw = q.trim();
    const code = raw.toUpperCase();
    const nq = norm(raw);
    const tokens = nq.split(/\s+/).filter(Boolean);
    const scored: { e: Entry; s: number }[] = [];
    for (const e of index) {
      if (cc && e.row[4] !== cc) continue;
      if (!raw) {
        scored.push({ e, s: 9 });
        continue;
      }
      let s = -1;
      if (e.iata === code) s = 0;
      else if (e.icao === code) s = 1;
      else if (e.local && e.local === code) s = 2;
      else if (code.length >= 2 && (e.iata.startsWith(code) || e.icao.startsWith(code))) s = 3;
      else if (e.city.startsWith(nq) || e.name.startsWith(nq)) s = 4;
      else if (tokens.every((t) => e.text.includes(t))) s = 5;
      if (s >= 0) scored.push({ e, s });
    }
    scored.sort(
      (a, b) =>
        a.s - b.s ||
        (a.e.row[5] === b.e.row[5] ? 0 : a.e.row[5] === "L" ? -1 : 1) ||
        a.e.row[3].localeCompare(b.e.row[3]) ||
        a.e.row[2].localeCompare(b.e.row[2])
    );
    return scored.map((x) => x.e);
  }, [index, q, cc]);

  const shown = results.slice(0, limit);
  const title = "Airport Code Finder for ASEAN & Global Air Freight | Saudex Global";
  const description =
    "Find IATA and ICAO airport identifiers for air-freight bookings across Southeast Asia and worldwide. Search airport names, cities, countries or codes.";
  const canonical = `${SITE}/tools/airport-codes/`;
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
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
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
      breadcrumbName="Airport Code Finder"
      schemaMarkup={schemaMarkup}
    />
    <main className="ap-root" id="main-content">
      <style>{css}</style>

      <section className="ap-hero">
        <div className="ap-wrap">
          <h1 className="ap-h1">Airport Code Finder for ASEAN and Global Air Freight</h1>
          <p className="ap-lede">
            Find IATA and ICAO identifiers for airports across Southeast Asia and worldwide. Search by airport, city or code, from Singapore Changi to Bangkok Suvarnabhumi. The directory uses the public-domain OurAirports dataset.
          </p>
          <p className="ap-lede sm">
            Booking ocean freight instead? Seaports use UN/LOCODE, a different identifier. A three-digit number printed at the start of an air waybill is an airline prefix, not an airport code.
          </p>
        </div>
      </section>

      <div className="ap-wrap">
        {/* --------------------------- search --------------------------- */}
        <section aria-label="Airport search">
          <div className="ap-search">
            <label className="ap-field">
              <span className="ap-lab">Airport, city, IATA or ICAO code</span>
              <input
                className="ap-in" name="airport-search" id="airport-search" type="search" autoComplete="off"
                placeholder="Try: SIN, WSSS, Singapore or Changi" value={q}
                onChange={(e) => setQ(e.target.value.slice(0, 60))}
              />
            </label>
            <label className="ap-field">
              <span className="ap-lab">Filter by country</span>
              <select className="ap-in" name="airport-country" id="airport-country" value={cc} onChange={(e) => setCc(e.target.value)}>
                <option value="">All countries</option>
                {countryList.map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
            </label>
          </div>

          <p className="ap-meta" aria-live="polite">
            {failed
              ? "We couldn’t load the airport list. Please reload the page."
              : !data
              ? "Loading airport data…"
              : results.length === 0
              ? "No matching airports."
              : `${results.length.toLocaleString("en-SG")} airport${results.length === 1 ? "" : "s"}${q.trim() || cc ? " found" : " listed"}`}
          </p>

          {data && results.length > 0 && (
            <div className="ap-tw">
              <table>
                <thead>
                  <tr>
                    <th scope="col">IATA</th>
                    <th scope="col">ICAO</th>
                    <th scope="col">Airport</th>
                    <th scope="col">City</th>
                    <th scope="col">Country</th>
                    <th scope="col">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((e) => {
                    const [iata, icao, name, city, iso, size, local] = e.row;
                    return (
                      <tr key={`${iata}-${icao}-${name}`}>
                        <td><span className="ap-code">{iata}</span></td>
                        <td>
                          <span className="ap-code">{icao || "—"}</span>
                          {local && <span className="ap-sub">Local: {local}</span>}
                        </td>
                        <td>{name}</td>
                        <td>{city || "—"}</td>
                        <td>{data.countries[iso] ?? iso}</td>
                        <td><span className={`ap-type${size === "L" ? " l" : ""}`}>{size === "L" ? "Large" : "Medium"}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {data && results.length === 0 && (
            <div className="ap-tw"><p className="ap-empty">No results for that search. Try a city name, part of the airport’s name, or a three- or four-letter code.</p></div>
          )}
          {results.length > shown.length && (
            <div className="ap-more">
              <button type="button" className="ap-btn" onClick={() => setLimit((n) => n + PAGE)}>
                Show more ({(results.length - shown.length).toLocaleString("en-US")} left)
              </button>
            </div>
          )}
        </section>

        {/* ---------------------------- guide ---------------------------- */}
        <div className="ap-body">
          <div className="ap-prose">
            <h2>IATA and ICAO identifiers: which one belongs on your booking?</h2>
            <p>
              On most air cargo bookings, the three-character IATA code identifies the airport: SIN for Singapore Changi, KUL for Kuala Lumpur, or BKK for Bangkok Suvarnabhumi. The same code appears on air waybills and flight schedules. Some codes identify a city rather than one airport, so confirm the exact cargo terminal when a city has multiple airports.
            </p>
            <p>
              ICAO identifiers contain four letters and are used for flight plans, air traffic control and weather services. Their regional prefixes help aviation systems distinguish locations, but cargo paperwork usually asks for the IATA code.
            </p>
            <div className="ap-codes" aria-label="Examples of IATA and ICAO codes">
              <div><b>SIN · WSSS</b>Singapore Changi Airport.</div>
              <div><b>KUL · WMKK</b>Kuala Lumpur International Airport.</div>
              <div><b>BKK · VTBS</b>Bangkok Suvarnabhumi Airport.</div>
              <div><b>SGN · VVTS</b>Tan Son Nhat International Airport, Ho Chi Minh City.</div>
            </div>
            <p>
              Some aviation authorities also assign local identifiers. If one is present in the source, this finder shows it beneath the ICAO code. It does not derive missing identifiers from airport names.
            </p>

            <h2>Why the right code matters on an air shipment</h2>
            <p>
              Airport identifiers tell the airline and forwarder where each air leg begins and ends. A mismatch can send cargo to the wrong terminal or disrupt a consolidation, especially where a city has separate passenger and cargo airports.
            </p>
            <p>
              Customs declarations may require a separate national port or location code. Confirm the correct value for the destination country with your customs broker.
            </p>
            <p>
              Once the route is confirmed, calculate the chargeable weight. Air carriers compare actual and volumetric weight; use our <a href="/tools/chargeable-weight-calculator/">chargeable-weight calculator</a> to estimate the billable figure for your cartons.
            </p>

            <h2>How to search</h2>
            <p>
              Search with a code, city or airport name. For example, SIN, WSSS, Singapore and Changi find Singapore Changi. Exact IATA and ICAO matches appear first, followed by partial code and name matches. Use the country filter to distinguish places with similar names.
            </p>
            <p>            Results show recorded IATA and ICAO identifiers, airport name, city, country and size category.</p>

            <h2>Where the data comes from</h2>
            <p>
              Airport names, codes and scheduled-service indicators come from OurAirports, a community-maintained database released into the public domain. This page lists its large and medium airports with IATA codes and scheduled service.
            </p>
            <p>
              Airport details can change as services open, close or move. Confirm the code and terminal with your carrier or forwarder before finalising a document.
            </p>

            <h2>Plan the next step in your shipment</h2>
            <div className="ap-next">
              <a href="/services/"><b>Explore freight services</b>Review air, sea and inland transport options for your cargo.</a>
              <a href="/tools/chargeable-weight-calculator/"><b>Estimate air chargeable weight</b>Calculate carton volume, volumetric weight and LCL revenue tons.</a>
              <a href="/tools/container-load-calculator/"><b>Plan a container load</b>Estimate carton or pallet capacity before you book.</a>
              <a href="/contact/"><b>Discuss your shipment</b>Send us the origin, destination and cargo details for a routing check.</a>
            </div>
          </div>

          <section className="ap-faqs" aria-labelledby="ap-faq-h">
            <h2 id="ap-faq-h">Airport-code questions from air-freight shippers</h2>
            {FAQS.map((f) => (
              <details className="ap-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <p className="ap-credit">
            Airport data source: OurAirports, released into the public domain (<a href="https://ourairports.com/data/" rel="noopener noreferrer">ourairports.com/data</a>).
          </p>
        </div>
      </div>
    </main>
    </>
  );
}