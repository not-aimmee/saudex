import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { SEO } from '../../components/SEO'
import { SITE } from '../data/site'
import GlossaryDetail, { slugify, type GlossaryTerm } from './glossary-detail'

const glossary: Record<string, string[]> = {
  A: [
    'Ad Valorem Duty',
    'Advance Cargo Information (ACI)',
    'Advance Payment',
    'Agent',
    'Air Cargo Advance Screening (ACAS)',
    'Air Freight',
    'Air Waybill (AWB)',
    'Antidumping and Countervailing Duties (AD/CVD)',
    'Arrival Notice',
    'ASEAN Customs Declaration Document (ACDD)',
    'ASEAN Harmonised Tariff Nomenclature (AHTN)',
    'ASEAN Single Window (ASW)',
    'ASEAN Trade in Goods Agreement (ATIGA)',
    'ATA Carnet',
    'Attestation (Document Legalization)',
    'Authorized Economic Operator (AEO)',
    'Automated Commercial Environment (ACE)',
    'Automated Export System (AES)',
    'Automated Manifest System (AMS)',
  ],
  B: [
    'Backhaul',
    'Back-to-Back Letter of Credit',
    'Bank Guarantee',
    'Barter Trade',
    'Beneficiary',
    'Berth',
    'Bill of Entry',
    'Bill of Exchange (Draft)',
    'Bill of Lading (B/L)',
    'Blank Sailing',
    'Bonded Warehouse',
    'Booking Confirmation',
    'Break Bulk Cargo',
    'Bulk Cargo',
    'Bunker Adjustment Factor (BAF)',
    "Buyer's Agent",
  ],
  C: [
    'Cabotage',
    'Cargo',
    'Cargo Cut-Off',
    'Cargo Insurance',
    'Carriage and Insurance Paid To (CIP)',
    'Carriage of Goods by Sea Act (COGSA)',
    'Carriage Paid To (CPT)',
    'Carrier',
    'Cash Against Documents (CAD)',
    'Cash in Advance (CIA)',
    'Certificate of Analysis (COA)',
    'Certificate of Conformity (CoC)',
    'Certificate of Free Sale',
    'Certificate of Origin (CO)',
    'Chargeable Weight',
    'Chassis',
    'Clean Bill of Lading',
    'Cold Chain',
    'Commercial Invoice',
    'Commodity Trading',
    'Congestion Surcharge',
    'Consignee',
    'Consignment',
    'Consignor',
    'Consolidation',
    'Consular Invoice',
    'Container',
    'Container Freight Station (CFS)',
    'Container Seal',
    'Container Yard (CY)',
    'Cost and Freight (CFR)',
    'Cost, Insurance and Freight (CIF)',
    'Courier Shipping',
    'Cross-Border Trade',
    'Cross-Docking',
    'Cubic Meter (CBM)',
    'Currency Adjustment Factor (CAF)',
    'Customs',
    'Customs Account',
    'Customs Agent (Malaysia)',
    'Customs Bond',
    'Customs Broker',
    'Customs Clearance',
    'Customs Declaration',
    'Customs Examination',
    'Customs Permit',
    'Customs Permit (Singapore)',
    'Customs Power of Attorney (POA)',
    'Customs Trade Partnership Against Terrorism (C-TPAT)',
    'Customs Union',
    'Customs Valuation',
  ],
  D: [
    'Dagang Net (SMK)',
    'Dangerous Goods (DG)',
    'Dead Freight',
    'Declaring Agent (DA)',
    'Deconsolidation',
    'Delivered at Place (DAP)',
    'Delivered at Place Unloaded (DPU)',
    'Delivered Duty Paid (DDP)',
    'Delivery Order (D/O)',
    'De Minimis',
    'Demurrage',
    'Designated Areas (DA)',
    'Detention',
    'Distributor',
    'Documentary Collection',
    'Documentation Fee',
    'Documents against Acceptance (D/A)',
    'Documents against Payment (D/P)',
    'Door-to-Door',
    'Drayage',
    'Drop Shipping',
    'Dry Container',
    'Dunnage',
    'Dutiable Goods (Singapore)',
    'Duty and Tariff',
    'Duty Drawback',
    'Dwell Time',
  ],
  E: [
    'E-Commerce Shipping',
    'Electronic Data Interchange (EDI)',
    'Embargo',
    'End-User Certificate',
    'Entry Summary (CBP Form 7501)',
    'Escrow',
    'Estimated Time of Arrival (ETA)',
    'Estimated Time of Departure (ETD)',
    'Excise Duty',
    'Ex-Factory Price',
    'Export Declaration',
    'Export Documentation',
    'Exporter',
    'Export License (Export Permit)',
    'Express Freight',
    'Ex Works (EXW)',
  ],
  F: [
    'FAK (Freight All Kinds)',
    'FDA Prior Notice',
    'Feeder Vessel',
    'FEU (Forty-foot Equivalent Unit)',
    'First-Mile and Last-Mile Delivery',
    'Flat Rack Container',
    'FMCG (Fast-Moving Consumer Goods)',
    'Force Majeure',
    'Foreign-Trade Zone (Free Trade Zone, FTZ)',
    'Formal Entry',
    'Form D',
    'Free Alongside Ship (FAS)',
    'Free Carrier (FCA)',
    'Free Commercial Zone (FCZ)',
    'Free Industrial Zone (FIZ)',
    'Free on Board (FOB)',
    'Free Port (Singapore)',
    'Free Time',
    'Free Trade Agreement (FTA)',
    'Free Trade Zone (FTZ) Operator Licence',
    'Freight',
    'Freight Broker',
    'Freight Forwarder',
    'Freight Prepaid and Freight Collect',
    'Freight Quote',
    'Freight Rate',
    'Fulfilment',
    'Full Container Load (FCL)',
    'Full Truckload (FTL) and Less than Truckload (LTL)',
    'Fumigation Certificate',
  ],
  G: [
    'Gate-In and Gate-Out',
    'General Average',
    'General Cargo',
    'Generalized System of Preferences (GSP)',
    'General Order (G.O.) Warehouse',
    'General Rate Increase (GRI)',
    'Global Sourcing',
    'Good Distribution Practice (GDP)',
    'Gross Weight and Net Weight',
    'Groupage',
    'GST on Imports (Singapore)',
  ],
  H: [
    'HACCP (Hazard Analysis and Critical Control Points)',
    'Hague-Visby Rules',
    'Halal Certification',
    'Halal Malaysia Certification (JAKIM)',
    'Handling Charges',
    'Harbor Maintenance Fee (HMF)',
    'Harmonized System Code (HS Code)',
    'Harmonized Tariff Schedule (HTS)',
    'Haulage',
    'Hazardous Materials (HAZMAT)',
    'Health Certificate',
    'High Cube Container',
    'HoReCa',
    'House Air Waybill (HAWB)',
    'House Bill of Lading (HBL)',
    'Hub',
  ],
  I: [
    'IATA (International Air Transport Association)',
    'IMDG Code',
    'Importer',
    'Importer Exporter Code (IEC)',
    'Importer of Record (IOR)',
    'Importer Security Filing (ISF)',
    'Import GST Deferment Scheme (IGDS)',
    'Import Licence or Permit (Malaysia)',
    'Import Permit (Import License)',
    'In-Bond',
    'Inbound Logistics',
    'Incoterms',
    'Indirect Air Carrier (IAC)',
    'Inland Container Depot (ICD)',
    'Inland Haulage',
    'Inspection Certificate',
    'Institute Cargo Clauses (ICC)',
    'Insurance Certificate',
    'Intermodal Transport',
    'Internal Transaction Number (ITN)',
    'International Procurement',
    'Inventory Turnover',
    'Irrevocable Letter of Credit',
    'ISO Tank and Flexitank',
    'ISPM 15',
  ],
  J: [
    'Joint Venture (JV)',
    'Jumbo Bag (FIBC)',
    'Jurisdiction Clause',
    'Just-in-Time (JIT)',
  ],
  K: [
    'K1 (Customs Form No. 1)',
    'K2 (Customs Form No. 2)',
    'K3 (Customs Form No. 3)',
    'K8 (Customs Form No. 8)',
    'K9 (Customs Form No. 9)',
    'Key Account',
    'Kitting',
    'Knocked Down (KD)',
    'Known Shipper',
    'KPI (Key Performance Indicator)',
    'KYC (Know Your Customer)',
  ],
  L: [
    'Landed Cost',
    'Land Freight',
    'Lashing',
    'Last Free Day (LFD)',
    'Laytime',
    'LCL (Less than Container Load)',
    'Lead Time',
    'Letter of Credit (L/C)',
    'Letter of Indemnity (LOI)',
    'Letter of Intent (LOI)',
    'Licensed Manufacturing Warehouse (LMW)',
    'Licensed Warehouse (Malaysia)',
    'Liner Shipping',
    'Liquidation',
    'Logistics',
    'Logistics Service Provider (LSP)',
  ],
  M: [
    'Major Exporter Scheme (MES)',
    'Manifest',
    'Marine Insurance',
    'Marks and Numbers',
    'Master Air Waybill (MAWB)',
    'Master Bill of Lading (MBL)',
    'Merchandise Processing Fee (MPF)',
    'MFN (Most Favoured Nation) Tariff',
    'Minimum Order Quantity (MOQ)',
    'Montreal Convention',
    'Mother Vessel',
    'MOU (Memorandum of Understanding)',
    'Multimodal Transport',
  ],
  N: [
    'National Single Window',
    'Negotiable Bill of Lading',
    'Net Terms',
    'Networked Trade Platform (NTP)',
    'Non-Disclosure Agreement (NDA)',
    'Non-Tariff Barrier',
    'Non-Vessel Operating Common Carrier (NVOCC)',
    'No Objection Certificate (NOC)',
    'Notice of Readiness (NOR)',
    'Notify Party',
  ],
  O: [
    'Ocean Freight',
    'OEM and ODM',
    'On-Board Bill of Lading',
    'OOG (Out of Gauge)',
    'Open Account',
    'Open Top Container',
    'Original Bill of Lading',
    'Origin (Country of Origin)',
    'OS&D (Over, Short and Damaged)',
    'Outbound Logistics',
    'Overweight Surcharge',
  ],
  P: [
    'Packing List',
    'Pallet',
    'Partner Government Agency (PGA)',
    'Peak Season Surcharge (PSS)',
    'Performance Bond',
    'Phytosanitary Certificate',
    'Pickup and Delivery (P&D)',
    'Port',
    'Port Congestion',
    'Port of Discharge (POD)',
    'Port of Entry (POE)',
    'Port of Loading (POL)',
    'Pre-Carriage',
    'Preferential Duty',
    'Pre-Pull',
    'Pre-Shipment Inspection (PSI)',
    'Principal Customs Area (PCA)',
    'Private Label',
    'Proforma Invoice',
    'Prohibited and Restricted Goods',
    'Project Cargo and Heavy Lift',
    'Proof of Delivery (POD)',
    'Purchase Order (PO)',
  ],
  Q: [
    'Quality Control (QC)',
    'Quantity Discount',
    'Quarantine',
    'Quay',
    'Quota',
    'Quotation',
  ],
  R: [
    'Rail Freight',
    'Rate Sheet',
    'Reefer Container',
    'Re-export',
    'Regional Comprehensive Economic Partnership (RCEP)',
    'Release Order',
    'Request for Quotation (RFQ)',
    'Revenue Ton',
    'Reverse Logistics',
    'Risk Transfer',
    'Rollover',
    'Ro-Ro Shipping',
    'Royal Malaysian Customs Department (RMCD)',
    'Rules of Origin',
  ],
  S: [
    'Safety Data Sheet (SDS)',
    'Safety Stock',
    'Sales and Service Tax (SST)',
    'Sample Approval',
    'Sanctions',
    'Sea-Air Freight',
    'Sea Waybill (SWB)',
    'Secure Trade Partnership (STP)',
    'Shelf Life',
    'Shipment',
    'Shipper',
    'Shipping Bill',
    'Shipping Instructions (SI)',
    'Shipping Line',
    'Shipping Marks',
    'Shut Out',
    'Singapore Customs',
    'Singapore Food Agency (SFA) Requirements',
    'SKU (Stock Keeping Unit)',
    'Slot',
    'Sourcing Agent',
    'Special Areas (SA)',
    'Split Shipment',
    'Spot Rate and Contract Rate',
    'Standby Letter of Credit',
    'Straight Bill of Lading',
    'Strategic Goods Control',
    'Strategic Trade Act 2010 (STA)',
    'Strategic Trade Scheme (STS)',
    'Stuffing and Stripping',
    'Supplier',
    'Supplier Audit',
    'Supplier Development',
    'Supplier Qualification',
    'Supply Chain Management (SCM)',
    'Supply Chain Visibility',
    'Surcharge',
    'Surrender Bill of Lading',
    'SWIFT',
    'Switch Bill of Lading',
  ],
  T: [
    'Tally',
    'Tare Weight',
    'Telegraphic Transfer (T/T)',
    'Telex Release',
    'Temperature-Controlled Logistics',
    'Terminal Handling Charge (THC)',
    'Terms of Sale',
    'TEU (Twenty-foot Equivalent Unit)',
    'Third-Party Logistics (3PL)',
    'Through Bill of Lading',
    'Title',
    'Tracking and Tracing',
    'Trade Compliance',
    'Trade Credit Insurance',
    'Trade Facilitation',
    'Trade Finance',
    'TradeNet',
    'Transhipment Permit (Singapore)',
    'Transit Time',
    'Transloading',
    'Transshipment',
  ],
  U: [
    'UCP 600',
    'uCustoms',
    'ULD (Unit Load Device)',
    'Undervaluation',
    'Unique Entity Number (UEN)',
    'Unit Load',
    'UN Number',
    'Usance Letter of Credit',
  ],
  V: [
    'Value-Added Services (VAS)',
    'Value Added Tax (VAT) and Goods and Services Tax (GST)',
    'Vehicle Shipping (How to Ship a Car Overseas)',
    'Vendor',
    'Vendor Managed Inventory (VMI)',
    'Verified Gross Mass (VGM)',
    'Vessel',
    'Volumetric Weight (Dimensional Weight)',
    'Voyage Number',
  ],
  W: [
    'Warehouse Receipt',
    'Warehousing',
    'War Risk Surcharge',
    'Waybill',
    'WCO (World Customs Organization)',
    'Weight Break',
    'Wharfage',
    'White Label',
    'Wholesale and Distribution',
    'WTO (World Trade Organization)',
  ],
  X: [
    'XML',
    'X-Ray Screening',
  ],
  Y: [
    'Yard',
    'Yard Planning',
    'Yield Management',
    'York-Antwerp Rules',
  ],
  Z: [
    'Zero-GST Warehouse Scheme (ZGWS)',
    'Zero-Rated Supply',
    'Zone Skipping',
    'Zoning (Warehouse)',
  ],
}

