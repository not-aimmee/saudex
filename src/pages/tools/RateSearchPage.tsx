import { useRef, useState, type FormEvent } from "react";
import { rate } from "../data";
import { breadcrumbs, faqPage, graph, organization, webPage } from "../data/schema";
import { BRAND, QUOTE_EMAIL, SITE } from "../data/site";
import { useSeo } from "../data/useSeo";
import { Card,  FaqList, Hero, Section, SectionHead } from "../components/ui";

const URL = `${SITE}/tools/rate-search/`;
const TITLE = "Sea Freight Quotes for ASEAN and Worldwide Routes | Saudex Global";
const DESC =
  "Request FCL or LCL sea-freight pricing for ASEAN, intra-Asia and worldwide routes. Share your ports, cargo and ready date to receive routing, quote validity and charge details.";

const { lanes, worksheet, faqs } = rate;

interface FinderState {
  svc: string;
  origin: string;
  dest: string;
  equip: string;
  ready: string;
}

interface EnquiryState {
  name: string;
  email: string;
  company: string;
  role: string;
  freq: string;
  cc: string;
  phone: string;
  details: string;
}

type Notice = { kind: "ok" | "err"; text: string } | null;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const COUNTRY_CODES = [
  "+65 Singapore", "+1 US / Canada", "+91 India", "+86 China", "+84 Vietnam", "+66 Thailand", "+60 Malaysia",
  "+62 Indonesia", "+63 Philippines", "+880 Bangladesh", "+94 Sri Lanka", "+971 UAE", "+966 Saudi Arabia",
  "+81 Japan", "+44 United Kingdom", "+49 Germany", "+61 Australia",
];

function Worksheet() {
  const [checked, setChecked] = useState<Record<string, { a: boolean; b: boolean }>>({});

  const get = (item: string) => checked[item] ?? { a: false, b: false };
  const toggle = (item: string, col: "a" | "b") =>
    setChecked((c) => ({ ...c, [item]: { ...get(item), [col]: !get(item)[col] } }));

  const gaps: string[] = [];
  worksheet.forEach((item) => {
    const { a, b } = get(item);
    if (!a && !b) gaps.push(`Ask both providers to clarify: ${item}`);
    else if (a !== b) gaps.push(`Ask provider ${a ? "B" : "A"} to clarify: ${item}`);
  });

  return (
    <>
      <div className="ws" id="ws">
        <div className="h">Item</div>
        <div className="h c">Quote A</div>
        <div className="h c">Quote B</div>
        {worksheet.map((item) => (
          <FragmentRow key={item} item={item} value={get(item)} onToggle={toggle} />
        ))}
      </div>
      <div className="ws-out" aria-live="polite">
        {gaps.length ? (
          <>
            <h4>Points to confirm with your forwarder</h4>
            <ul>{gaps.map((g) => <li key={g}>{g}</li>)}</ul>
          </>
        ) : (
          <p><strong>Both offers address each checklist item.</strong> Compare the total charges, route and estimated transit before choosing.</p>
        )}
      </div>
    </>
  );
}

function FragmentRow({ item, value, onToggle }: { item: string; value: { a: boolean; b: boolean }; onToggle: (item: string, col: "a" | "b") => void }) {
  return (
    <>
      <div>{item}</div>
      <div className="c"><input type="checkbox" checked={value.a} onChange={() => onToggle(item, "a")} aria-label={`Quote A: ${item}`} /></div>
      <div className="c"><input type="checkbox" checked={value.b} onChange={() => onToggle(item, "b")} aria-label={`Quote B: ${item}`} /></div>
    </>
  );
}

