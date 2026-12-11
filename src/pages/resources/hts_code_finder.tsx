import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { hts } from "../data";
import { breadcrumbs, faqPage, graph, organization, webPage } from "../data/schema";
import { SITE } from "../data/site";
import { useSeo } from "../data/useSeo";
import { Card,  FaqList, Hero, Section, SectionHead, TableWrap, TocBar,  } from "../components/ui";

const URL = `${SITE}/hts-code-finder/`;
const TITLE = "Global HS Code Guide: Explore Product Classifications | Saudex Global";
const DESC =
  "Explore the international Harmonized System by product description or chapter. Learn how six-digit HS codes relate to national tariff schedules and find official ASEAN and WTO tariff resources.";

const { sections, faqs } = hts;

const HOW_TO_STEPS: Array<[string, string]> = [
  ["Describe the goods", "Search by product type or material, or enter a chapter, heading or six-digit HS code."],
  ["Review the chapter context", "Check relevant headings, section notes and chapter notes before settling on a classification."],
  ["Confirm the importing country's full code", "Use the official tariff schedule for the destination; national code extensions and formats vary."],
  ["Check origin and trade rules", "Verify whether origin documentation or a preferential trade agreement affects the import treatment."],
  ["Plan the full shipment cost", "Ask a local broker to check applicable duties, taxes and other import charges, then add freight and insurance."],
];

const TRY_TERMS: Array<[string, string]> = [
  ["coffee and spices", "coffee"], ["rice and grains", "cereals"], ["rubber products", "rubber"],
  ["textiles", "textiles"], ["electronics", "electrical"], ["ceramic tiles", "ceramic"],
];

const GRI: Array<[string, string]> = [
  ["GRI 1", "Start with the heading terms and the relevant section or chapter notes; these legal texts define the scope of headings."],
  ["GRI 2", "This rule addresses incomplete or unassembled articles and goods made from mixtures or combinations of materials."],
  ["GRI 3", "If goods could fit more than one heading, apply the rule's sequence: specificity, essential character where applicable, then numerical order."],
  ["GRI 4", "Goods not classifiable under the preceding rules are placed with the goods to which they are most akin."],
  ["GRI 5", "The rules cover certain specially shaped cases and packing materials presented with the goods."],
  ["GRI 6", "Use the same principles at subheading level, comparing only subheadings at the same level."],
];

const STEPS: Array<[string, string]> = [
  ["Describe the goods", "Use the product's function, material and level of processing—for example, a granite slab or a knitted cotton shirt. You can also search by chapter, heading or six-digit HS code."],
  ["Read the heading and notes", "Move through the relevant chapter and consider the complete heading wording together with its legal notes."],
  ["Check the national tariff line", "After identifying a possible HS subheading, consult the destination country's official tariff schedule for any additional digits, units and local notes."],
  ["Verify origin and eligibility", "Origin rules and trade-agreement preferences are separate checks. Confirm the product's origin and supporting documents with a broker or customs authority."],
  ["Build the landed-cost estimate", "Use current official sources and local advice to identify possible duties, taxes and fees, then include freight, insurance and handling."],
  ["Keep the product evidence", "Save specifications, composition, product images and the reasoning behind your proposed code. Review it when the product or relevant rules change."],
];

const MISTAKES: Array<[string, string]> = [
  ["Copying a supplier's code without checking.", "The shared HS portion is a useful starting point, but local tariff extensions and classification practices may differ at destination."],
  ["Keeping a code after the goods change.", "Changes to material, function, processing or presentation can affect the correct heading."],
  ["Overlooking legal notes.", "Section or chapter notes may narrow a heading or direct goods to a different classification."],
  ["Using only the international digits.", "The six-digit HS level may not be enough for a customs declaration; check the complete code required by the importing country."],
  ["Assuming every country uses the same extra chapters.", "National schedules can include additional lines or special provisions that are not part of the shared international HS structure."],
  ["Missing local units and measures.", "A destination tariff line may request particular quantities or supplementary units. Follow the official schedule and declaration guidance."],
];