const slugOverrides: Record<string, string> = {
  'Bill of Lading (B/L)': 'bill-of-lading-bl',
  'Letter of Credit (L/C)': 'letter-of-credit-lc',
  'OS&D (Over, Short and Damaged)': 'osd-over-short-and-damaged',
  "Buyer's Agent": 'buyers-agent',
  'Pickup and Delivery (P&D)': 'pickup-and-delivery-pd',
  'Delivery Order (D/O)': 'delivery-order-do',
  'Telegraphic Transfer (T/T)': 'telegraphic-transfer-tt',
  'Documents against Payment (D/P)': 'documents-against-payment-dp',
  'Documents against Acceptance (D/A)': 'documents-against-acceptance-da',
  'Vehicle Shipping (How to Ship a Car Overseas)': 'vehicle-shipping',
}

const allTerms: GlossaryTerm[] = Object.entries(glossary).flatMap(([letter, terms]) =>
  terms.map((name) => ({ name, letter, slug: slugOverrides[name] ?? slugify(name) })),
)

// Remembers the index page's scroll position and search text, so coming back from a
// term page (browser back button or the "Freight glossary" link) returns to the same spot.
const INDEX_STATE_KEY = 'glossary-index-state'
type IndexState = { y: number; query: string }
const isIndexPath = (path: string) => /^\/(glossary|glossary_dict|shipping-glossary)\/?$/.test(path)
let restoreNextIndexVisit = false