export default function RateSearchPage() {
  useSeo({
    title: TITLE,
    description: DESC,
    url: URL,
    jsonLd: graph(
      webPage(URL, TITLE, DESC),
      {
        "@type": "Service",
        name: "Ocean freight quote (FCL and LCL)",
        provider: { "@type": "Organization", name: BRAND, url: `${SITE}/` },
        serviceType: "Ocean freight forwarding",
        areaServed: "Worldwide",
        url: URL,
      },
      breadcrumbs([["Home", `${SITE}/`], ["Free tools", null], ["Ocean freight quote", URL]]),
      faqPage(faqs),
      organization(),
    ),
  });

  const nameRef = useRef<HTMLInputElement>(null);
  const [finder, setFinder] = useState<FinderState>({ svc: "Ocean FCL, port to port", origin: "", dest: "", equip: "20ft dry", ready: "" });
  const [form, setForm] = useState<EnquiryState>({ name: "", email: "", company: "", role: "", freq: "", cc: COUNTRY_CODES[0], phone: "", details: "" });
  const [notice, setNotice] = useState<Notice>(null);

  const setField = <K extends keyof EnquiryState>(key: K, value: EnquiryState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const goToForm = (details: string, focusName = false) => {
    setField("details", details);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
    if (focusName) setTimeout(() => nameRef.current?.focus(), 500);
  };

  const onFinder = (e: FormEvent) => {
    e.preventDefault();
    goToForm(
      [
        `Service: ${finder.svc}`,
        `Origin port / city: ${finder.origin || "-"}`,
        `Destination port / city: ${finder.dest || "-"}`,
        `Equipment / cargo size: ${finder.equip}`,
        `Cargo-ready date: ${finder.ready || "-"}`,
        "Cargo description: ",
      ].join("\n"),
      true,
    );
  };

  const onEnquiry = (e: FormEvent) => {
    e.preventDefault();
    if (![form.name, form.email, form.phone, form.details].every((v) => v.trim())) {
      setNotice({ kind: "err", text: "Please complete the name, email, phone and shipment details fields." });
      return;
    }
    if (!EMAIL_RE.test(form.email)) {
      setNotice({ kind: "err", text: "That email address does not look right. Please check it." });
      return;
    }
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company || "-"}`,
      `Role: ${form.role || "-"}`,
      `Shipping frequency: ${form.freq || "-"}`,
      `Email: ${form.email}`,
      `Phone: ${form.cc} ${form.phone}`,
      "",
      "Shipment details:",
      form.details,
    ].join("\n");
    setNotice({ kind: "ok", text: `Thanks. Your email app should open with the request filled in. If it does not, write to ${QUOTE_EMAIL}.` });
    window.location.href = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent("Ocean freight quote request")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <Hero  title="Ocean Freight Quote: FCL and LCL">
        <p className="lead">
          Request FCL or LCL pricing for a shipment within Southeast Asia, across Asia or to a global destination. Share your ports, cargo details and ready date; our rate team will respond with routing, validity and a clear outline of included charges, normally within one business day.
        </p>
        <div className="finder">
          <div className="tabs"><span className="on">Ocean FCL</span><span>Ocean LCL</span><span>Air freight</span></div>
          <form className="frow" onSubmit={onFinder}>
            <div className="field">
              <label htmlFor="svc">Service</label>
              <select id="svc" value={finder.svc} onChange={(e) => setFinder({ ...finder, svc: e.target.value })}>
                <option>Ocean FCL, port to port</option><option>Ocean FCL, door to door</option><option>Ocean LCL</option><option>Air freight</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="origin">Origin port</label>
              <input id="origin" type="text" placeholder="e.g. Port Klang" value={finder.origin} onChange={(e) => setFinder({ ...finder, origin: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="dest">Destination port</label>
              <input id="dest" type="text" placeholder="e.g. Singapore or Rotterdam" value={finder.dest} onChange={(e) => setFinder({ ...finder, dest: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="equip">Container or volume</label>
              <select id="equip" value={finder.equip} onChange={(e) => setFinder({ ...finder, equip: e.target.value })}>
                <option>20ft dry</option><option>40ft dry</option><option>40ft high cube</option><option>LCL: weight and CBM to follow</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="ready">Cargo ready</label>
              <input id="ready" type="date" value={finder.ready} onChange={(e) => setFinder({ ...finder, ready: e.target.value })} />
            </div>
            <button className="btn btn-teal" type="submit">Get a quote</button>
          </form>
          <p className="hint" style={{ margin: "14px 0 0" }}>
            Not every carrier publishes live prices for every route. If a lane has no instant rate, this planner prepares a request for the team to check manually. <a href="#enquiry">Go to the full request form</a>
          </p>
        </div>
      </Hero>

      <Section id="pricing">
        <SectionHead eyebrow="Pricing basics" title="What goes into a sea-freight rate">
          <p>Rates are specific to the origin and destination, service scope and cargo-ready period. FCL is quoted by container; LCL is assessed using packed weight and volume.</p>
        </SectionHead>
        <div className="grid g4">
          <Card num={1} title="FCL: rate by equipment"><p>A full-container rate is quoted separately for 20-foot, 40-foot and 40-foot high-cube equipment, whether the box is full or not. Check the service scope and validity dates on the offer.</p></Card>
          <Card num={2} title="LCL: chargeable measure"><p>LCL pricing commonly uses a revenue-ton basis: the greater of weight in metric tonnes or volume in cubic metres, with origin and destination handling considered separately.</p></Card>
          <Card num={3} title="Review every charge line"><p>Check whether the offer includes base ocean freight and current carrier surcharges, and how origin and destination services are billed. Import duties, taxes and government charges depend on the destination and are separate from transport.</p></Card>
          <Card num={4} title="Route and timing matter"><p>Port pair, sailing schedule, available equipment, transshipment, service scope and booking period can all affect the final rate.</p></Card>
        </div>
      </Section>

      <Section id="lanes" tint>
        <SectionHead eyebrow="ASEAN and global lanes" title="Start with a commonly requested route">
          <p>Select a sample route to fill in the request form. These are starting points only; ask us about other origins and destinations too.</p>
        </SectionHead>
        <div className="grid g4">
          {lanes.map((l) => (
            <button
              key={l.title}
              type="button"
              className="lane"
              onClick={() => goToForm(`Service: Ocean freight\nOrigin: ${l.origin}\nDestination: ${l.dest}\nEquipment / cargo size: \nCargo-ready date: \nCargo description: `)}
            >
              <b>{l.title}</b>
              <span>Request routing and pricing</span>
            </button>
          ))}
        </div>
      </Section>

      <Section id="compare">
        <SectionHead eyebrow="Before you book" title="Compare the full scope, not just the headline rate">
          <p>Offers may use different service assumptions. Check the same details side by side before making a booking decision.</p>
        </SectionHead>
        <div className="grid g2">
          <div>
            <ul>
              <li><strong>Validity period.</strong> Confirm the rate covers your cargo-ready date and booking window.</li>
              <li><strong>Equipment and service.</strong> Match container size and whether the price is port-to-port or includes door services.</li>
              <li><strong>Routing and transit estimate.</strong> Compare direct sailings with transshipment options and check the planned schedule.</li>
              <li><strong>Included and excluded charges.</strong> Confirm surcharges and whether origin or destination items are fixed, estimated or billed separately.</li>
              <li><strong>Space and booking conditions.</strong> Ask how the offer applies if vessel capacity or equipment changes.</li>
            </ul>
            <p className="note">Customs duties and taxes are governed by the destination and are separate from the freight rate. Air cargo is generally rated by chargeable weight rather than container size.</p>
          </div>
          <div>
            <h3>Compare two quotes</h3>
            <p className="hint">Mark which items each offer confirms. Use the checklist to spot questions for your forwarder; it does not calculate rates or save your selections.</p>
            <Worksheet />
          </div>
        </div>
      </Section>

      <Section id="enquiry" tint>
        <SectionHead eyebrow="Request a quote" title="Share your route and cargo details">
          <p>Tell us the loading and discharge points, cargo, equipment or packed weight and volume, and when it will be ready. We will check the route and return a quote with its validity and charge scope.</p>
        </SectionHead>
        <form className="form-card" onSubmit={onEnquiry} noValidate>
          <div className="fgrid">
            <div className="field">
              <label htmlFor="f-name">Name <em>*</em></label>
              <input id="f-name" ref={nameRef} type="text" autoComplete="name" value={form.name} onChange={(e) => setField("name", e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email address <em>*</em></label>
              <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setField("email", e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="f-company">Company (optional)</label>
              <input id="f-company" type="text" autoComplete="organization" value={form.company} onChange={(e) => setField("company", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="f-role">I am (optional)</label>
              <select id="f-role" value={form.role} onChange={(e) => setField("role", e.target.value)}>
                <option value="">Choose one</option><option>An importer or exporter</option><option>A freight forwarder or agent</option><option>Shipping personal goods</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-freq">How often do you ship? (optional)</label>
              <select id="f-freq" value={form.freq} onChange={(e) => setField("freq", e.target.value)}>
                <option value="">Choose one</option><option>One shipment</option><option>A few times a year</option><option>About every month</option><option>Every week or more</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-phone">Phone number <em>*</em></label>
              <div className="phone-row">
                <select aria-label="Country code" value={form.cc} onChange={(e) => setField("cc", e.target.value)}>
                  {COUNTRY_CODES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <input id="f-phone" type="tel" autoComplete="tel-national" value={form.phone} onChange={(e) => setField("phone", e.target.value)} required />
              </div>
            </div>
            <div className="field full">
              <label htmlFor="f-details">Shipment details <em>*</em></label>
              <textarea
                id="f-details"
                value={form.details}
                onChange={(e) => setField("details", e.target.value)}
                placeholder="Origin and destination, cargo description, FCL size or LCL weight and volume, cargo-ready date, pickup and delivery locations"
                required
              />
              <span className="hint">Add as much shipment information as you have so the team can check the right service.</span>
            </div>
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn btn-primary" type="submit">Request a freight quote</button>
            <span className="hint">A reply normally arrives within one business day.</span>
          </div>
          {notice && <div className={`form-msg ${notice.kind}`} role="status">{notice.text}</div>}
        </form>
      </Section>

      <Section id="faq">
        <SectionHead eyebrow="FAQ" title="Ocean freight quotes, answered" />
        <FaqList faqs={faqs} />
      </Section>

      </>
  );
}
