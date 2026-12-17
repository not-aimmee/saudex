import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "verified-gross-mass-vgm": {
    "eyebrow": "Freight glossary",
    "title": "Verified Gross Mass (VGM): SOLAS Rule, Method 1 vs Method 2, Deadlines and How to Submit | Saudex Global",
    "metaDescription": "VGM is the verified total weight of a packed container required before it is loaded on a vessel. Learn the SOLAS requirement, the two methods, who is responsible, how to submit VGM and the consequences of missing it.",
    "summary": "Verified Gross Mass (VGM) is the verified total weight of a packed container, which the shipper must provide to the carrier and terminal before the container is loaded on a vessel.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Verified Gross Mass?",
        "paragraphs": [
          "Since 1 July 2016, the SOLAS convention has required a verified weight for every packed export container loaded on a vessel. The aim is to prevent accidents caused by misdeclared container weights. The VGM includes the cargo, packaging, dunnage and securing materials, plus the container's tare weight."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Verified Gross Mass works",
        "subsections": [
          {
            "title": "Who is responsible",
            "paragraphs": [
              "The shipper named on the bill of lading is responsible for providing the VGM, even if a forwarder or packer submits it on its behalf."
            ]
          },
          {
            "title": "Two methods",
            "bullets": [
              "Method 1: weigh the packed and sealed container, using calibrated and certified equipment.",
              "Method 2: weigh all packages and cargo items, add the weight of pallets, dunnage and securing material and the container's tare weight, using a certified process."
            ],
            "paragraphs": [
              "Some countries and carriers have rules on which method is allowed for certain cargo, and may require approvals for Method 2. Check local requirements."
            ]
          },
          {
            "title": "What a VGM submission includes",
            "bullets": [
              "Container number and booking reference",
              "Verified weight in kilograms",
              "The method used",
              "Name and signature (or electronic authorisation) of the responsible person",
              "Date and weighing details, as required"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Weigh the packed container (Method 1) or calculate using certified weights (Method 2).",
              "Record the result and the method.",
              "Submit the VGM to the carrier or terminal electronically or through the portal.",
              "Meet the carrier's VGM cut-off.",
              "Make sure the VGM matches the information in the shipping instructions."
            ]
          },
          {
            "title": "Consequences of missing or wrong VGM",
            "bullets": [
              "The container will not be loaded, and may be rolled.",
              "Storage and handling fees.",
              "Possible fines in some countries.",
              "Safety risks if weights are wrong."
            ]
          },
          {
            "title": "VGM vs gross weight on documents",
            "paragraphs": [
              "The VGM is the verified weight of the whole packed container. The gross cargo weight shown on the packing list or bill of lading may differ, as it does not include the container's tare weight or other items."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "VGM applies to containers loaded in ports worldwide, including Singapore, Malaysia, the Gulf, India and China. Local authorities may set tolerances for differences between declared and measured weights and rules on weighing facilities."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Verified Gross Mass matters",
        "paragraphs": [
          "Accurate weights protect crews, vessels and cargo. Missing the cut-off causes delays, so build VGM into your export checklist."
        ]
      },
      {
        "id": "example",
        "title": "Verified Gross Mass example",
        "paragraphs": [
          "An exporter packs a container, drives it over a certified weighbridge and submits a VGM through the carrier's portal before the cut-off. The terminal accepts the container for loading."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Mandatory under SOLAS since July 2016.",
          "Shipper's responsibility.",
          "Method 1 weighs the packed container; Method 2 adds up weights.",
          "Submit before the carrier's cut-off.",
          "Different from the cargo gross weight on documents.",
          "No VGM means no loading."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is VGM?",
        "answer": "The verified weight of a packed container before loading."
      },
      {
        "question": "Who provides VGM?",
        "answer": "The shipper named on the bill of lading."
      },
      {
        "question": "What are the VGM methods?",
        "answer": "Method 1 weighs the packed container; Method 2 weighs components and adds tare."
      },
      {
        "question": "Is VGM the same as the B/L weight?",
        "answer": "Not necessarily; VGM includes the container's weight."
      },
      {
        "question": "What if I miss the VGM deadline?",
        "answer": "The container may not be loaded."
      }
    ],
    "related": [
      "Tare Weight",
      "Gross Weight and Net Weight",
      "Cargo Cut-Off",
      "Shipping Instructions (SI)",
      "Overweight Surcharge",
      "Dry Container"
    ],
    "cta": "Exporting by container and want hassle-free VGM and cut-off management? Contact Saudex Global."
  },
  "vessel": {
    "eyebrow": "Freight glossary",
    "title": "Vessel in Shipping: Meaning, Types of Cargo Vessels, How to Read Vessel Name and Voyage Number | Saudex Global",
    "metaDescription": "A vessel is a ship used to carry cargo by water. Learn the main types of cargo vessels, how vessel names and voyage numbers appear on documents, and how to track your vessel.",
    "summary": "A vessel is a ship or boat used to carry cargo or passengers by water.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Vessel?",
        "paragraphs": [
          "In shipping, \"vessel\" is the general term for a ship. Vessels are described by type, size and capacity. The vessel's name and the voyage number identify a specific sailing and appear on the booking confirmation, bill of lading and other documents."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Vessel works",
        "subsections": [
          {
            "title": "Main types of cargo vessels",
            "bullets": [
              "Container ships: carry standard containers on routes worldwide. Size ranges from small feeders to ultra large vessels.",
              "Bulk carriers: carry dry bulk such as grain, coal and ore. Sizes include Handysize, Supramax, Panamax and Capesize.",
              "Tankers: carry liquid cargo such as oil, chemicals and gas.",
              "General cargo and multipurpose vessels: carry break bulk and project cargo.",
              "Ro-Ro vessels: carry vehicles and rolling cargo.",
              "Reefer vessels: carry refrigerated cargo, though most reefers now travel in containers."
            ]
          },
          {
            "title": "Information about a vessel",
            "bullets": [
              "Name and IMO number: the IMO number is a unique permanent identifier for each ship.",
              "Flag state: the country where the ship is registered.",
              "Capacity: TEU for container ships, deadweight tonnage for bulk carriers.",
              "Operator and owner: the company that runs and owns it."
            ]
          },
          {
            "title": "Vessel name and voyage number",
            "paragraphs": [
              "A voyage number identifies a particular trip by a vessel on a service. On documents, you may see \"MV Example / 123E\". These details help you track the cargo."
            ]
          },
          {
            "title": "How to track a vessel",
            "steps": [
              "Take the vessel name or IMO number from the booking or B/L.",
              "Check the carrier's tracking tool, your forwarder's system or vessel tracking websites.",
              "Monitor ETA changes, port calls and delays."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Vessels calling in Singapore, Malaysia, the Gulf and India follow port-specific rules on arrival notices, documents and security. Your agent or forwarder normally handles these."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Vessel matters",
        "paragraphs": [
          "Knowing the vessel helps you track cargo, understand schedules and check details on documents. Differences in vessel names or voyages between booking and B/L can cause problems for L/Cs and customs."
        ]
      },
      {
        "id": "example",
        "title": "Vessel example",
        "paragraphs": [
          "A booking shows vessel name and voyage number for a container ship leaving Singapore. The shipper tracks the vessel's progress and sees an updated ETA for Jebel Ali."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A ship that carries cargo by water.",
          "Types include container, bulk, tanker, Ro-Ro and general cargo.",
          "Vessel name and voyage number identify the sailing.",
          "IMO number is a unique identifier.",
          "Use tracking tools to monitor progress.",
          "Match vessel details across documents."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a vessel in shipping?",
        "answer": "A ship used to carry cargo by water."
      },
      {
        "question": "What is a voyage number?",
        "answer": "A code that identifies a specific sailing."
      },
      {
        "question": "What is an IMO number?",
        "answer": "A unique, permanent identification number for a ship."
      },
      {
        "question": "How do I track my vessel?",
        "answer": "Use the carrier's tracking tool or vessel tracking sites with the name or IMO number."
      },
      {
        "question": "Does the vessel name appear on the B/L?",
        "answer": "Yes, along with the voyage number."
      }
    ],
    "related": [
      "Voyage Number",
      "Mother Vessel",
      "Feeder Vessel",
      "Bulk Cargo",
      "Ro-Ro Shipping",
      "Bill of Lading (B/L)"
    ],
    "cta": "Want tracking updates and proactive alerts on your shipments? Contact Saudex Global."
  },
  "value-added-services-vas": {
    "eyebrow": "Freight glossary",
    "title": "Value-Added Services (VAS) in Logistics: Examples, Benefits and Pricing | Saudex Global",
    "metaDescription": "Value-added services are extra logistics services such as kitting, labelling, repacking and quality checks. Learn common examples, when to use them, how they are priced and how they speed up delivery.",
    "summary": "Value-added services (VAS) are extra services beyond basic transport and storage that prepare goods for sale, use or delivery, such as kitting, labelling, repacking and quality checks.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Value-Added Services (VAS)?",
        "paragraphs": [
          "Warehouses and 3PLs offer VAS to take on tasks that businesses would otherwise do themselves. These services are performed while goods are in storage or before dispatch. They can shorten lead times, reduce handling steps and make products ready for customers."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Value-Added Services (VAS) work",
        "subsections": [
          {
            "title": "Common examples",
            "bullets": [
              "Kitting and bundling: grouping different items into one kit or pack.",
              "Labelling and relabelling: adding barcodes, price tags, language labels or regulatory marks.",
              "Repacking and packaging: changing packaging, inserting leaflets or creating retail-ready packs.",
              "Quality inspection: checking goods on arrival or before dispatch.",
              "Sorting and grading: separating goods by size, quality or destination.",
              "Light assembly or customisation: simple assembly, engraving or personalisation.",
              "Returns processing: inspection, refurbishment and restocking.",
              "Co-packing: packing goods for retail or promotions.",
              "Cross-docking and consolidation: combining shipments for efficient delivery."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Define the service needed, with clear specifications and samples.",
              "Agree the process, quality standards and pricing with the provider.",
              "Send inventory and any materials, such as labels or packaging, to the warehouse.",
              "The warehouse performs the service according to instructions.",
              "Quality checks are carried out and records kept.",
              "Goods are stored or dispatched, with updated inventory records."
            ]
          },
          {
            "title": "How VAS is priced",
            "bullets": [
              "Per unit, such as per label or per kit",
              "Per hour of labour",
              "Per project or batch",
              "Plus materials, if the provider supplies them"
            ]
          },
          {
            "title": "Compliance considerations",
            "bullets": [
              "Labels may need to meet local legal requirements, such as ingredients, origin and language.",
              "Some goods, such as food, require licensed or certified facilities.",
              "Relabelling may need customs approval in some cases, such as when goods are in bonded storage.",
              "Keep records for traceability."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Faster time to market",
              "Fewer handling steps and lower overall cost",
              "Flexibility to serve different markets or customers from the same stock",
              "Consistent quality and presentation"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Value-Added Services (VAS) matter",
        "paragraphs": [
          "VAS can make logistics a competitive advantage, for example by letting you hold generic stock and customise it to local needs just before sale. They can also reduce the cost and delay of doing these tasks at the factory or later in the chain."
        ]
      },
      {
        "id": "example",
        "title": "Value-Added Services (VAS) example",
        "paragraphs": [
          "An importer stores unlabelled goods in a regional warehouse. When an order arrives from a specific market, the warehouse applies the local-language labels and packs the goods for dispatch."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Extra services beyond transport and storage.",
          "Include kitting, labelling, repacking, inspection and light assembly.",
          "Priced per unit, per hour or per project.",
          "Check compliance rules for labelling and licensing.",
          "Reduce handling steps and speed up delivery.",
          "Keep records for traceability."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What are value-added services in logistics?",
        "answer": "Extra services such as kitting, labelling and repacking provided by warehouses or 3PLs."
      },
      {
        "question": "How are VAS priced?",
        "answer": "Per unit, per hour or per project."
      },
      {
        "question": "Can a warehouse relabel goods?",
        "answer": "Often, subject to regulations and any licensing or customs conditions."
      },
      {
        "question": "Why use VAS?",
        "answer": "To save time, reduce handling and prepare goods for different markets."
      },
      {
        "question": "Is kitting the same as assembly?",
        "answer": "Kitting groups items; assembly joins them together."
      }
    ],
    "related": [
      "Kitting",
      "Warehousing",
      "Third-Party Logistics (3PL)",
      "Fulfilment",
      "SKU (Stock Keeping Unit)",
      "Bonded Warehouse"
    ]
  },
  "volumetric-weight-dimensional-weight": {
    "eyebrow": "Freight glossary",
    "title": "Volumetric Weight (Dimensional Weight): Formula, Calculator Guide and Examples | Saudex Global",
    "metaDescription": "Volumetric weight is the weight calculated from a package's size, used to price air and courier freight. Learn the formula, worked examples and how to reduce it.",
    "summary": "Volumetric weight, also called dimensional weight, is a weight calculated from a package's dimensions, used by carriers to charge for space when the cargo is light but bulky.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Volumetric Weight (Dimensional Weight)?",
        "paragraphs": [
          "Aircraft and trucks fill up by space before they reach their weight limit when the cargo is light and bulky, such as pillows, foam or empty cartons. To make sure carriers are paid for the space used, they compare the actual weight with the volumetric weight and charge on the greater of the two. That greater figure is called the chargeable weight."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Volumetric Weight (Dimensional Weight) works",
        "subsections": [
          {
            "title": "The formula"
          },
          {
            "title": "Volumetric weight (kg) = length × width × height (cm) ÷ divisor",
            "bullets": [
              "Air freight: the standard divisor is 6,000, which is the equivalent of 167 kg per cubic metre.",
              "Couriers and express: often use 5,000, which is the equivalent of 200 kg per cubic metre, though carriers differ.",
              "Inches and pounds: carriers use equivalent divisors, such as 139 or 166 for cubic inches per pound, depending on the carrier."
            ],
            "paragraphs": [
              "For multiple pieces, calculate each piece, then add them."
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Worked example",
        "paragraphs": [
          "A carton measures 60 × 50 × 40 cm and weighs 12 kg."
        ],
        "bullets": [
          "Volume: 60 × 50 × 40 = 120,000 cubic centimetres",
          "Volumetric weight at a divisor of 6,000: 120,000 ÷ 6,000 = 20 kg",
          "Actual weight: 12 kg",
          "Chargeable weight: 20 kg, the greater of the two With a courier divisor of 5,000, the volumetric weight would be 24 kg."
        ],
        "subsections": [
          {
            "title": "Where it applies",
            "bullets": [
              "Air freight and express shipments",
              "Courier parcels",
              "Some road freight and LTL, using equivalents such as loading metres",
              "Sea freight uses a different concept, the revenue ton (one tonne or one cubic metre, whichever is greater)"
            ]
          },
          {
            "title": "How to reduce it",
            "steps": [
              "Use right-sized cartons to avoid empty space.",
              "Compress or vacuum-pack soft goods where possible.",
              "Ship products flat or nested.",
              "Palletise efficiently.",
              "Consolidate several small packages into one load, if allowed.",
              "Compare carriers with different divisors."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Volumetric Weight (Dimensional Weight) matters",
        "paragraphs": [
          "A light carton can cost much more than expected if it is large. Using volumetric weight in your quotes avoids surprises and lets you decide whether to change packaging or use ocean freight instead. It also affects weight break pricing in air freight."
        ]
      },
      {
        "id": "example",
        "title": "Volumetric Weight (Dimensional Weight) example",
        "paragraphs": [
          "A shipment has 10 cartons, each 60 × 50 × 40 cm and 12 kg. Actual weight is 120 kg. Volumetric weight is 10 × 20 kg, which is 200 kg. At a rate per kilogram, the chargeable weight is 200 kg, so the shipper pays for 80 kg more than the actual weight."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Based on dimensions, not actual weight.",
          "Air freight usually divides cubic centimetres by 6,000.",
          "Couriers often use 5,000.",
          "Chargeable weight is the greater of actual and volumetric.",
          "Efficient packing lowers cost.",
          "Sea freight uses revenue tons instead."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is volumetric weight?",
        "answer": "A weight calculated from the size of a package, used for pricing."
      },
      {
        "question": "How do I calculate volumetric weight?",
        "answer": "Length × width × height in cm, divided by 6,000 for air freight or the carrier's divisor."
      },
      {
        "question": "What is chargeable weight?",
        "answer": "The greater of actual weight and volumetric weight."
      },
      {
        "question": "Does volumetric weight apply to sea freight?",
        "answer": "Sea freight uses cubic metres or revenue tons."
      },
      {
        "question": "Why do couriers use 5,000?",
        "answer": "They set a lower divisor, which charges more for bulky packages."
      }
    ],
    "related": [
      "Chargeable Weight",
      "Air Freight",
      "Express Freight",
      "Weight Break",
      "Revenue Ton",
      "Gross Weight and Net Weight"
    ]
  },
  "vendor": {
    "eyebrow": "Freight glossary",
    "title": "Vendor: Meaning, Vendor vs Supplier, Vendor Onboarding, Vendor Management and Three-Way Match | Saudex Global",
    "metaDescription": "A vendor sells goods or services to a buyer. Learn how vendor differs from supplier, how vendor onboarding and due diligence work, vendor master data, performance scorecards, risk management, three-way matching and best practice.",
    "summary": "A vendor is a person or company that sells goods or services to another business or consumer.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Vendor?",
        "paragraphs": [
          "In procurement, vendor and supplier are often used interchangeably. Some organisations use \"vendor\" for anyone who invoices them, including service providers, and \"supplier\" for those who provide goods or materials. The vendor appears in the buyer's accounts payable system as a payee."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Vendor works",
        "subsections": [
          {
            "title": "Vendor lifecycle",
            "steps": [
              "Identify and select: find potential vendors and evaluate them.",
              "Onboard: collect registration details, tax numbers, bank details and compliance documents.",
              "Approve: add the vendor to the approved vendor list (AVL) and vendor master data.",
              "Order: issue purchase orders and agree terms.",
              "Receive and verify: check goods or services against orders.",
              "Pay: match invoice, purchase order and goods receipt before payment.",
              "Review: assess performance and risk periodically.",
              "Renew or offboard: continue, improve or end the relationship."
            ]
          },
          {
            "title": "Vendor onboarding and due diligence",
            "bullets": [
              "Legal name, registration and ownership",
              "Tax registration and bank account verification",
              "Sanctions and conflict-of-interest screening",
              "Financial stability and references",
              "Insurance, licences and certifications",
              "Quality and compliance records",
              "Information security checks, where relevant",
              "Code of conduct and compliance agreements"
            ]
          },
          {
            "title": "Three-way matching",
            "paragraphs": [
              "Many companies match three documents before paying a vendor:"
            ],
            "steps": [
              "The purchase order (what was ordered)",
              "The goods receipt note or proof of delivery (what was received)",
              "The vendor invoice (what is being charged) If the three match, payment is approved. This helps to prevent errors and fraud."
            ]
          },
          {
            "title": "Vendor management practices",
            "bullets": [
              "Vendor scorecards: track delivery, quality, price, responsiveness and compliance.",
              "Contracts and service levels: agree clear terms.",
              "Regular reviews: meet to discuss performance and improvements.",
              "Risk management: monitor financial, operational, regulatory and cyber risks.",
              "Consolidation: reduce the number of vendors where it brings savings, but avoid dependency.",
              "Spend analysis: understand how much is spent with each vendor."
            ]
          },
          {
            "title": "Payment fraud and controls",
            "bullets": [
              "Verify any changes to bank details through a trusted channel.",
              "Separate duties for creating vendors, approving invoices and releasing payments.",
              "Monitor duplicate invoices and unusual patterns.",
              "Keep an audit trail."
            ]
          },
          {
            "title": "Vendor vs supplier vs contractor",
            "bullets": [
              "Vendor: a seller of goods or services, from the buyer's accounting perspective.",
              "Supplier: usually a provider of goods or materials.",
              "Contractor: performs work or services under a contract, often on site."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Vendor registration and tax rules vary by country, and cross-border vendors may need to provide specific tax forms or registrations. Banks and compliance teams in Singapore, Malaysia, the Gulf and India also require vendor and counterparty checks for payments."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Vendor matters",
        "paragraphs": [
          "Good vendor management reduces cost and risk and improves quality and service. Weak controls can lead to fraud, errors and supply disruptions."
        ]
      },
      {
        "id": "example",
        "title": "Vendor example",
        "paragraphs": [
          "A company onboards a packaging vendor by collecting registration and bank details, screening against sanctions lists and approving it on the vendor list. It pays only after matching the PO, goods receipt and invoice."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A seller of goods or services to a buyer.",
          "Often used interchangeably with supplier.",
          "Onboard with due diligence and verify bank details.",
          "Use three-way matching before payment.",
          "Track performance with scorecards.",
          "Manage risk and avoid dependency."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a vendor?",
        "answer": "A person or company that sells goods or services to a business."
      },
      {
        "question": "Vendor vs supplier?",
        "answer": "They are often used interchangeably."
      },
      {
        "question": "What is vendor onboarding?",
        "answer": "Collecting and verifying information before approving a vendor."
      },
      {
        "question": "What is three-way match?",
        "answer": "Matching the PO, goods receipt and invoice."
      },
      {
        "question": "How do I prevent vendor payment fraud?",
        "answer": "Verify bank changes and separate duties."
      }
    ],
    "cta": "Looking for a reliable logistics vendor with transparent documentation? Contact Saudex Global.",
    "related": [
      "Supplier",
      "Supplier Qualification",
      "Purchase Order (PO)",
      "KYC (Know Your Customer)",
      "Key Account",
      "Supplier Audit"
    ]
  },
  "vendor-managed-inventory-vmi": {
    "eyebrow": "Freight glossary",
    "title": "Vendor Managed Inventory (VMI): How It Works, Benefits, Risks, VMI vs Consignment and How to Implement It | Saudex Global",
    "metaDescription": "VMI is an arrangement where the supplier monitors and replenishes a customer's inventory. Learn how it works, the data needed, benefits and risks, VMI vs consignment stock, KPIs, implementation steps and how VMI works with imported goods.",
    "summary": "Vendor managed inventory (VMI) is an arrangement in which the supplier monitors and replenishes a customer's inventory.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Vendor Managed Inventory?",
        "paragraphs": [
          "Instead of the customer placing orders when stock is low, the supplier sees the customer's sales and stock data and decides when and how much to send. The goal is to reduce stock-outs, lower inventory costs and smooth demand and supply planning for both sides."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Vendor Managed Inventory works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The customer shares stock levels, sales data and forecasts with the supplier, often through EDI or an online portal.",
              "The supplier sets minimum and maximum stock levels with the customer.",
              "The supplier monitors inventory and creates replenishment orders.",
              "Goods are shipped to the customer or its warehouse.",
              "The customer confirms receipt, and invoicing follows the agreed terms.",
              "Both parties review performance and adjust parameters."
            ]
          },
          {
            "title": "VMI vs consignment stock",
            "bullets": [
              "VMI: the supplier manages replenishment, but title may pass to the customer on delivery, depending on the agreement.",
              "Consignment stock: the supplier retains ownership until the customer uses or sells the goods."
            ],
            "paragraphs": [
              "VMI and consignment can be combined, so check the contract terms."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Fewer stock-outs and emergency orders",
              "Lower inventory at the customer",
              "Better visibility of demand for the supplier",
              "Smoother production and delivery planning",
              "Lower admin and order processing costs",
              "Stronger partnership"
            ]
          },
          {
            "title": "Risks and challenges",
            "bullets": [
              "Dependence on accurate, timely data",
              "Supplier may overstock to push volume if rules are unclear",
              "Disputes over ownership, damage and obsolete stock",
              "IT integration costs",
              "Not suitable for all products or relationships"
            ]
          },
          {
            "title": "Key terms to agree",
            "bullets": [
              "Minimum and maximum stock levels",
              "Data sharing and responsibilities",
              "Ownership and risk of goods",
              "Payment terms and invoicing triggers",
              "Handling of slow-moving and obsolete stock",
              "Service levels and KPIs",
              "Duration and termination"
            ]
          },
          {
            "title": "KPIs for VMI",
            "bullets": [
              "Stock-out rate and fill rate",
              "Inventory turnover and days of inventory",
              "Forecast accuracy",
              "On-time delivery",
              "Cost per order and total logistics cost"
            ]
          },
          {
            "title": "VMI with imported goods",
            "paragraphs": [
              "Long lead times, customs clearance and transit variability make VMI more complex across borders. Options include:"
            ],
            "bullets": [
              "A local warehouse or bonded warehouse near the customer, managed by the supplier or a 3PL",
              "Regular shipments by sea or air with safety stock",
              "Clear Incoterms and customs responsibilities"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "VMI is used in retail, manufacturing and healthcare in Asia, the Gulf and India, often with regional warehouses. Make sure data systems, customs processes and contracts support the model."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Vendor Managed Inventory matters",
        "paragraphs": [
          "Done well, it improves availability and reduces cost for both parties. It requires trust, data and clear rules."
        ]
      },
      {
        "id": "example",
        "title": "Vendor Managed Inventory example",
        "paragraphs": [
          "A manufacturer supplies a retailer. The retailer shares daily sales data, and the manufacturer replenishes the retailer's warehouse when stock reaches the minimum level."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Supplier monitors and replenishes customer stock.",
          "Requires shared data and clear rules.",
          "Different from consignment, though they can be combined.",
          "Benefits include fewer stock-outs and lower inventory.",
          "Agree ownership, payment and obsolete stock terms.",
          "Imports need local stock and customs planning."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is VMI?",
        "answer": "An arrangement where the supplier manages the customer's inventory."
      },
      {
        "question": "What is the difference between VMI and consignment?",
        "answer": "In consignment the supplier keeps ownership until use or sale."
      },
      {
        "question": "What data does VMI need?",
        "answer": "Stock levels, sales and forecasts."
      },
      {
        "question": "Can VMI work for imports?",
        "answer": "Yes, with local warehousing and careful planning."
      },
      {
        "question": "Who owns the stock?",
        "answer": "It depends on the agreement."
      }
    ],
    "cta": "Want bonded warehousing and replenishment support for VMI in Asia or the Gulf? Contact Saudex Global.",
    "related": [
      "Safety Stock",
      "Just-in-Time (JIT)",
      "Inventory Turnover",
      "Warehousing",
      "Supplier",
      "Electronic Data Interchange (EDI)"
    ]
  },
  "voyage-number": {
    "eyebrow": "Freight glossary",
    "title": "Voyage Number: Meaning, Vessel and Voyage Format (e.g. 042E), How to Read It and How to Use It to Track Cargo | Saudex Global",
    "metaDescription": "A voyage number identifies a specific sailing of a vessel on a service. Learn how voyage numbers are formatted, what the letters mean, how vessel name and voyage appear on bookings and bills of lading, how to use them for tracking and what happens when they change.",
    "summary": "A voyage number is a code that identifies a specific sailing of a vessel on a service.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Voyage Number?",
        "paragraphs": [
          "Together with the vessel name, the voyage number identifies one particular trip. A ship makes many voyages over time, each with its own voyage number. The number appears on schedules, booking confirmations, bills of lading, manifests, customs filings and tracking systems."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Voyage Number works",
        "subsections": [
          {
            "title": "Format",
            "paragraphs": [
              "Formats vary by carrier, but many voyage numbers combine digits with a letter or letters that indicate direction or service. For example, a number such as \"042E\" might mean voyage 42 in an eastbound direction, and \"W\" might mean westbound. Carriers also use a service or loop code to identify the route."
            ]
          },
          {
            "title": "Where it appears",
            "bullets": [
              "Booking confirmation",
              "Bill of lading",
              "Cargo manifest and customs filings",
              "Arrival notice",
              "Carrier tracking pages and schedules",
              "Terminal systems"
            ]
          },
          {
            "title": "Why it matters",
            "bullets": [
              "Identifying the exact sailing: vessels have many voyages, so the number clarifies which one your cargo is on.",
              "Matching documents: B/L, booking and customs data should show the same vessel and voyage.",
              "L/C compliance: banks check vessel and shipment details.",
              "Tracking: needed for accurate schedule searches.",
              "Customs: manifest filings are linked to specific voyages."
            ]
          },
          {
            "title": "What happens if the voyage changes",
            "paragraphs": [
              "If your cargo is moved to another sailing because of a rollover or schedule change, the vessel and voyage details change. Check that the bill of lading and other documents reflect the actual sailing."
            ]
          },
          {
            "title": "Step by step: using vessel and voyage details",
            "steps": [
              "Note the vessel name and voyage number from your booking.",
              "Check them against the bill of lading draft.",
              "Use them to look up schedules and port events.",
              "Share them with your customs broker for pre-arrival filings.",
              "Watch for changes and update documents if needed."
            ]
          },
          {
            "title": "Common issues",
            "bullets": [
              "Different voyage numbers for different legs, such as feeder and mother vessel voyages",
              "Voyage numbers at origin and destination that appear different because carriers use different numbering systems for connecting services",
              "Typos in documents causing mismatches",
              "Using only the vessel name, which can match several voyages"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Vessel and voyage details are used in customs and port systems in Singapore, Malaysia, the Gulf, India and elsewhere to link manifests to arrivals. Accurate data helps cargo clear quickly."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Voyage Number matters",
        "paragraphs": [
          "It is a small detail that links your cargo to a specific sailing. Mistakes can cause delays in tracking, clearance and payment."
        ]
      },
      {
        "id": "example",
        "title": "Voyage Number example",
        "paragraphs": [
          "A bill of lading shows vessel name and voyage 042E. The consignee uses these details to check the arrival schedule and give them to its customs broker."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Identifies a specific sailing.",
          "Used with the vessel name.",
          "Appears on bookings, B/Ls and manifests.",
          "Format varies by carrier.",
          "Check documents for correct vessel and voyage.",
          "Changes if cargo moves to another sailing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a voyage number?",
        "answer": "A code for a particular trip of a vessel."
      },
      {
        "question": "What does the letter in a voyage number mean?",
        "answer": "Often the direction, such as east or west."
      },
      {
        "question": "Why does my cargo show two voyage numbers?",
        "answer": "Because it may travel on several vessels."
      },
      {
        "question": "Does the voyage number change if I am rolled?",
        "answer": "Yes, to the new sailing."
      },
      {
        "question": "Where do I find it?",
        "answer": "On the booking confirmation and bill of lading."
      }
    ],
    "cta": "Want accurate vessel and voyage details and reliable schedules for your shipments? Contact Saudex Global.",
    "related": [
      "Vessel",
      "Bill of Lading (B/L)",
      "Booking Confirmation",
      "Tracking and Tracing",
      "Rollover",
      "Manifest"
    ]
  },
  "vehicle-shipping": {
    "eyebrow": "Freight glossary",
    "title": "Vehicle Shipping: How to Ship a Car Overseas, Ro-Ro vs Container, Costs, Documents and Import Rules for the Gulf, Africa and Asia | Saudex Global",
    "metaDescription": "Vehicle shipping is the transport of cars, motorbikes and other vehicles by sea or air. Learn how to ship a car overseas step by step, Ro-Ro vs container, cost factors, documents, insurance, preparing the vehicle, import rules and restrictions for destinations in the Gulf, Africa and Asia.",
    "summary": "Vehicle shipping is the transport of cars, motorbikes and other vehicles between countries, usually by sea on Ro-Ro vessels or in containers.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Vehicle Shipping?",
        "paragraphs": [
          "People and companies ship vehicles when relocating, selling or exporting used cars and moving fleets or machinery. The choice of method, documents and import rules at the destination determine cost and time. Many countries restrict used vehicle imports by age, emissions, safety standards or steering position, so check the rules before you ship."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Vehicle Shipping works",
        "subsections": [
          {
            "title": "Main methods",
            "bullets": [
              "Ro-Ro (roll-on/roll-off): the vehicle is driven onto a specialised vessel. Usually cheaper and common for standard cars, but personal items are normally not allowed inside.",
              "Container shipping: the vehicle is loaded and secured in a container, often a 20-foot or 40-foot. It gives more protection and can allow shipping of parts or personal effects where permitted.",
              "Shared container: two or more vehicles share a 40-foot container to cut cost.",
              "Air freight: for rare or high-value vehicles, very costly."
            ]
          },
          {
            "title": "Step by step: how to ship a car overseas",
            "steps": [
              "Check import rules at the destination: age limits, emissions, safety standards, steering position, taxes and registration.",
              "Choose the method: Ro-Ro or container, based on cost, protection and destination port facilities.",
              "Get quotes from forwarders, including origin and destination charges.",
              "Prepare documents: ownership and registration papers, ID, invoice or bill of sale and export or deregistration documents.",
              "Prepare the vehicle: clean it, remove personal items for Ro-Ro, keep fuel low, record condition with photos.",
              "Book and deliver the vehicle to the port or loading point.",
              "Complete export clearance and obtain the bill of lading.",
              "Arrange import clearance and pay duties and taxes at destination.",
              "Collect and register the vehicle locally, as required."
            ]
          },
          {
            "title": "Cost factors",
            "bullets": [
              "Vehicle size and weight",
              "Ro-Ro or container method",
              "Origin and destination ports and routing",
              "Origin and destination charges, such as terminal handling and documentation",
              "Insurance",
              "Duties, taxes and registration at destination",
              "Storage and demurrage if delays occur"
            ]
          },
          {
            "title": "Documents commonly required",
            "bullets": [
              "Original registration or title",
              "Proof of identity and, for owners, proof of ownership",
              "Invoice or sale agreement",
              "Export or deregistration certificate",
              "Bill of lading",
              "Import documents, inspection certificates or conformity approvals, as required",
              "Insurance certificate"
            ]
          },
          {
            "title": "Insurance",
            "paragraphs": [
              "Insure the vehicle for its full value against loss and damage in transit, including loading and unloading. Check whether personal items inside are covered, as they are often excluded."
            ]
          },
          {
            "title": "Import restrictions and standards",
            "paragraphs": [
              "Many destination countries have rules on:",
              "Gulf and African markets often have specific vehicle regulations, so confirm before shipping."
            ],
            "bullets": [
              "Age of vehicle: maximum age limits for used imports.",
              "Emissions and safety standards: conformity with local specifications.",
              "Left- or right-hand drive: some countries restrict certain steering positions.",
              "Taxes and duties: can be high on vehicles."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Shipping a vehicle that cannot be legally imported",
              "Underestimating duties and taxes",
              "Leaving personal items in a Ro-Ro vehicle",
              "Missing export deregistration steps",
              "Not documenting existing damage"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Vehicles shipped from Singapore, Malaysia and Asia to the Gulf, Africa and other regions need careful planning of documents and import approvals. A forwarder with vehicle shipping experience can help with routing and paperwork."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Vehicle Shipping matters",
        "paragraphs": [
          "Vehicles are high-value, regulated goods, and mistakes can be expensive. Planning around import rules and documentation saves time and cost."
        ]
      },
      {
        "id": "example",
        "title": "Vehicle Shipping example",
        "paragraphs": [
          "An owner ships a car to the Gulf by Ro-Ro. It confirms the destination's import rules, prepares the registration and export documents, photographs the car, delivers it to the port and arranges clearance and registration on arrival."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Ro-Ro is usually cheaper; containers protect better.",
          "Check destination import rules before shipping.",
          "Prepare ownership, export and import documents.",
          "Insure for full value.",
          "Budget for duties, taxes and charges at both ends.",
          "Photograph the vehicle before shipping."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How do I ship a car overseas?",
        "answer": "Check import rules, choose Ro-Ro or container, prepare documents and book with a forwarder."
      },
      {
        "question": "Is Ro-Ro cheaper than a container?",
        "answer": "Often, for standard vehicles."
      },
      {
        "question": "Can I put personal items in my car?",
        "answer": "Usually not on Ro-Ro; check for containers."
      },
      {
        "question": "What documents do I need?",
        "answer": "Registration, ID, invoice, export and import documents."
      },
      {
        "question": "Can I import any used car?",
        "answer": "Many countries restrict age and standards."
      }
    ],
    "cta": "Shipping a vehicle from Asia to the Gulf, Africa or beyond? Contact Saudex Global for Ro-Ro and container options.",
    "related": [
      "Ro-Ro Shipping",
      "Dry Container",
      "Import Permit (Import License)",
      "Marine Insurance",
      "Prohibited and Restricted Goods",
      "Bill of Lading (B/L)"
    ]
  },
}