function readIndexState(): IndexState {
  try {
    const raw = sessionStorage.getItem(INDEX_STATE_KEY)
    if (raw) return { y: 0, query: '', ...JSON.parse(raw) }
  } catch {
    /* storage unavailable */
  }
  return { y: 0, query: '' }
}

function writeIndexState(patch: Partial<IndexState>) {
  try {
    sessionStorage.setItem(INDEX_STATE_KEY, JSON.stringify({ ...readIndexState(), ...patch }))
  } catch {
    /* storage unavailable */
  }
}

function usePathname() {
  const { pathname } = useLocation()
  const routerNavigate = useNavigate()

  const navigate = (href: string) => {
    const toIndex = isIndexPath(href)
    const fromIndex = isIndexPath(pathname)
    if (fromIndex && !toIndex) writeIndexState({ y: window.scrollY })
    if (toIndex && !fromIndex) restoreNextIndexVisit = true
    routerNavigate(href)
    if (!toIndex) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }

  return { pathname, navigate }
}

function GlossaryIndex({ navigate }: { navigate: (href: string) => void }) {
  const navigationType = useNavigationType()
  const shouldRestore = useRef(navigationType === 'POP' || restoreNextIndexVisit)
  const [query, setQuery] = useState(() =>
    shouldRestore.current ? readIndexState().query : '',
  )

  useLayoutEffect(() => {
    restoreNextIndexVisit = false
    if (!shouldRestore.current) {
      writeIndexState({ y: 0, query: '' })
      return undefined
    }
    const { y } = readIndexState()
    if (y <= 0) return undefined

    // Stop the browser's own scroll restoration from fighting ours.
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    // Keep re-applying the saved position for a short while. Anything else that scrolls to
    // the top after this component mounts (a global scroll-to-top, smooth scrolling, the page
    // not being tall enough yet) gets overridden. We give up as soon as the user scrolls.
    const restore = () => {
      if (Math.abs(window.scrollY - y) > 2) {
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
      }
    }
    restore()
    const interval = window.setInterval(restore, 50)
    const stop = () => window.clearInterval(interval)
    const timer = window.setTimeout(stop, 1200)
    const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
    userEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }))

    return () => {
      stop()
      window.clearTimeout(timer)
      userEvents.forEach((name) => window.removeEventListener(name, stop))
      window.history.scrollRestoration = previousRestoration
    }
  }, [])
  const normalizedQuery = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      allTerms.filter((term) => term.name.toLowerCase().includes(normalizedQuery)),
    [normalizedQuery],
  )
  const visibleLetters = new Set(filtered.map((term) => term.letter))
  const title = 'Freight and Logistics Glossary | Saudex Global'
  const description =
    'Search clear explanations of shipping, customs, freight and international trade terms found on freight quotes, invoices and import documents.'
  const canonical = `${SITE}/shipping-glossary/`

  return (
  <>
  <SEO
    title={title}
    description={description}
    canonical={canonical}
    breadcrumbName="Freight and Logistics Glossary"
    schemaMarkup={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
    }}
  />
  <main className="min-h-screen bg-white text-[#1f2a37]">
