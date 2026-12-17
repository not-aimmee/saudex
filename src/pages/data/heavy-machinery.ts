import type { IndustryPageData } from "../industry-page";

export const heavyMachineryData: IndustryPageData = {
  industry: "Heavy Machinery & Equipment",
  heroEyebrow: "Industry Solutions",
  heroHeading: "Oversized Loads, Delivered Safely to the Site.",
  heroBody:
    "Excavators, cranes, loaders, generators, and process equipment are high in value, awkward in shape, and unforgiving of mistakes. We plan, supply, and transport heavy machinery for contractors, mining and energy operators, and equipment dealers with the route surveys, permits, rigging, and escorts that safe delivery requires.",
  heroImage: "/images/heavy-hero.webp",
  heroImageAlt:
    "Excavator being driven onto a lowbed trailer at a equipment yard",
  heroStats: [
    { value: "24/7", label: "Dispatch desk availability" },
    { value: "99.5%", label: "Incident-free deliveries" },
    { value: "150+", label: "Contractor and project clients served" },
  ],
  sections: [
    {
      index: 1,
      tag: "Sourcing",
      heading: "Equipment Matched to the Job",
      body:
        "We help you source new and used earthmoving machines, cranes, forklifts, compressors, generators, and industrial plant from verified manufacturers and dealers. Every unit is inspected before purchase or hire, with a condition report covering hours, service history, and structural checks. Your project team gets one point of contact for selection, documentation, and delivery.",
      image: "/images/heavy-1.webp",
      imageAlt:
        "Technician inspecting the undercarriage of a crawler excavator before shipment",
      stats: [
        { value: "40+", label: "Machine types supported" },
        { value: "100%", label: "Units inspected before dispatch" },
      ],
      callout:
        "The right machine on site is worth more than the cheapest one on paper.",
    },
    {
      index: 2,
      tag: "Heavy Haul Logistics",
      heading: "Engineered Transport for\nOversized Cargo",
      body:
        "Our fleet includes lowbed and extendable trailers, modular multi-axle platforms, and flatbeds, matched to the weight and dimensions of each machine. Every move starts with a route survey, axle-load calculation, and lashing plan. We arrange transport permits, police escorts, and crane or ramp loading, and each delivery is closed out with a condition report and a digital proof of delivery.",
      image: "/images/heavy-2.webp",
      imageAlt:
        "Lowbed trailer carrying a wheeled crane under escort on a highway",
      stats: [
        { value: "150t", label: "Maximum single-piece capacity" },
        { value: "97.9%", label: "On-time delivery" },
      ],
      callout:
        "An unplanned route is how a delivery becomes a delay, a fine, or a damaged machine.",
    },
    {
      index: 3,
      tag: "Compliance & Safety",
      heading: "Permits, Papers, and Safe Handling",
      body:
        "Moving oversized equipment involves road permits, customs clearance, and strict lifting standards. Our team handles transport permits, export and import documentation, and temporary import paperwork where needed. Rigging is carried out by trained crews under documented lift plans, and cargo insurance can be arranged for the full value of the equipment.",
      image: "/images/heavy-3.webp",
      imageAlt:
        "Rigging crew securing a bulldozer on a trailer with chains and load binders",
      stats: [
        { value: "100%", label: "Moves with a documented lift plan" },
        { value: "Full", label: "Cargo insurance available" },
      ],
    },
  ],
  challenges: [
    {
      title: "Route and Clearance Restrictions",
      body: "Bridges, overhead lines, and narrow roads can block an oversized move. We survey the route in advance and plan alternatives before the machine leaves the yard.",
    },
    {
      title: "Permit Delays",
      body: "Late permits hold up trucks and idle your project. Our team files early, tracks approvals, and aligns delivery dates to the permit window.",
    },
    {
      title: "Damage During Loading",
      body: "Most equipment damage happens during loading and securing. Trained crews, rated lashing, and documented photo records at pickup and delivery reduce that risk.",
    },
    {
      title: "Unverified Equipment Condition",
      body: "A machine that fails on site costs far more than its purchase price. We inspect units and share condition reports before you commit.",
    },
    {
      title: "Customs and Temporary Import Rules",
      body: "Equipment often crosses borders for a single project. We prepare the customs, temporary import, and re-export paperwork so units are not held at the border.",
    },
    {
      title: "Site Access and Offloading",
      body: "Soft ground and tight sites complicate unloading. We assess the delivery point in advance and arrange cranes, ramps, or ground protection where required.",
    },
  ],
  faqs: [
    {
      q: "What types of heavy machinery can you transport?",
      a: "We move excavators, bulldozers, wheel loaders, mobile and crawler cranes, forklifts, generators, compressors, and industrial plant. Trailer type and permit requirements are selected from the machine's weight, height, and width after a route and axle-load review.",
    },
    {
      q: "Do you arrange permits and escorts for oversized loads?",
      a: "Yes. We apply for the required transport permits, arrange escort vehicles where regulations call for them, and schedule moves within the permitted routes and times. You receive the permit copies and the move plan before dispatch.",
    },
    {
      q: "Can you help source machinery as well as deliver it?",
      a: "Yes. We can source new or used equipment from verified dealers and manufacturers, arrange an inspection, and handle documentation through to delivery. Condition reports are shared before purchase so you can decide with the full picture.",
    },
  ],
};