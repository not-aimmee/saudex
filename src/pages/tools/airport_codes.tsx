import { useEffect, useMemo, useState } from "react";
// Type-only import (erased at build time). Adjust the path to wherever you place airports.ts.
import type { AirportRow } from "../data/airports";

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
    q: "What is the difference between an IATA code and an ICAO code?",
    a: "An IATA code has three characters (SIN, BLR, LAX) and is what you see on tickets, air waybills, flight schedules and baggage tags. An ICAO code has four letters (WSSS, VOBL, KLAX) and is used for flight plans, air traffic control and weather reports; its leading letters identify the region and country. Cargo paperwork uses the IATA code.",
  },
  {
    q: "Which airport code goes on an air waybill?",
    a: "The three-letter IATA code of the airport of departure and the airport of destination. Use the airport code, not a city code, unless your forwarder or airline asks for the city code. If you are unsure which airport of a multi-airport city your cargo should use, ask before you book.",
  },
  {
    q: "Is the airport code the same as a customs or port code?",
    a: "No. The airport code identifies the airport for the airline and the booking. Customs authorities keep their own lists of ports, offices and locations, and the code that goes on a customs declaration may be different. Your customs broker or forwarder can confirm the right one for your shipment.",
  },
  {
    q: "Which airports are in this index?",
    a: "Every large or medium airport in the OurAirports list that has an IATA code and scheduled passenger or cargo service, about 3,200 in all. Small airfields, heliports and airports without an IATA code are left out. The search results show only the codes the source actually records; none are guessed from the airport name.",
  },
  {
    q: "Can Saudex Global arrange air freight from any of these airports?",
    a: "Tell us the origin and destination airports, the cargo and its weight, and we will confirm what we can arrange and on which routing. Being listed here means an airport has scheduled service; it does not mean we have a direct service from every one of them.",
  },
  {
    q: "How current is this list?",
    a: "The list is a snapshot of the OurAirports data. Airports open, close and change codes from time to time, so confirm a code with your airline or forwarder before it is printed on a shipping document.",
  },
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */
const css = `
.ap-root{background:${C.parchment};color:${C.spaceIndigo};font-family:"GeneralSans",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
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

  useEffect(() => {
    document.title = "Airport Code Finder: IATA & ICAO Codes | Saudex Global";
  }, []);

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

  return (
    <main className="ap-root" id="main-content">
      <style>{css}</style>

      <section className="ap-hero">
        <div className="ap-wrap">
          <h1 className="ap-h1">Airport Code Lookup: IATA and ICAO Codes for Air Cargo</h1>
          <p className="ap-lede">
            Find the IATA and ICAO code of any large or medium airport with scheduled service. Search by city, airport name or code. All
            airport data comes from the public-domain OurAirports list.
          </p>
          <p className="ap-lede sm">
            Shipping by sea? Seaports use UN/LOCODE, a different code list. Seeing a three-digit number such as 176 or 157? That is an
            airline&rsquo;s air waybill prefix, the start of an AWB number, not an airport code.
          </p>
        </div>
      </section>

      <div className="ap-wrap">
        {/* --------------------------- search --------------------------- */}
        <section aria-label="Airport search">
          <div className="ap-search">
            <label className="ap-field">
              <span className="ap-lab">City, airport or code</span>
              <input
                className="ap-in" name="airport-search" id="airport-search" type="search" autoComplete="off"
                placeholder="Try SIN, WSSS, Singapore or Changi" value={q}
                onChange={(e) => setQ(e.target.value.slice(0, 60))}
              />
            </label>
            <label className="ap-field">
              <span className="ap-lab">Country</span>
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
              ? "The airport index could not be loaded. Please refresh the page."
              : !data
              ? "Loading the airport index…"
              : results.length === 0
              ? "No airports found."
              : `${results.length.toLocaleString("en-US")} airport${results.length === 1 ? "" : "s"}${q.trim() || cc ? " found" : " in the index"}`}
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
            <div className="ap-tw"><p className="ap-empty">Nothing matches that search. Try a city name, part of the airport name or a three- or four-letter code.</p></div>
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
            <h2>Which code to use: IATA for cargo documents, ICAO for flight operations</h2>
            <p>
              For air freight, use the three-character IATA code, such as SIN, BLR or LAX. It is the code on an air waybill, a booking, a
              flight schedule and a baggage tag. IATA assigns codes to airports and to some cities, and when a forwarder or an airline cargo
              desk talks about &ldquo;the airport code&rdquo;, this is the one they mean.
            </p>
            <p>
              The four-letter ICAO code belongs to flight plans, air traffic control and weather reports. Its first letter or two point to
              the region and country, which makes it unambiguous worldwide but rarely visible on cargo paperwork.
            </p>
            <div className="ap-codes" aria-label="Examples of IATA and ICAO codes">
              <div><b>SIN · WSSS</b>Singapore Changi. ICAO codes beginning with W cover Singapore, Malaysia and Indonesia.</div>
              <div><b>BLR · VOBL</b>Bengaluru. V marks South Asia.</div>
              <div><b>PVG · ZSPD</b>Shanghai Pudong. Z marks China.</div>
              <div><b>LAX · KLAX</b>Los Angeles. K marks the contiguous United States.</div>
            </div>
            <p>
              Some airports also carry a local code. In the United States this is the FAA identifier, which often but not always matches the
              IATA code. Where the source records one, it appears under the ICAO code in the results. Nothing here is guessed from the
              airport name.
            </p>

            <h2>Why the right code matters for an air shipment</h2>
            <p>
              The code decides where your rate applies. An air waybill names the origin and destination airports by IATA code, and a forwarder
              quotes airport to airport between those two points unless the booking is door to door. Using the wrong code is a quiet way to
              miss a consolidation: a city code where the airline wants an airport, or the passenger airport of a city whose cargo actually
              flies from a different one.
            </p>
            <p>
              Customs is a separate matter. An airport code does not replace the location or port code a customs declaration asks for, so
              confirm that one with your broker.
            </p>
            <p>
              Once the route is clear, work out the chargeable weight. Air freight is priced on the greater of actual and volumetric weight,
              and our <a href="/tools/chargeable_weight_calculator/">chargeable weight calculator</a> does the maths for your cartons.
            </p>

            <h2>How to search</h2>
            <p>
              Type a code or a place. SIN, WSSS, Singapore and Changi all find the same airport. An exact IATA code is ranked first, then an
              exact ICAO code, then a code that starts with what you typed, then matches on city or airport name. When a city name is shared,
              such as Portland in Oregon and in Maine, narrow the list with the country filter.
            </p>
            <p>Each result lists the IATA and ICAO codes, the airport size and the country.</p>

            <h2>Where the data comes from</h2>
            <p>
              Airport names, codes and scheduled-service flags come from OurAirports, a community-maintained database released into the
              public domain. The index holds every large or medium airport in that list that has an IATA code and scheduled service.
            </p>
            <p>
              Codes change now and then as airports open, close or are renamed, so check a code with your airline or forwarder before it is
              printed on a document.
            </p>

            <h2>Next steps for your shipment</h2>
            <div className="ap-next">
              <a href="/services/"><b>Air freight services</b>See how we move cargo by air, sea and land.</a>
              <a href="/tools/chargeable_weight_calculator/"><b>Chargeable weight calculator</b>CBM, volumetric and chargeable weight for your cartons.</a>
              <a href="/tools/container_load_calculator/"><b>Container load calculator</b>How many cartons or pallets fit a container.</a>
              <a href="/contact/"><b>Request a quote</b>Send us your origin, destination and cargo details.</a>
            </div>
          </div>

          <section className="ap-faqs" aria-labelledby="ap-faq-h">
            <h2 id="ap-faq-h">Airport code questions</h2>
            {FAQS.map((f) => (
              <details className="ap-faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <p className="ap-credit">
            Airport data: OurAirports, released into the public domain (<a href="https://ourairports.com/data/" rel="noopener noreferrer">ourairports.com/data</a>).
          </p>
        </div>
      </div>
    </main>
  );
}