<section className="border-b border-[#254D58] bg-[#031926]">
        <div className="mx-auto max-w-[1500px] px-6 pb-7 pt-12 text-center md:px-10 md:pb-8 md:pt-24">
<h1 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-white md:text-5xl">
            Freight and Logistics Glossary
        </h1>
<p className="mx-auto mt-7 max-w-[1200px] text-lg leading-8 text-[#bbd6d1] md:text-xl">
            Easy-to-understand explanations of shipping, customs, and trade terms found on your freight quotes, invoices, and import documents. Search for a term or browse alphabetically.
        </p>

        <div className="relative mx-auto mt-8 max-w-[750px] md:mt-8">
          <label htmlFor="glossary-search" className="sr-only">
            Search the glossary
          </label>
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(event) => {
                setQuery(event.target.value)
                writeIndexState({ query: event.target.value })
              }}
            placeholder="e.g. Trade Net, Bill of Lading"
            className="h-[61px] w-full rounded-full border border-[#dde3ee] bg-white pl-5 pr-14 text-[18px] text-[#1f2a37] outline-none placeholder:text-[#6b7280] focus:border-[#004680]"
          />
          <svg
              aria-hidden="true"
              className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#254D58]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
        </div>

        <nav aria-label="Glossary alphabet">
          <div className="mx-auto mt-8 flex w-full max-w-[1100px] items-center justify-between">
            {Object.keys(glossary).map((letter) => (
              <a
                key={letter}
                href={`#letter-${letter}`}
               className={`text-sm font-normal sm:text-base md:text-2xl ${
  visibleLetters.has(letter)
    ? 'text-white hover:text-[#77aca2]'
    : 'pointer-events-none text-[#468189]/60'
}`}
              >
                {letter}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>

    <section className="mx-auto max-w-[1200px] px-6 py-[36px]">
      {filtered.length === 0 ? (
        <div className="rounded-sm bg-[#f2f5fa] py-20 text-center">
          <h2 className="text-2xl font-semibold">No matching terms</h2>
          <p className="mt-3 text-[#4b5563]">Try a different word or abbreviation.</p>
        </div>
      ) : (
        Object.keys(glossary).map((letter) => {
          const terms = filtered.filter((term) => term.letter === letter)
          if (!terms.length) return null

          return (
            <div id={`letter-${letter}`} key={letter} className="mb-10 scroll-mt-6">
              <h2 className="mb-7 text-3xl font-semibold tracking-[-0.025em] text-[#1f2a37]">{letter}</h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {terms.map((term) => (
                  <li key={term.slug}>
                    <a
                      href={`/glossary/${term.slug}/`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/glossary/${term.slug}/`)
                      }}
                      className="group flex min-h-[70px] items-center justify-between gap-4 rounded-md  bg-[#f2f5fa] px-6 py-4 text-[15px] leading-8 text-[#1f2a37] transition-colors duration-200 hover:bg-[#254D58] hover:text-[#FFFFFF]"
                    >
                      <span>{term.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })
      )}
    </section>
  </main>
  </>
)
}

export default function ShippingGlossary() {
  const { pathname, navigate } = usePathname()
  const detailSlug = pathname.match(/^\/glossary\/([^/]+)\/?$/)?.[1]

  if (detailSlug) {
    const term =
      allTerms.find((item) => item.slug === detailSlug) ??
      allTerms.find((item) => slugify(item.name) === detailSlug) ?? {
        name: detailSlug.replaceAll('-', ' '),
        slug: detailSlug,
        letter: detailSlug.charAt(0).toUpperCase(),
      }

    return <GlossaryDetail term={term} allTerms={allTerms} navigate={navigate} />
  }

  return <GlossaryIndex navigate={navigate} />
}