function ChapterBrowser({ query }: { query: string }) {
  const t = query.trim().toLowerCase();
  const digits = t.replace(/[^0-9]/g, "");

  const { visible, hits } = useMemo(() => {
    let count = 0;
    const out = sections
      .map((s) => {
        const chapters = s.chapters.filter((c) => {
          if (!t) return true;
          const text = `chapter ${String(c.ch).padStart(2, "0")} ${c.title} ${s.title}`.toLowerCase();
          const ok = text.includes(t) || (digits.length >= 2 && String(c.ch).padStart(2, "0") === digits.slice(0, 2));
          if (ok) count += 1;
          return ok;
        });
        return { ...s, chapters };
      })
      .filter((s) => s.chapters.length > 0);
    return { visible: out, hits: count };
  }, [t, digits]);

  return (
    <>
      <p className="results-bar" aria-live="polite">
        {t
          ? hits
            ? `${hits} chapter${hits === 1 ? "" : "s"} match “${query.trim()}”. Check the importing country's official tariff schedule for its complete national code.`
            : "No chapter title matches. Try a broader product or material term, then consult an official tariff source for the destination."
          : ""}
      </p>
      {visible.map((s) => (
        <details className="sec" key={`${s.num}-${t ? "q" : "all"}`} open={t ? true : undefined}>
          <summary>
            <span>Section {s.num}: {s.title}</span>
            <small>{s.chapters.length} chapter{s.chapters.length === 1 ? "" : "s"}</small>
          </summary>
          <ul className="chs">
            {s.chapters.map((c) => (
              <li key={c.ch} className={t ? "hit" : undefined}>
                <b>Chapter {String(c.ch).padStart(2, "0")}</b>
                <span>{c.title}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  );
}

export default function HtsCodeFinderPage() {
  useSeo({
    title: TITLE,
    description: DESC,
    url: URL,
    jsonLd: graph(
      webPage(URL, TITLE, DESC),
      breadcrumbs([["Home", `${SITE}/`], ["Free tools", null], ["HTS code lookup", URL]]),
      {
        "@type": "HowTo",
        name: "How to look up an HTS code",
        step: HOW_TO_STEPS.map(([name, text]) => ({ "@type": "HowToStep", name, text })),
      },
      faqPage(faqs),
      organization(),
    ),
  });

  const [query, setQuery] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById("chapters")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Hero title="Global HS Code Guide: Explore the Harmonized System">
        <p className="lead">Browse the shared international HS structure by chapter or product description, then verify the complete tariff code and import requirements with the destination country's official sources.</p>
        <div className="search-card">
          <form role="search" onSubmit={onSubmit}>
            <label htmlFor="hts-q" style={{ fontSize: "1rem" }}>What are you shipping? Search by product, material, HS code or chapter</label>
            <div className="search-row" style={{ marginTop: 10 }}>
              <input id="hts-q" type="text" autoComplete="off" placeholder="e.g. coffee, rubber goods, 6802.23 or 85" value={query} onChange={(e) => setQuery(e.target.value)} />
              <button className="btn btn-primary" type="submit">Search chapters</button>
              <a className="btn btn-ghost" href="https://atr.asean.org/" target="_blank" rel="noopener noreferrer">ASEAN Trade Repository</a>
              <a className="btn btn-ghost" href="https://ttd.wto.org/en" target="_blank" rel="noopener noreferrer">WTO Tariff &amp; Trade Data</a>
            </div>
          </form>
          <p className="hint" style={{ marginTop: 12 }}>
            Search by what the goods are, their material and how they are made—not just a brand or model. This browser helps you explore chapters; it does not determine a customs classification or show duty rates.
          </p>
          <div className="try">
            Try:{" "}
            {TRY_TERMS.map(([label, term]) => (
              <button key={label} type="button" onClick={() => setQuery(term)}>{label}</button>
            ))}
          </div>
        </div>
        <p style={{ marginTop: 22, color: "#d9ebe9", maxWidth: 860 }}>
          The Harmonized System (HS) provides a common international framework through six-digit subheadings. Customs authorities publish their own detailed tariff schedules, which may add national digits, statistical lines and local measures. Use the ASEAN Trade Repository for regional tariff resources and the WTO Tariff &amp; Trade Data portal for global reference data; always confirm requirements with the official authority for the importing country.
        </p>
      </Hero>

      <TocBar links={[["#chapters", "Browse HS chapters"], ["#how-to", "How to research a code"], ["#compare", "HS and national codes"], ["#classification", "Classification basics"], ["#faq", "FAQ"]]} />

      <Section id="chapters">
        <SectionHead eyebrow="Browse the global HS structure" title="Explore chapters by product family">
          <p>
            The shared HS nomenclature is arranged into 21 sections and chapter numbers 01 to 97, with Chapter 77 reserved. If you know a product family, begin with its likely chapter, open a section for context or filter the list above.
          </p>
        </SectionHead>
        <ChapterBrowser query={query} />
        <p className="hint">
          The chapter titles shown here follow the shared HS structure. National tariff schedules may extend the international nomenclature or contain additional lines and measures; Chapters 98 and 99, for example, can be used for national provisions and are not part of the common six-digit HS framework. Check the current schedule published for the importing country.
        </p>
      </Section>

      <Section id="how-to" tint>
        <SectionHead eyebrow="Step by step" title="How to research a product's HS classification" />
        <div className="grid g3">
          {STEPS.map(([t, d], i) => <Card key={t} num={i + 1} title={t}><p>{d}</p></Card>)}
        </div>
      </Section>

      <Section id="compare">
        <SectionHead eyebrow="Know the difference" title="International HS code and national tariff lines">
          <p>The international HS framework is harmonised through six digits. Each customs territory may publish additional digits or statistical subdivisions for its own import and export procedures, so use the code format requested by the relevant authority.</p>
        </SectionHead>
        <TableWrap caption="How HS and national tariff codes relate" head={<tr><th>Code level</th><th>Typical detail</th><th>Where to verify it</th></tr>}>
          <tr><td className="rule">International HS</td><td>Six-digit subheading shared as the international base</td><td>Review the HS heading and notes, then use them as a starting point for the destination schedule.</td></tr>
          <tr><td className="rule">National tariff line</td><td>May add digits, statistical subdivisions or local provisions; formats vary</td><td>Use the importing country's current official customs tariff or government trade portal.</td></tr>
          <tr><td className="rule">Duty and import measures</td><td>Depend on national classification, origin, trade arrangements and current measures</td><td>Confirm with the destination authority or a qualified local customs broker.</td></tr>
        </TableWrap>
      </Section>

      <Section id="classification" tint>
        <SectionHead eyebrow="Classification guide" title="How to approach HS classification" />
        <h3>The six-digit HS base and country-specific extensions</h3>
        <p>Customs authorities use product classifications to apply their tariff schedules and other import measures. The international HS structure identifies goods through six-digit subheadings; countries and customs territories can add further digits or subdivisions. A correct code depends on the product's composition, function, processing and the legal notes in the applicable schedule.</p>
        <p>For example, the HS hierarchy moves from a chapter to a heading and then to a six-digit subheading. A processed granite product may fall within heading 6802, with subheading 6802.23 covering certain granite products. The final national tariff line must be checked in the destination country's schedule:</p>
        <ul>
          <li><strong>68</strong>: chapter covering stone, plaster, cement and related products</li>
          <li><strong>6802</strong>: heading for worked monumental or building stone</li>
          <li><strong>6802.23</strong>: international HS subheading for certain granite products</li>
          <li><strong>After six digits</strong>: consult the importing country's tariff schedule for any national extension or additional requirements</li>
        </ul>

        <h3 style={{ marginTop: 30 }}>Use the General Rules of Interpretation</h3>
        <p>Do not select a code only because its label sounds similar. The HS General Rules of Interpretation (GRI) provide an ordered method for reading headings and resolving classification questions; apply them with the relevant legal notes and national guidance.</p>
        <div className="grid g3">
          {GRI.map(([t, d]) => <div className="card" key={t}><h4>{t}</h4><p>{d}</p></div>)}
        </div>

        <h3 style={{ marginTop: 30 }}>Six common classification mistakes</h3>
        <ul>
          {MISTAKES.map(([t, d]) => <li key={t}><strong>{t}</strong> {d}</li>)}
        </ul>

        <h3 style={{ marginTop: 30 }}>Confirm who is accountable in the destination market</h3>
        <p>Importer, exporter and declarant responsibilities differ by jurisdiction and transaction. A broker or freight forwarder may assist with research and filing, but the party legally responsible under local rules should verify the classification and supporting information. Keep a record of the product specification, heading and notes considered, and the reasoning used; review it if the goods or rules change.</p>

        <h3 style={{ marginTop: 30 }}>Use official decisions for difficult cases</h3>
        <p>If two headings appear plausible or the decision has significant commercial impact, look for classification guidance and published customs decisions from the relevant jurisdiction. Some authorities offer advance or binding rulings; availability, application requirements and timing vary. A qualified local broker can help assess whether a ruling request is appropriate.</p>

        <h3 style={{ marginTop: 30 }}>When to bring in a licensed customs broker</h3>
        <ul>
          <li>The goods are composite or multi-function and GRI 3 is in play</li>
          <li>The duty gap between two plausible codes is large</li>
          <li>Trade remedies, safeguards or other additional measures may apply</li>
          <li>The goods are controlled by a product-safety, health, agriculture or other regulator</li>
          <li>A customs authority has asked for more information or challenged the proposed classification</li>
        </ul>
        <p className="note">
          <strong>How Saudex Global can help.</strong> We coordinate freight and shipping paperwork and can help connect you with customs professionals in the destination market. Confirm classification and filing responsibilities with the relevant authority or qualified local broker.
        </p>
      </Section>

      <Section id="faq">
        <SectionHead eyebrow="FAQ" title="Global HS code questions" />
        <FaqList faqs={faqs} />
        <div className="note warn" style={{ marginTop: 28 }}>
          <strong>Disclaimer.</strong> This page is general information about the international HS structure, not a tariff lookup, classification ruling or customs advice. It does not display duty rates. National classifications, import charges and legal responsibilities vary; verify the current requirements with the importing country's official sources or a qualified customs broker.
        </div>
      </Section>

      <Section tint>
        <SectionHead eyebrow="Next step" title="Plan an ASEAN or international freight route">
          <p>Once you have checked the classification with the destination market, organise the transport and documentation for your route.</p>
        </SectionHead>
        <div className="grid g4">
          {[["Vietnam to Singapore", "Regional ocean freight FCL and LCL"], ["Thailand to Malaysia", "ASEAN sea-freight route"], ["Singapore to Australia", "ASEAN to Oceania freight"], ["Vietnam to Europe", "Worldwide ocean freight"]].map(([t, d]) => (
            <Link key={t} className="tool-link" to="/tools/rate-search#enquiry"><b>{t}</b><span>{d}</span></Link>
          ))}
        </div>
      </Section>

        </>
  );
}
