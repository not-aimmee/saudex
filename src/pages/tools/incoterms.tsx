import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { incoterms } from "../data";
import { breadcrumbs, faqPage, graph, organization, webPage } from "../data/schema";
import { SITE } from "../data/site";
import { useSeo } from "../data/useSeo";
import { Card, FaqList, Hero, Section, SectionHead, TableWrap} from "../components/ui";
import type { IncotermRule } from "../data";

const URL = `${SITE}/tools/incoterms/`;
const TITLE = "Incoterms 2020 Chart: All 11 Rules Explained | Saudex Global";
const DESC =
  "Compare all 11 Incoterms 2020 rules, including delivery, costs, insurance and risk transfer. Includes an ASEAN-focused guide for choosing terms on regional and worldwide shipments.";

const { rules, faqs } = incoterms;
const byCode = Object.fromEntries(rules.map((r) => [r.code, r])) as Record<string, IncotermRule>;
const ANY_ORDER = ["EXW", "FCA", "CPT", "CIP", "DAP", "DPU", "DDP"];
const SEA_ORDER = ["FAS", "FOB", "CFR", "CIF"];
const CARD_ORDER = ["EXW", "FCA", "FAS", "FOB", "CFR", "CIF", "CPT", "CIP", "DAP", "DPU", "DDP"];

type Mode = "sea" | "any";
type Main = "buyer" | "seller" | "either";
type Imp = "buyer" | "seller";

