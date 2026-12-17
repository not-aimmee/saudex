import type { IndustryPageData } from "../industry-page";

export const plywoodData: IndustryPageData = {
  industry: "Plywood & Engineered Wood",
  heroEyebrow: "Industry Solutions",
  heroHeading: "Flat, Dry, and On Site When Your Build Needs It.",
  heroBody:
    "Plywood and engineered wood panels are bulky, moisture-sensitive, and easily damaged in transit. We supply and transport commercial, marine, and shuttering plywood, along with blockboard, MDF, and veneered panels, to contractors, furniture makers, and distributors with the grading, protection, and timing that construction schedules demand.",
  heroImage: "/images/plywood-hero.webp",
  heroImageAlt:
    "Stacks of plywood sheets strapped on pallets in a covered warehouse",
  heroStats: [
    { value: "24/7", label: "Dispatch desk availability" },
    { value: "98.5%", label: "Damage-free delivery rate" },
    { value: "200+", label: "Contractor and trade clients served" },
  ],
  sections: [
    {
      index: 1,
      tag: "Sourcing",
      heading: "Consistent Grades, Every Consignment",
      body:
        "We supply commercial plywood, marine plywood, film-faced shuttering ply, blockboard, MDF, and decorative veneered panels in standard and custom sizes and thicknesses. Each batch is checked for glue-line bond, moisture content, thickness tolerance, and surface finish before it leaves the warehouse. Your purchasing team gets one supplier, one price list, and the same grade every time you reorder.",
      image: "/images/plywood-1.webp",
      imageAlt:
        "Inspector measuring the thickness and moisture content of a plywood sheet",
      stats: [
        { value: "30+", label: "Panel types and sizes available" },
        { value: "100%", label: "Batches inspected before dispatch" },
      ],
      callout:
        "A panel is only as reliable as the glue line you cannot see.",
    },
    {
      index: 2,
      tag: "Bulk Logistics",
      heading: "Protected Transport for\nPanels and Boards",
      body:
        "Moisture, edge damage, and shifting loads are the main risks for panel cargo. We move plywood in covered trailers and curtain-siders, with edge protectors, strapping, and waterproof wrapping on every stack. Containerised loads are blocked and braced, and each delivery is recorded with a count, a condition check, and a digital proof of delivery.",
      image: "/images/plywood-2.webp",
      imageAlt:
        "Curtain-sided trailer being loaded with wrapped plywood pallets by forklift",
      stats: [
        { value: "0.5%", label: "Maximum damage tolerance" },
        { value: "97.8%", label: "On-time delivery" },
      ],
      callout:
        "Warped or water-stained panels do not go back on the shelf, they go back on your invoice.",
    },
    {
      index: 3,
      tag: "Compliance & Traceability",
      heading: "Legal Timber You Can Document",
      body:
        "Contractors and importers increasingly need proof that wood products come from legal and responsibly managed sources. We work with suppliers holding FSC and PEFC certification and keep batch-level records of origin. Each shipment is issued with the relevant chain-of-custody documents, formaldehyde emission declarations where applicable, and product test certificates.",
      image: "/images/plywood-3.webp",
      imageAlt:
        "Compliance officer checking chain-of-custody documents beside a stack of certified plywood",
      stats: [
        { value: "100%", label: "Batches traceable to origin" },
        { value: "2", label: "Major certification schemes supported" },
      ],
    },
  ],
  challenges: [
    {
      title: "Moisture Damage",
      body: "Rain, humidity, and wet storage can cause swelling and delamination. We use waterproof wrapping, covered transport, and dry holding areas, so panels arrive in the condition they left.",
    },
    {
      title: "Inconsistent Grades",
      body: "Mixed quality across batches leads to rework and rejected panels. Every lot is graded against agreed specifications, and a test record is shared with each order.",
    },
    {
      title: "Edge and Corner Damage",
      body: "Rough handling chips edges and ruins finished faces. Edge protectors, strapping, and stack separators are standard on every load.",
    },
    {
      title: "Project Schedule Pressure",
      body: "Late panels hold up formwork, fit-out, and installation crews. We plan staged deliveries to match your site programme and keep buffer stock for urgent call-offs.",
    },
    {
      title: "Certification and Import Requirements",
      body: "Timber legality rules and emission standards differ by market and keep changing. Our compliance team tracks them and prepares the documents each shipment needs.",
    },
    {
      title: "Quantity and Count Disputes",
      body: "Short deliveries and mixed counts slow down payments. Sheet counts and pallet records are taken at loading and delivery, and both are attached to the delivery record.",
    },
  ],
  faqs: [
    {
      q: "Which types of plywood and panels can you supply?",
      a: "We supply commercial plywood, marine plywood, film-faced shuttering plywood, blockboard, MDF, and decorative veneered panels. Standard sheet sizes and thicknesses are held in stock, and custom sizes can be arranged for larger orders.",
    },
    {
      q: "How do you protect plywood from moisture during transport?",
      a: "Panels are wrapped in waterproof sheeting, strapped with edge protection, and moved in covered trailers or sealed containers. Loads are checked for dryness at dispatch and condition at delivery, and any exceptions are recorded on the delivery note.",
    },
    {
      q: "Do you offer staged deliveries for construction projects?",
      a: "Yes. We can split large orders into scheduled drops to match your site programme, and we can hold reserved stock for call-off. Volumes and delivery dates can be adjusted with reasonable notice.",
    },
  ],
};