function suggest(mode: Mode, main: Main, imp: Imp): IncotermRule[] {
  return rules
    .filter((r) => (mode === "sea" ? true : r.scope === "any"))
    .map((r) => {
      let s = 0;
      s += imp === "seller" ? (r.importBy === "Seller" ? 6 : 0) : r.importBy === "Buyer" ? 4 : -4;
      if (main === "buyer") s += r.mainBy === "Buyer" ? 4 : 0;
      else if (main === "seller") s += r.mainBy === "Seller" ? 4 : 0;
      else s += r.mainBy === "Buyer" ? 2 : 1;
      s += r.popularity;
      if (mode !== "sea" && r.scope === "any") s += 0.5;
      if (mode === "sea" && r.scope === "sea") s += 0.6;
      if (imp === "seller" && r.code === "DDP") s += 4;
      return { r, s };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.r);
}

interface OptionProps<T extends string> {
  name: string;
  value: T;
  current: T;
  label: string;
  onChange: (v: T) => void;
}

function Option<T extends string>({ name, value, current, label, onChange }: OptionProps<T>) {
  return (
    <label className="opt">
      <input type="radio" name={name} value={value} checked={current === value} onChange={() => onChange(value)} />
      <span>{label}</span>
    </label>
  );
}

function Picker() {
  const [mode, setMode] = useState<Mode>("sea");
  const [main, setMain] = useState<Main>("buyer");
  const [imp, setImp] = useState<Imp>("buyer");
  const results = useMemo(() => suggest(mode, main, imp), [mode, main, imp]);

  return (
    <div className="picker">
      <div className="picker-grid">
        <div className="picker-q">
          <fieldset>
            <legend>1. How will the cargo move?</legend>
            <Option name="mode" value="sea" current={mode} onChange={setMode} label="Sea freight (port to port)" />
            <Option name="mode" value="any" current={mode} onChange={setMode} label="Air, road, rail or multimodal" />
          </fieldset>
          <fieldset>
            <legend>2. Who should book the main international leg?</legend>
            <Option name="main" value="buyer" current={main} onChange={setMain} label="The buyer books it" />
            <Option name="main" value="seller" current={main} onChange={setMain} label="The seller books it" />
            <Option name="main" value="either" current={main} onChange={setMain} label="No strong preference" />
          </fieldset>
          <fieldset>
            <legend>3. Who clears the import and pays the duty?</legend>
            <Option name="imp" value="buyer" current={imp} onChange={setImp} label="The buyer (importer of record)" />
            <Option name="imp" value="seller" current={imp} onChange={setImp} label="The seller" />
          </fieldset>
        </div>
        <div className="picker-r">
          <h3>Suggested terms</h3>
          <div aria-live="polite">
            {results.map((r, i) => (
              <div className="res" key={r.code}>
                <h4>
                  <span>
                    <a href={`#${r.code.toLowerCase()}`}>{r.code}</a> &mdash; {r.name}
                  </span>
                  {i === 0 && <span className="badge-top">Best match</span>}
                </h4>
                <p>{r.fit}</p>
                <div className="risk">
                  <strong>Risk passes:</strong> {r.risk}
                </div>
              </div>
            ))}
          </div>
          <p className="hint">
            These suggestions are a starting point for talking to your supplier, not legal advice. The published ICC rules and your sales contract always take priority.
          </p>
        </div>
      </div>
    </div>
  );
}

function ChartRow({ r }: { r: IncotermRule }) {
  return (
    <tr>
      <td className="rule">
        <a href={`#${r.code.toLowerCase()}`}>{r.code}</a>
        <small>{r.name}</small>
      </td>
      <td>{r.code === "EXW" ? "Buyer" : "Seller"}</td>
      <td>{r.mainBy}</td>
      <td>{r.ins}</td>
      <td>{r.importBy}</td>
      <td>{r.risk}</td>
    </tr>
  );
}

const MISTAKES: Array<[string, string]> = [
  ["Applying FOB or CIF to container handovers", "A container is normally handed to a carrier at a terminal before it is loaded aboard the vessel. FCA or CIP may describe that handover more accurately; if the parties choose FOB or CIF, spell out how terminal delivery and risk are handled."],
  ["Assuming a C-term seller carries risk to destination", "With CFR, CIF, CPT and CIP, the seller pays carriage to the named destination but risk transfers earlier at origin. Under CIF, the buyer may need to claim on the seller-arranged insurance during the voyage."],
  ["Assuming the CIF policy covers every loss", "CIF requires the minimum cover specified by the rule, not automatically comprehensive protection. Agree on broader cover in writing or arrange additional insurance if the cargo needs it."],
  ["Offering DDP before checking local requirements", "DDP assigns import clearance and applicable duties to the seller. Before promising it, confirm the seller can meet the destination country's registration, filing and tax requirements or appoint an eligible party."],
  ["Treating the Incoterm as a customs-valuation formula", "Customs valuation methods and treatment of freight or insurance vary by jurisdiction. Keep costs itemised and confirm the importing country's requirements with a broker or customs authority."],
  ["Using EXW when the buyer cannot clear export", "The buyer may not be able to complete export formalities in the seller's country. FCA at the seller's premises can make the export handover and clearance responsibilities clearer."],
  ["Leaving the named place or edition vague", "A code alone does not identify the delivery point. Put the rule, precise named place and edition in the contract, for example: \"FCA Port Klang container yard, Incoterms 2020\"."],
  ["Expecting an Incoterm to set payment or ownership", "The rules allocate delivery, costs and risk. Payment timing, transfer of title, remedies and governing law should be set out separately in the sales agreement."],
];



export default function IncotermsPage() {
  useSeo({
    title: TITLE,
    description: DESC,
    url: URL,
    jsonLd: graph(
      webPage(URL, TITLE, DESC),
      breadcrumbs([["Home", `${SITE}/`], ["Free tools", null], ["Incoterms 2020", URL]]),
      faqPage(faqs),
      organization(),
    ),
  });

  return (
    <>
      <Hero  title="Incoterms 2020: All 11 Rules Explained, with Chart and Picker">
        <p className="lead">
          Incoterms&reg; 2020 are eleven trade terms issued by the International Chamber of Commerce. They allocate delivery tasks, selected costs and risk between seller and buyer. Compare all eleven rules, use the quick picker to shortlist options, and read practical guidance for ASEAN and cross-border shipments.
        </p>
        <div className="pill-row">
          <span className="pill">11 rules compared</span>
          <span className="pill">FOB vs CIF</span>
          <span className="pill">Customs and shipping paperwork</span>
          <span className="pill">Common mistakes</span>
        </div>
      </Hero>


      <Section id="picker">
        <SectionHead eyebrow="Quick picker" title="Which Incoterm fits your shipment?">
          <p>Answer three questions and the picker suggests the three best-fitting terms to raise with your supplier.</p>
        </SectionHead>
        <Picker />
      </Section>

      <Section id="comparison" tint>
        <SectionHead eyebrow="Incoterms chart" title="Incoterms 2020 chart: who handles what under each rule">
          <p>
            The 2020 edition has two groups. Seven rules work for any mode of transport, including air, road, rail and containerized multimodal moves. Four rules (FAS, FOB, CFR and CIF) are for sea and inland waterway transport only. The columns show which party arranges and pays for each item. On a phone, scroll the table sideways.
          </p>
        </SectionHead>
        <TableWrap
          caption="Incoterms 2020 obligations by rule"
          head={
            <tr>
              <th>Rule</th><th>Export clearance</th><th>Main carriage</th><th>Insurance</th><th>Import clearance and duty</th><th>Risk passes</th>
            </tr>
          }
        >
          <tr className="group"><td colSpan={6}>Rules for any mode of transport (7)</td></tr>
          {ANY_ORDER.map((c) => <ChartRow key={c} r={byCode[c]} />)}
          <tr className="group"><td colSpan={6}>Rules for sea and inland waterway only (4)</td></tr>
          {SEA_ORDER.map((c) => <ChartRow key={c} r={byCode[c]} />)}
        </TableWrap>
        <p className="note">
          The buyer pays import duty under every rule except DDP. Want a landed-cost comparison of two offers on the same basis? <Link to="/contact/">Contact our team</Link>.
        </p>
      </Section>

      <Section id="fob-vs-cif">
        <SectionHead eyebrow="Most searched comparison" title="FOB vs CIF: what is the difference?">
          <p>
            In brief, FOB and CIF transfer risk at the same point: once the goods are on board at the named port of shipment. The difference is who arranges the ocean freight and insurance. For example, with &quot;FOB Port Klang&quot; the buyer arranges the main carriage; with &quot;CIF Rotterdam&quot; the seller pays freight and minimum insurance to Rotterdam, while risk still transfers at the loading port.
          </p>
        </SectionHead>
        <p>
          A buyer choosing FOB can select the carrier and negotiate the main-leg rate. A seller offering CIF controls the freight booking and provides the required insurance cover. When comparing offers, identify the freight, insurance and local charges in each price. Customs-value treatment is determined by the importing country's rules, not by the Incoterm alone.
        </p>
        <TableWrap
          caption="FOB compared with CIF under Incoterms 2020"
          head={<tr><th></th><th>FOB (Free On Board)</th><th>CIF (Cost, Insurance and Freight)</th></tr>}
        >
          {[
            ["Transport mode", "Sea and inland waterway only", "Sea and inland waterway only"],
            ["Delivery and risk transfer", "On board the vessel at the named loading port", "On board the vessel at the loading port, the same point"],
            ["Who books and pays ocean freight", "Buyer, usually through its forwarder or NVOCC", "Seller, to the named destination port"],
            ["Cargo insurance", "Neither party is obliged; the buyer carries the voyage risk", "Seller must buy minimum cover for at least 110% of contract value"],
            ["Control of carrier, routing and bill of lading", "Buyer", "Seller"],
            ["Export clearance", "Seller", "Seller"],
            ["Import clearance, duty and destination charges", "Buyer", "Buyer"],
            ["Invoice components", "Goods, export clearance and delivery on board; buyer arranges main freight", "Goods plus seller-arranged freight and minimum insurance to the named destination"],
            ["Better fit for containers", "FCA", "CIP"],
          ].map(([a, b, c]) => (
            <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>
          ))}
        </TableWrap>
      </Section>

      <Section id="asean-shipping" tint>
        <SectionHead eyebrow="ASEAN trade lane guide" title="Choosing Incoterms for an ASEAN export">
          <p>
            Shipments between Singapore, Malaysia, Thailand, Vietnam, Indonesia and other markets use the same Incoterms rules, but the best fit depends on your cargo, handover point, transport mode and ability to manage customs formalities. These examples are discussion points, not a one-size-fits-all recommendation.
          </p>
        </SectionHead>
        <TableWrap
          caption="How common rules divide responsibilities on an ASEAN-origin shipment"
          head={<tr><th>Term</th><th>Seller's role</th><th>Buyer's role</th></tr>}
        >
          {[
            ["EXW", "Makes the goods available at the named premises. Confirm how loading and export clearance will be completed.", "Arranges collection and most transport tasks, and may need local support to complete export formalities in the seller's country."],
            ["FCA", "Completes export clearance and hands the goods to the buyer's nominated carrier at the agreed place.", "Selects and pays for the main carriage, and manages import clearance and applicable duties."],
            ["FOB", "Clears export and delivers the goods on board the buyer-nominated vessel at the named loading port.", "Books the ocean leg and handles import requirements. FCA is generally a closer match for container-terminal handovers."],
            ["CIF", "Books and pays sea freight and the rule's minimum insurance to the named destination port; risk still transfers on board at origin.", "Takes transit risk after loading, handles import clearance and should review whether additional insurance is needed."],
            ["DAP", "Pays for and carries risk to the agreed destination, with goods ready for unloading; import clearance and duties are not included in the seller's obligations.", "Handles import clearance, unloading and applicable duties or taxes."],
            ["DDP", "Arranges delivery and takes responsibility for import clearance and applicable duties under the rule; confirm it can meet local requirements before agreeing.", "Receives the goods at the named place, ready for unloading, subject to the contract."],
          ].map(([code, seller, buyer]) => (
            <tr key={code}>
              <td className="rule"><a href={`#${code.toLowerCase()}`}>{code}</a></td>
              <td>{seller}</td>
              <td>{buyer}</td>
            </tr>
          ))}
        </TableWrap>
        <p className="note">
          For containerised cargo, compare FCA with FOB and CIP with CIF. State the exact terminal, warehouse or other delivery point, then confirm who can complete export and import filings in the relevant countries.
        </p>
      </Section>

      <Section id="customs-and-documents">
        <SectionHead eyebrow="Customs and compliance" title="Check local customs valuation and filing rules">
          <p>
            Incoterms allocate delivery tasks, selected costs and risk; they do not create a universal customs-valuation formula or replace country-specific declarations. The charges shown on a commercial invoice may be treated differently by the importing authority, so do not assume that freight or insurance can be excluded from customs value just because of the trade term.
          </p>
        </SectionHead>
        <div className="grid g2">
          <Card title="Keep the cost breakdown clear">
            <p>Show goods, freight, insurance and other charges separately where practical. Ask a broker how the destination country's valuation rules treat each item before preparing the import declaration.</p>
          </Card>
          <Card title="Check filings and deadlines separately">
            <p>Advance cargo information, security filings and supporting documents differ by country, transport mode and shipment. Confirm who submits each item, what data is needed and when it is due.</p>
          </Card>
        </div>
        <div className="note" style={{ marginTop: 22 }}>
          This is a practical summary, not legal or customs advice. Confirm current requirements with the destination authority or a qualified local broker. Incoterms&reg; is a registered trademark of the International Chamber of Commerce.
        </div>
      </Section>

      <Section tint>
        <SectionHead eyebrow="The basics" title="What an Incoterms rule settles, and what it does not">
          <p>
            An Incoterms rule is the three-letter code in your purchase order, such as FOB, CIF or DDP, that decides who pays for each part of the shipment and at what point loss or damage becomes the buyer&apos;s problem instead of the seller&apos;s. Each rule answers three questions: who arranges and pays for each leg and its paperwork, where delivery happens, and when risk passes from seller to buyer. Naming the place alongside the rule, for example &quot;FCA Ningbo CFS&quot; and not just &quot;FCA&quot;, removes most ambiguity.
          </p>
        </SectionHead>
        <div className="grid g2">
          <Card title="What the rules do not cover">
            <p>Incoterms say nothing about when title (ownership) passes, payment terms, what happens on breach of contract, or which law governs the sale. Those belong in the contract. They also do not set customs value on their own, although the rule you pick decides which costs sit inside the invoice price.</p>
          </Card>
          <Card title="The four groups at a glance">
            <p><strong>E (departure):</strong> EXW only. The seller makes goods available at its premises and does nothing more.</p>
            <p><strong>F (main carriage unpaid):</strong> FCA, FAS, FOB. The seller clears export and delivers at origin; the buyer pays the international leg.</p>
            <p><strong>C (main carriage paid):</strong> CPT, CIP, CFR, CIF. The seller pays carriage to destination, but risk still passes at origin.</p>
            <p><strong>D (arrival):</strong> DAP, DPU, DDP. The seller carries cost and risk to a named place in the buyer&apos;s country.</p>
          </Card>
        </div>
        <h3 style={{ marginTop: 30 }}>The C-rule trap: the seller pays the freight, but you carry the risk</h3>
        <p>
          Under CFR, CIF, CPT and CIP, the seller pays carriage to the destination, but delivery and risk transfer earlier at origin—when the goods are loaded or handed to the first carrier. &quot;CIF Rotterdam&quot; does not make the seller responsible for the cargo all the way to Rotterdam. If the shipment is damaged mid-voyage, the buyer already bears the risk. That is why insurance needs attention under C rules. CIF and CIP require seller-arranged cover at different default levels; under the other rules, the party carrying the risk should consider arranging its own policy.
        </p>
      </Section>

      <Section id="mistakes">
        <SectionHead eyebrow="Avoid costly errors" title="Common Incoterms mistakes" />
        <div className="grid g2">
          {MISTAKES.map(([t, d]) => (
            <Card key={t} title={t}><p>{d}</p></Card>
          ))}
        </div>
      </Section>

      <Section id="rules" tint>
        <SectionHead eyebrow="Rule by rule" title="All 11 Incoterms 2020 rules explained">
          <p>Each card covers delivery point, risk transfer, insurance duty, who clears export and import, and the cases where the rule fits best.</p>
        </SectionHead>
        <div className="rules">
          {CARD_ORDER.map((c) => {
            const r = byCode[c];
            return (
              <article className="rule-card" id={c.toLowerCase()} key={c}>
                <header>
                  <h3>{c} <span>&mdash; {r.name}</span></h3>
                  {r.scope === "sea" ? <span className="tag sea">Sea only</span> : <span className="tag">Any mode</span>}
                </header>
                <p><strong>Delivery:</strong> {r.deliv}</p>
                <p>{r.text}</p>
                <dl>
                  <dt>Risk passes</dt><dd>{r.risk}</dd>
                  <dt>Insurance</dt><dd>{r.ins}</dd>
                  <dt>Export clearance</dt><dd>{c === "EXW" ? "Buyer" : "Seller"}</dd>
                  <dt>Import and duty</dt><dd>{r.importBy}</dd>
                  <dt>Typical use</dt><dd>{r.typical}</dd>
                </dl>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="faq">
        <SectionHead eyebrow="FAQ" title="Incoterms, answered" />
        <FaqList faqs={faqs} />
      </Section>


      
    </>
  );
}
