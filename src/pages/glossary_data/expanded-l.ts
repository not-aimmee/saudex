import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "letter-of-credit-lc": {
    "eyebrow": "Freight glossary",
    "title": "Letter of Credit (L/C): How It Works, Types, Costs and Common Discrepancies | Saudex Global",
    "metaDescription": "A letter of credit is a bank's promise to pay an exporter against compliant documents. Learn the parties, steps, types and the discrepancies that cause refusals.",
    "summary": "A letter of credit (L/C) is a bank's undertaking to pay a seller when the seller presents documents that comply with the terms of the credit.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Letter of Credit (L/C)?",
        "paragraphs": [
          "An L/C replaces the buyer's promise to pay with a bank's promise. The buyer asks its bank (the issuing bank) to issue a credit in favour of the seller (the beneficiary). The bank pays, or commits to pay at a future date, when the seller presents documents that match the credit. Most L/Cs are governed by the ICC's UCP 600 rules. The key idea is that banks deal in documents, not goods. They do not check whether the goods are good; they check whether the documents comply."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Letter of Credit (L/C) works",
        "subsections": [
          {
            "title": "The parties",
            "bullets": [
              "Applicant: the buyer who requests the L/C.",
              "Issuing bank: the buyer's bank, which issues the L/C and undertakes to pay.",
              "Beneficiary: the seller who is paid.",
              "Advising bank: the seller's bank, which notifies the seller of the L/C.",
              "Confirming bank: an optional bank that adds its own payment undertaking, useful when the issuing bank or country carries risk."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Buyer and seller agree to use an L/C in the sales contract.",
              "The buyer applies to its bank, which issues the L/C and sends it through SWIFT.",
              "The advising bank notifies the seller, who checks that the terms match the contract.",
              "The seller requests amendments if needed, then ships the goods.",
              "The seller collects the documents required: typically the commercial invoice, packing list, bill of lading, insurance certificate and certificate of origin.",
              "The seller presents the documents to the bank within the time allowed. Under UCP 600 the presentation period is, unless stated otherwise, 21 days after shipment and before the credit expires.",
              "The bank examines the documents, taking up to five banking days. If they comply, it pays or accepts a draft.",
              "The buyer receives the documents and collects the goods."
            ]
          },
          {
            "title": "Common types",
            "bullets": [
              "Sight L/C: paid on presentation of compliant documents.",
              "Usance L/C: paid at a later date after acceptance.",
              "Confirmed L/C: backed by a second bank.",
              "Standby L/C: pays only if the applicant defaults.",
              "Transferable L/C: the beneficiary can pass rights to a second beneficiary.",
              "Back-to-back L/C: a second L/C issued on the strength of the first, used by middlemen."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Letter of Credit (L/C) matters",
        "paragraphs": [
          "For sellers, it reduces the risk of non-payment and country risk. For buyers, it gives assurance that the seller will be paid only after shipping documents are presented, and that those documents match the contract. The cost is bank fees, the time to prepare, and the risk of refused documents. Fees can include issuance, advising, confirmation, amendment and discrepancy fees. Rejections often come from small errors that can be avoided with careful checking."
        ],
        "subsections": [
          {
            "title": "Common discrepancies",
            "bullets": [
              "Spelling or naming differences between documents and the credit",
              "Late shipment or late presentation",
              "Cargo description that does not match the L/C wording",
              "Missing or incorrect documents, or the wrong number of originals",
              "Different weights, quantities or amounts across documents",
              "A B/L that is not clean, or lacks an on-board notation"
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Letter of Credit (L/C) example",
        "paragraphs": [
          "A Saudi importer's bank issues a USD 100,000 L/C in favour of a Singapore exporter. The exporter ships on time, prepares the documents exactly as listed and presents them within the period. The bank finds no discrepancies and pays. If the invoice described the goods differently from the L/C, the bank could refuse payment until the exporter corrects it or the buyer waives the discrepancy."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Pays against documents, not goods.",
          "Strict compliance is required.",
          "Check the L/C immediately and request amendments before shipping.",
          "Confirmation adds protection against issuing-bank and country risk.",
          "Know the latest shipment date, presentation period and expiry date.",
          "Costs and timing should be built into the price."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between an L/C and a bank guarantee?",
        "answer": "An L/C pays against documents showing shipment; a guarantee pays if a party defaults."
      },
      {
        "question": "Is an L/C always irrevocable?",
        "answer": "Under UCP 600, yes, unless stated otherwise it cannot be amended or cancelled without all parties' consent."
      },
      {
        "question": "What happens if there is a discrepancy?",
        "answer": "The bank can refuse, and the seller may correct the documents, or the buyer may agree to accept them."
      },
      {
        "question": "Do I need a confirmed L/C?",
        "answer": "Consider it if the issuing bank or buyer's country carries risk."
      },
      {
        "question": "How long does it take?",
        "answer": "Preparation and issuing can take days; plan before production."
      }
    ],
    "related": [
      "UCP 600",
      "Irrevocable Letter of Credit",
      "Beneficiary",
      "Standby Letter of Credit",
      "Bill of Lading (B/L)",
      "Trade Finance"
    ]
  },
  "landed-cost": {
    "eyebrow": "Freight glossary",
    "title": "Landed Cost: Formula, Components, Worked Example and Calculator Guide | Saudex Global",
    "metaDescription": "Landed cost is the total cost of getting goods to your door. Learn the formula, what to include, a worked example and how Incoterms change the calculation.",
    "summary": "Landed cost is the total cost of a product delivered to its destination, including the purchase price, freight, insurance, duties, taxes, and handling and delivery fees.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Landed Cost?",
        "paragraphs": [
          "Landed cost shows what an imported item really costs. A supplier's price may look low, but freight, duty, brokerage, port charges and delivery can add a large share. Importers use landed cost to set selling prices, compare suppliers and decide which products are profitable."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Landed Cost works",
        "subsections": [
          {
            "title": "The formula",
            "paragraphs": [
              "Landed cost = product cost + freight + insurance + customs duty + other taxes not recoverable + brokerage and handling + port and terminal charges + inland delivery"
            ]
          },
          {
            "title": "What to include",
            "bullets": [
              "Product cost: the supplier's invoice, including packaging and any origin charges not in the price.",
              "Freight: ocean or air freight, plus surcharges.",
              "Insurance: cargo insurance premium.",
              "Customs duty: based on the HS code and customs value, often on CIF value.",
              "Taxes: VAT or GST at import. If your business can recover it as input tax, you can exclude it from product cost but still plan for the cash outflow.",
              "Brokerage and filing fees: customs agent and permit fees.",
              "Port and terminal charges: such as THC, documentation and delivery order fees.",
              "Inland transport: trucking to your warehouse.",
              "Other costs: inspection, storage, demurrage risk and bank charges."
            ]
          },
          {
            "title": "How Incoterms change it",
            "paragraphs": [
              "The term of sale decides which costs are already in the supplier's price. Under EXW, almost everything is extra. Under CIF, freight and insurance are included. Under DDP, almost everything is included."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Landed Cost matters",
        "paragraphs": [
          "Selling at a price based on the supplier's invoice alone can wipe out your margin. Landed cost lets you compare quotes on the same basis, find hidden costs, check whether a route or mode is worth it and set accurate prices. It also helps you negotiate. If freight is the largest part, you can re-evaluate the mode, volume or supplier."
        ]
      },
      {
        "id": "example",
        "title": "Landed Cost example",
        "paragraphs": [
          "An importer buys 2,000 units at USD 5 each, USD 10,000 in total."
        ],
        "bullets": [
          "Freight: USD 1,200",
          "Insurance: about USD 33",
          "CIF value: USD 11,233",
          "Duty at 5% of CIF: about USD 562",
          "Customs brokerage: USD 150",
          "Port and terminal charges: USD 250",
          "Trucking: USD 200",
          "Import VAT or GST at 9% on CIF plus duty: about USD 1,062, recoverable Landed cost excluding recoverable tax is about USD 12,395, which is about USD 6.20 per unit, compared with the USD 5 supplier price."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Landed cost is the real cost per unit delivered.",
          "It depends on Incoterms, so compare quotes on the same basis.",
          "Duty is usually based on customs value, which often includes freight and insurance.",
          "Recoverable VAT or GST does not add to product cost, but it affects cash flow.",
          "Include a buffer for surcharges, demurrage risk and currency changes.",
          "Update the calculation when freight rates or duty rates change."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is landed cost the same as CIF value?",
        "answer": "No. CIF value is only product, freight and insurance."
      },
      {
        "question": "Does landed cost include GST or VAT?",
        "answer": "Only if you cannot recover it."
      },
      {
        "question": "How do I reduce landed cost?",
        "answer": "Consolidate shipments, choose a better Incoterm or route, claim preferential duty and avoid delays."
      },
      {
        "question": "What is the difference between landed cost and total cost of ownership?",
        "answer": "Landed cost ends at delivery; total cost of ownership includes use, maintenance and disposal."
      },
      {
        "question": "How often should I recalculate it?",
        "answer": "Whenever freight, duty or exchange rates change."
      }
    ],
    "related": [
      "Incoterms",
      "Customs Valuation",
      "Duty and Tariff",
      "Freight Quote",
      "Ex-Factory Price",
      "Cost, Insurance and Freight (CIF)"
    ]
  },
  "lashing": {
    "eyebrow": "Freight glossary",
    "title": "Lashing in Shipping: Types of Lashing, Securing Cargo in Containers, Lashing Plans, MSL and CTU Code | Saudex Global",
    "metaDescription": "Lashing is the securing of cargo with straps, chains or wires to prevent movement in transit. Learn types of lashing, blocking and bracing, lashing points, maximum securing load, how to prepare a lashing plan, common mistakes and guidelines such as the CTU Code.",
    "summary": "Lashing is the process of securing cargo with straps, chains, wires, ropes or other equipment so it does not move during transport.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Lashing?",
        "paragraphs": [
          "Cargo experiences forces from vessel motion, braking, acceleration, cornering and handling. Without proper securing, it can shift, tip or break loose, causing damage and accidents. Lashing, along with blocking and bracing, keeps cargo in place inside containers, on flat racks, on trucks and on deck."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Lashing works",
        "subsections": [
          {
            "title": "Ways to secure cargo",
            "bullets": [
              "Lashing: using webbing, chains or wire ropes to tie cargo down or to the vehicle or container.",
              "Blocking and bracing: using timber, dunnage or other structures to stop movement.",
              "Friction: using anti-slip mats to increase grip.",
              "Locking: using twist locks, lashing rods or other fittings for containers.",
              "Combination: many loads use more than one method."
            ]
          },
          {
            "title": "Types of lashing equipment",
            "bullets": [
              "Web lashing (straps): flexible, easy to use, suited to lighter or sensitive cargo.",
              "Chain lashing: very strong, used for heavy items such as machinery.",
              "Wire rope lashing: strong and used for heavy or project cargo.",
              "Turnbuckles and tensioners: adjust tension.",
              "Lashing points, rings and bars: anchor points on containers, flat racks and vehicles.",
              "Edge protectors: protect straps and cargo."
            ]
          },
          {
            "title": "Key terms",
            "bullets": [
              "Lashing point or anchor point: a fixed point on the unit to attach lashings.",
              "Maximum securing load (MSL): the maximum load a securing device can withstand, marked on the equipment.",
              "Lashing plan or cargo securing manual: a plan showing how cargo will be secured, often needed for heavy or out-of-gauge cargo.",
              "Dunnage: materials used to fill gaps and brace cargo."
            ]
          },
          {
            "title": "Guidelines and standards",
            "paragraphs": [
              "The CTU Code (Code of Practice for Packing of Cargo Transport Units) gives international guidance on packing and securing cargo in containers and other units. Vessels also follow cargo securing manuals under maritime safety rules. Follow these guidelines and carrier requirements."
            ]
          },
          {
            "title": "Step by step: preparing a lashing plan",
            "steps": [
              "Collect cargo data: weight, dimensions, centre of gravity and lifting points.",
              "Identify the forces: consider the mode of transport and route conditions.",
              "Choose methods and equipment: lashing, blocking, bracing and friction.",
              "Check lashing points and equipment strength: MSL must exceed required forces.",
              "Create the plan: show positions, angles and quantities of lashings.",
              "Apply and tension lashings evenly.",
              "Inspect and photograph the secured cargo.",
              "Recheck during transit where possible, especially after handling."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Using damaged or under-rated equipment",
              "Over-tightening, which damages cargo",
              "Poor angles that reduce effectiveness",
              "Lashing to weak points on the cargo or container",
              "No plan for heavy or unusual cargo",
              "Not securing small items inside containers"
            ]
          },
          {
            "title": "Special cargo",
            "paragraphs": [
              "Heavy, oversized and out-of-gauge cargo on flat racks or open tops needs engineered lashing plans. Check requirements with the carrier and consider a surveyor."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Carriers and terminals in Singapore, Malaysia, the Gulf, India and other markets require properly secured cargo and may refuse or hold poorly secured units. Insurers also expect good securing, and claims can be denied if cargo was not properly lashed."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Lashing matters",
        "paragraphs": [
          "Good lashing prevents damage, injuries and accidents. It also supports insurance claims and protects your relationship with carriers."
        ]
      },
      {
        "id": "example",
        "title": "Lashing example",
        "paragraphs": [
          "A machine is loaded on a flat rack and secured with chains and tensioners at designated lashing points, following a lashing plan approved by the carrier."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Secures cargo against movement in transit.",
          "Includes lashing, blocking, bracing and friction.",
          "Use rated equipment and check MSL.",
          "Follow the CTU Code and carrier requirements.",
          "Prepare plans for heavy and special cargo.",
          "Inspect, photograph and record."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is lashing in shipping?",
        "answer": "Securing cargo with straps, chains or wires."
      },
      {
        "question": "What is the difference between lashing and dunnage?",
        "answer": "Lashing ties cargo down; dunnage fills gaps and braces."
      },
      {
        "question": "What is MSL?",
        "answer": "Maximum securing load, the strength rating of a securing device."
      },
      {
        "question": "Do I need a lashing plan?",
        "answer": "For heavy, oversize or unusual cargo, yes."
      },
      {
        "question": "What is the CTU Code?",
        "answer": "International guidelines for packing and securing cargo in transport units."
      }
    ],
    "related": [
      "Dunnage",
      "Flat Rack Container",
      "Open Top Container",
      "OOG (Out of Gauge)",
      "Project Cargo and Heavy Lift",
      "Stuffing and Stripping"
    ],
    "cta": "Shipping heavy or oversize cargo and need secure loading and lashing plans? Contact Saudex Global."
  },
  "letter-of-intent-loi": {
    "eyebrow": "Freight glossary",
    "title": "Letter of Intent (LOI): Meaning, Is It Binding, What to Include, LOI vs MOU vs Term Sheet (Not Letter of Indemnity) | Saudex Global",
    "metaDescription": "A letter of intent states a party's intention to enter a deal and outlines key terms. Learn whether an LOI is binding, what to include, LOI vs MOU vs term sheet, how buyers use LOIs in sourcing and how it differs from a letter of indemnity in shipping.",
    "summary": "A letter of intent (LOI) is a document that states a party's intention to do business and outlines the main terms to be negotiated.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Letter of Intent?",
        "paragraphs": [
          "An LOI is usually written by one party to another to signal serious interest in a transaction, such as buying goods, appointing a distributor, forming a joint venture or acquiring a business. It sets out proposed terms and the next steps. Most LOIs are non-binding on the main commercial terms, though some provisions, such as confidentiality or exclusivity, may be binding. Do not confuse a letter of intent with a letter of indemnity, which is a shipping document used to release cargo without the original bill of lading."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Letter of Intent works",
        "subsections": [
          {
            "title": "Common uses",
            "bullets": [
              "Purchasing: a buyer tells a supplier it intends to buy a quantity of goods, so the supplier can plan production.",
              "Distribution or agency: the parties outline an intended relationship.",
              "Joint ventures and investments: the parties set out the structure and process.",
              "Mergers and acquisitions: a buyer sets out the proposed price and conditions.",
              "Project cooperation: parties record their intention to cooperate."
            ]
          },
          {
            "title": "What an LOI usually includes",
            "bullets": [
              "Parties and purpose",
              "Description of the proposed transaction",
              "Key terms, such as products, quantity, price range, timeline and conditions",
              "Conditions, such as due diligence, approvals or financing",
              "Confidentiality",
              "Exclusivity or no-shop period, if agreed",
              "Costs",
              "Statement on binding and non-binding provisions",
              "Expiry date",
              "Governing law",
              "Signatures"
            ]
          },
          {
            "title": "LOI vs MOU vs term sheet vs purchase order",
            "bullets": [
              "LOI: a one-sided or mutual statement of intent, often before negotiation of a definitive agreement.",
              "MOU: a record of mutual understanding, similar to an LOI.",
              "Term sheet: an outline of main terms, often used in investment or finance.",
              "Purchase order: a buyer's order that, once accepted, usually forms a binding contract."
            ],
            "paragraphs": [
              "Is a letter of intent binding? It depends on the wording and law. Be clear about which parts are binding. For example, a buyer's LOI to purchase should state if it is a firm commitment or only an expression of interest. Unclear wording can cause disputes."
            ]
          },
          {
            "title": "Step by step: using an LOI in sourcing",
            "steps": [
              "Define the products, volumes and timeframe.",
              "State that the LOI is non-binding unless you intend otherwise.",
              "Include conditions, such as sample approval and agreement on specifications and price.",
              "Set an expiry date.",
              "Send it to the supplier and keep a record.",
              "Follow with negotiations and a purchase order or contract."
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "Suppliers may rely on an LOI and commit resources, then claim losses if the buyer does not proceed.",
              "Binding terms may be created unintentionally.",
              "LOIs can be used to pressure counterparties without real commitment."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Letters of intent are used by buyers across Asia, the Gulf and India to secure supplier capacity and by investors and partners to begin negotiations. Local expectations vary on the level of commitment signalled by an LOI."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Letter of Intent matters",
        "paragraphs": [
          "It clarifies intentions and speeds up negotiations. Care in drafting prevents misunderstandings."
        ]
      },
      {
        "id": "example",
        "title": "Letter of Intent example",
        "paragraphs": [
          "A buyer sends a supplier an LOI stating its intention to purchase 10,000 units per quarter, subject to sample approval and agreement on final price. The LOI is non-binding except for confidentiality."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "States intention to do business and key terms.",
          "Usually non-binding except specified clauses.",
          "Different from a letter of indemnity.",
          "Include expiry and conditions.",
          "State clearly what is binding.",
          "Follow with a definitive agreement."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a letter of intent?",
        "answer": "A document stating an intention to do business and outlining main terms."
      },
      {
        "question": "Is it legally binding?",
        "answer": "Usually not on the main terms, but some clauses can be binding."
      },
      {
        "question": "What is the difference between LOI and MOU?",
        "answer": "An LOI is often one-sided; an MOU records mutual understanding."
      },
      {
        "question": "Is a letter of intent the same as a letter of indemnity?",
        "answer": "No. A letter of indemnity is a shipping document."
      },
      {
        "question": "When should I use an LOI?",
        "answer": "Before negotiating a larger deal or to signal serious interest."
      }
    ],
    "related": [
      "Non-Disclosure Agreement (NDA)",
      "Joint Venture (JV)",
      "Purchase Order (PO)",
      "Request for Quotation (RFQ)",
      "Letter of Indemnity (LOI)"
    ],
    "cta": "Preparing a supply, distribution or partnership deal? Talk to Saudex Global about logistics planning."
  },
  "land-freight": {
    "eyebrow": "Freight glossary",
    "title": "Land Freight: Road and Rail Cargo Transport, Costs, Documents and Cross-Border Trucking | Saudex Global",
    "metaDescription": "Land freight is the transport of cargo overland by truck or train. Learn the modes, how rates are set, the documents and customs formalities for cross-border trucking, and how land freight compares with sea and air.",
    "summary": "Land freight is the transport of goods overland by truck or train.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Land Freight?",
        "paragraphs": [
          "Land freight covers domestic and cross-border road and rail movements, including full and partial loads. It links factories, ports, airports and customers. It is essential for regional trade, such as between neighbouring countries, and it forms the first and last legs of most sea and air shipments."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Land Freight works",
        "subsections": [
          {
            "title": "Modes",
            "bullets": [
              "Road: flexible, door to door, suitable for most cargo.",
              "Rail: efficient for heavy cargo over long distances, with terminals at both ends.",
              "Intermodal: combining road and rail with sea."
            ]
          },
          {
            "title": "How rates are set",
            "bullets": [
              "Distance and route",
              "Weight, volume or number of pallets",
              "FTL or LTL",
              "Fuel, tolls and driver costs",
              "Cross-border fees and waiting time",
              "Special requirements, such as refrigeration or hazardous goods"
            ]
          },
          {
            "title": "Documents",
            "bullets": [
              "Road consignment note or waybill",
              "Commercial invoice and packing list",
              "Customs declarations for cross-border moves",
              "Permits for vehicles, drivers or special cargo",
              "Insurance documents"
            ]
          },
          {
            "title": "Step by step: cross-border road freight",
            "steps": [
              "Book transport and confirm the route, border crossing and timing.",
              "Prepare export, transit and import customs documents.",
              "Load the vehicle and seal it where required.",
              "The truck crosses the border, with customs and immigration checks.",
              "The cargo is cleared, and the truck proceeds to the destination.",
              "The consignee unloads and signs the delivery document."
            ]
          },
          {
            "title": "Border and customs considerations",
            "bullets": [
              "Trucks may need permits to cross borders, or cargo may be transferred to local trucks at a transfer point.",
              "Customs transit systems let goods move under customs control from one place to another across countries, reducing delays. Examples include regional arrangements in Southeast Asia and the Gulf.",
              "Check the opening hours and capacity of border crossings."
            ]
          },
          {
            "title": "Land freight compared with sea and air",
            "bullets": [
              "Land: flexible and fast for short and medium distances.",
              "Sea: cheaper for long distances and heavy cargo.",
              "Air: fastest but most expensive."
            ]
          },
          {
            "title": "Country notes",
            "bullets": [
              "Singapore and Malaysia: heavy cross-border road traffic via Woodlands and Tuas crossings, with customs formalities on both sides.",
              "Southeast Asia: road links connect Malaysia, Thailand, Vietnam and others.",
              "Gulf: road freight links Saudi Arabia, the UAE, Bahrain, Oman and Kuwait, including via the King Fahd Causeway to Bahrain.",
              "India: extensive road and rail networks connect ports, ICDs and industrial regions."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Land Freight matters",
        "paragraphs": [
          "Land transport links all other modes and can be the most flexible option for regional trade. Delays at borders and handovers affect cost and timing, so planning and correct documents are key."
        ]
      },
      {
        "id": "example",
        "title": "Land Freight example",
        "paragraphs": [
          "A truck carries goods from a factory in Johor to a warehouse in Singapore, with customs declarations filed on both sides and a proof of delivery at destination."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Transport of goods by road or rail.",
          "Used for domestic and cross-border movements.",
          "Rates depend on distance, load size and requirements.",
          "Cross-border moves need permits and customs documents.",
          "Compare with sea and air for your needs.",
          "Plan for border delays and handovers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is land freight?",
        "answer": "Transporting goods overland by truck or train."
      },
      {
        "question": "Is land freight cheaper than air?",
        "answer": "Usually yes, but slower for long distances."
      },
      {
        "question": "Can I send goods across borders by road?",
        "answer": "Yes, with the right permits and customs documents."
      },
      {
        "question": "What is a customs transit system?",
        "answer": "A system that lets goods move under customs control across borders."
      },
      {
        "question": "Do I need insurance?",
        "answer": "Yes, for goods in transit."
      }
    ],
    "related": [
      "Full Truckload (FTL) and Less than Truckload (LTL)",
      "Haulage",
      "Rail Freight",
      "Intermodal Transport",
      "Cross-Border Trade",
      "In-Bond"
    ],
    "cta": "Need cross-border trucking from Singapore or Malaysia, or road freight in the Gulf and India? Contact Saudex Global."
  },
  "letter-of-indemnity-loi": {
    "eyebrow": "Freight glossary",
    "title": "Letter of Indemnity (LOI) in Shipping: Meaning, Uses, Risks and Why Carriers Ask for Bank Guarantees | Saudex Global",
    "metaDescription": "A letter of indemnity is a promise to compensate a carrier or other party for losses from a specific action, often releasing cargo without the original bill of lading. Learn the uses, risks, bank guarantee requirement and safer alternatives.",
    "summary": "A letter of indemnity (LOI) is a document in which one party promises to compensate another for losses arising from a specific action, such as releasing cargo without presenting the original bill of lading.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Letter of Indemnity?",
        "paragraphs": [
          "In shipping, the most common LOI is used when the consignee does not have the original bill of lading but wants the cargo released. The consignee gives the carrier a letter promising to compensate it if anyone else later claims the cargo. Because the carrier takes a real risk, it often asks for a bank guarantee or counter-signature."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Letter of Indemnity works",
        "subsections": [
          {
            "title": "Common uses",
            "bullets": [
              "Release without original B/L: originals are delayed or lost.",
              "Delivery to a different place or party: where the B/L terms need to be departed from.",
              "Issuing a clean B/L despite damage notation: usually refused by reputable carriers because it can be misleading and may be fraudulent.",
              "Switching bills of lading: to change details, subject to carrier approval."
            ]
          },
          {
            "title": "Step by step: release without original B/L",
            "steps": [
              "The consignee requests release and explains the reason.",
              "The carrier or agent asks for a letter of indemnity in its standard form.",
              "The consignee signs it, and a bank often countersigns or issues a guarantee.",
              "The guarantee is often for an amount that exceeds the value of the cargo, such as 100% to 150%, depending on the carrier's policy.",
              "The carrier releases the cargo and holds the LOI until it receives the original B/L.",
              "Once the original is returned, the LOI and guarantee are released."
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "For carriers: the real holder of the original B/L may claim the cargo and the carrier could be liable.",
              "For consignees: they take on liability and the cost of the guarantee.",
              "For sellers: if the LOI is used before they are paid, they lose control of the goods.",
              "Insurance issues: liability for delivery without original B/L is often excluded from standard cover."
            ]
          },
          {
            "title": "Safer alternatives",
            "bullets": [
              "Telex release or surrendered B/L, after payment.",
              "Sea waybill, for trusted trades.",
              "Electronic B/L, where accepted.",
              "Plan courier time so originals arrive before the cargo."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "LOIs are used in trade routes across Asia, the Gulf, India and Europe when documents are delayed. Local practice for guarantees and bank countersignatures varies, so ask the carrier's agent for its requirements early."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Letter of Indemnity matters",
        "paragraphs": [
          "It can prevent expensive demurrage when originals are late, but it carries legal and financial risk. Use it carefully, and not as a routine substitute for proper documents."
        ]
      },
      {
        "id": "example",
        "title": "Letter of Indemnity example",
        "paragraphs": [
          "A buyer's documents are delayed. It provides a letter of indemnity and a bank guarantee to the carrier, which releases the cargo. When the original B/L arrives, the buyer surrenders it and the guarantee is released."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A promise to compensate the carrier for releasing cargo without original B/L.",
          "Often backed by a bank guarantee.",
          "Carriers set their own forms and conditions.",
          "Risky for all parties; avoid as a habit.",
          "Not for issuing a clean B/L for damaged goods.",
          "Safer options include telex release and sea waybill."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an LOI in shipping?",
        "answer": "A letter promising to compensate for releasing cargo without original documents."
      },
      {
        "question": "Why do carriers ask for a bank guarantee?",
        "answer": "To protect themselves if someone else claims the cargo."
      },
      {
        "question": "Is an LOI the same as a letter of intent?",
        "answer": "No. A letter of intent states an intention to do business."
      },
      {
        "question": "Can an LOI be used to clean a B/L?",
        "answer": "Reputable carriers avoid it because it can be misleading."
      },
      {
        "question": "How can I avoid needing one?",
        "answer": "Plan courier time, or use telex release or a sea waybill."
      }
    ],
    "related": [
      "Original Bill of Lading",
      "Telex Release",
      "Bank Guarantee",
      "Delivery Order (D/O)",
      "Bill of Lading (B/L)",
      "Demurrage"
    ],
    "cta": "Facing delayed documents and cargo waiting at port? Contact Saudex Global for options."
  },
  "licensed-manufacturing-warehouse-lmw": {
    "eyebrow": "Freight glossary",
    "title": "Licensed Manufacturing Warehouse (LMW) Malaysia: Benefits, Requirements, Customs Forms and LMW vs FIZ | Saudex Global",
    "metaDescription": "An LMW is a Malaysian customs-licensed factory that can import raw materials with duty and tax relief for manufacturing. Learn how an LMW works, the benefits, the customs forms and records, and how it compares with FIZ.",
    "summary": "A Licensed Manufacturing Warehouse (LMW) is a Malaysian customs-licensed manufacturing facility that is allowed to import raw materials and components with duty and tax relief for use in producing goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Licensed Manufacturing Warehouse?",
        "paragraphs": [
          "The LMW scheme is designed for manufacturers, especially those that export a significant share of their output. The factory is licensed under customs law and treated as a warehouse. Goods and materials stay under customs supervision, and duty and tax relief applies on inputs used to make products for export."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Licensed Manufacturing Warehouse works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The manufacturer applies to RMCD for an LMW licence and meets the conditions.",
              "After approval, raw materials and components are imported under the scheme, without duty and tax.",
              "The factory manufactures goods and maintains detailed stock and production records.",
              "Finished goods are exported, or removed for the Malaysian market under customs declarations.",
              "Duty and tax are paid on goods and materials sold locally, according to the rules.",
              "Customs audits the records."
            ]
          },
          {
            "title": "Customs documents",
            "paragraphs": [
              "Movements involving licensed warehouses use customs forms, such as those for entering goods into the warehouse and for removal from it. Your customs agent can advise on the forms and procedures."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Lower input costs through duty and tax relief",
              "Better cash flow",
              "Supports export competitiveness",
              "Flexibility in sourcing materials globally"
            ]
          },
          {
            "title": "Requirements and risks",
            "bullets": [
              "Strong inventory control and records",
              "Compliance with customs conditions and audits",
              "Accurate reporting of waste and scrap",
              "Penalties and possible licence suspension for breaches"
            ]
          },
          {
            "title": "LMW vs FIZ",
            "bullets": [
              "LMW: a licensed factory anywhere that is approved.",
              "FIZ: a designated zone with multiple companies."
            ],
            "paragraphs": [
              "Both provide duty relief on inputs for export manufacturing, with differences in location, rules and operation."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Licensed Manufacturing Warehouse matters",
        "paragraphs": [
          "LMW status is a competitive advantage for Malaysian manufacturers. For buyers and partners, it signals a supplier set up for export production, but compliance depends on the supplier's record keeping."
        ]
      },
      {
        "id": "example",
        "title": "Licensed Manufacturing Warehouse example",
        "paragraphs": [
          "A Malaysian factory with LMW status imports components duty-free, assembles products and exports them. It records every movement of stock and reports to customs."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Customs-licensed factory with duty relief on inputs.",
          "For export-oriented manufacturers.",
          "Strict stock records and customs supervision.",
          "Duty is payable on local sales.",
          "Different from FIZ, a designated zone.",
          "Compliance failures can lead to penalties."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an LMW?",
        "answer": "A licensed factory with duty relief on imported inputs."
      },
      {
        "question": "Who can apply?",
        "answer": "Manufacturers that meet RMCD's conditions."
      },
      {
        "question": "Do LMW goods pay duty?",
        "answer": "Not on inputs for export, but local sales are dutiable."
      },
      {
        "question": "What is the difference between LMW and FIZ?",
        "answer": "An LMW is a licensed factory; an FIZ is a zone."
      },
      {
        "question": "Which forms are used?",
        "answer": "Customs forms for warehouse entry and removal."
      }
    ],
    "related": [
      "Free Industrial Zone (FIZ)",
      "Licensed Warehouse (Malaysia)",
      "K8 (Customs Form No. 8)",
      "K9 (Customs Form No. 9)",
      "Royal Malaysian Customs Department (RMCD)",
      "Bonded Warehouse"
    ],
    "cta": "Looking for Malaysian manufacturers or support with duty-free input schemes? Contact Saudex Global."
  },
  "licensed-warehouse-malaysia": {
    "eyebrow": "Freight glossary",
    "title": "Licensed Warehouse Malaysia: Meaning, Types, How Duty Deferral Works and Customs Procedures | Saudex Global",
    "metaDescription": "A licensed warehouse in Malaysia stores dutiable goods under customs control without payment of duty until removal. Learn the types, how it works, the records and forms involved and the benefits for importers.",
    "summary": "A licensed warehouse in Malaysia is a customs-approved facility where dutiable goods can be stored without paying duty until they are removed for use, sale or export.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Licensed Warehouse?",
        "paragraphs": [
          "Malaysian customs law allows the licensing of warehouses for storing goods under customs supervision. It works as the Malaysian version of a bonded warehouse. Licensed warehouses can be operated by private companies or public operators who store goods for others. Duty and tax are payable when goods are removed for domestic use."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Licensed Warehouse works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The importer declares goods for warehousing and moves them to the licensed warehouse under customs control.",
              "The warehouse operator records the goods in its stock records.",
              "Goods stay in the warehouse without duty payment, within the licence conditions.",
              "When goods are needed, a declaration is made for removal, and duty and tax are paid.",
              "Goods for export are removed under an export procedure, without local duty.",
              "Customs may audit the stock and records."
            ]
          },
          {
            "title": "Types",
            "bullets": [
              "Public licensed warehouse: storage services for several customers.",
              "Private licensed warehouse: for one company's own goods.",
              "Specialised warehouses: for specific goods, such as liquor or tobacco."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Deferred duty and improved cash flow",
              "Flexibility to decide whether goods are sold locally or exported",
              "Support for re-export and regional distribution",
              "Secure storage with customs supervision"
            ]
          },
          {
            "title": "Compliance points",
            "bullets": [
              "Keep accurate records and reconcile stock.",
              "Follow the conditions of the licence.",
              "Use the correct customs forms for entry and removal.",
              "Be ready for audits and inspections."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Malaysia's ports, free zones and licensed warehouses support regional distribution to Southeast Asia. Importers in Singapore, the Gulf and other markets sometimes use Malaysian facilities as part of regional supply chains. Check the customs, tax and routing rules for your route."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Licensed Warehouse matters",
        "paragraphs": [
          "It gives importers more control over duty timing and inventory. Non-compliance can lead to penalties, so choose reliable operators."
        ]
      },
      {
        "id": "example",
        "title": "Licensed Warehouse example",
        "paragraphs": [
          "An importer stores dutiable goods in a licensed warehouse and pays duty only as goods are removed for sale in Malaysia. Other goods are exported without Malaysian duty."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Malaysia's customs-supervised storage with duty deferral.",
          "Can be public or private.",
          "Duty payable on removal for local use.",
          "Strict records and audits.",
          "Use correct customs forms.",
          "Related to LMW and free zones."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a licensed warehouse in Malaysia?",
        "answer": "A customs-approved warehouse for storing goods without paying duty until removal."
      },
      {
        "question": "Is it the same as a bonded warehouse?",
        "answer": "It serves the same purpose."
      },
      {
        "question": "Who pays duty?",
        "answer": "The owner or importer when goods are removed for domestic use."
      },
      {
        "question": "Can I store goods for re-export?",
        "answer": "Yes, under customs procedures."
      },
      {
        "question": "How do I choose a warehouse operator?",
        "answer": "Check licence status, records, security and experience."
      }
    ],
    "related": [
      "Bonded Warehouse",
      "Licensed Manufacturing Warehouse (LMW)",
      "K8 (Customs Form No. 8)",
      "K9 (Customs Form No. 9)",
      "Royal Malaysian Customs Department (RMCD)",
      "Re-export"
    ],
    "cta": "Planning regional storage or re-export from Malaysia? Contact Saudex Global."
  },
  "liner-shipping": {
    "eyebrow": "Freight glossary",
    "title": "Liner Shipping: Meaning, How Scheduled Container Services Work, Alliances and Liner vs Tramp | Saudex Global",
    "metaDescription": "Liner shipping operates vessels on fixed routes and published schedules. Learn how liner services work, how alliances and vessel sharing affect your cargo, and how liner differs from tramp shipping.",
    "summary": "Liner shipping is a scheduled ocean transport service in which vessels sail on fixed routes, calling at set ports on published timetables.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Liner Shipping?",
        "paragraphs": [
          "Most containers move on liner services. A shipping line publishes its sailing schedule, and shippers book space on a vessel for a specific voyage. Rates follow the carrier's tariff or contract. This differs from tramp shipping, where vessels are chartered for specific voyages without a fixed schedule, common for bulk cargo."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Liner Shipping works",
        "subsections": [
          {
            "title": "Key features",
            "bullets": [
              "Regular schedules: weekly or other fixed frequencies on each loop.",
              "Fixed port rotations: the same ports in the same order.",
              "Published rates and terms: carrier tariffs and conditions of carriage.",
              "Bills of lading: the carrier issues a bill of lading for each shipment."
            ]
          },
          {
            "title": "Alliances and vessel sharing",
            "paragraphs": [
              "Many carriers cooperate through alliances or vessel-sharing agreements, where they share space on each other's ships to offer more port coverage and frequency. These arrangements change over time, so the carrier you book with may not operate every ship on your service."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The shipper checks schedules and books space.",
              "The carrier confirms the booking with vessel, voyage and cut-offs.",
              "The cargo is delivered to the terminal before cut-off.",
              "The vessel loads, sails and calls at the ports on its rotation.",
              "The cargo is discharged at the port of discharge, or transhipped to another service."
            ]
          },
          {
            "title": "Reliability",
            "paragraphs": [
              "Schedule reliability varies by carrier and route. Disruptions such as congestion, weather and canal or port closures can cause delays, blank sailings and omitted calls."
            ]
          },
          {
            "title": "Liner vs tramp",
            "bullets": [
              "Liner: scheduled, container and general cargo, rates per container or tonne.",
              "Tramp: unscheduled, chartered for each voyage, mainly bulk, rates per voyage or per tonne."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Liner services link major hubs worldwide. Typical trade lanes relevant to Asia-Pacific and Gulf trade include intra-Asia, Asia to the Middle East and Red Sea, Asia to Europe and transpacific. Check the services that serve your exact ports."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Liner Shipping matters",
        "paragraphs": [
          "It gives predictable options for regular shipments, but it is not immune to disruption. Understanding schedules, alliances and routings helps you choose reliable services and plan buffers."
        ]
      },
      {
        "id": "example",
        "title": "Liner Shipping example",
        "paragraphs": [
          "A shipper books a weekly service from Singapore to Jebel Ali. The vessel follows a published rotation, and the shipper uses the schedule to plan production and delivery."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Scheduled service on fixed routes.",
          "Alliances and vessel sharing affect coverage.",
          "Rates and terms follow carrier tariffs or contracts.",
          "Reliability varies, so monitor performance.",
          "Different from tramp shipping.",
          "Check routing and transhipment ports."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is liner shipping?",
        "answer": "Scheduled ocean transport on fixed routes."
      },
      {
        "question": "What is the difference between liner and tramp shipping?",
        "answer": "Liner is scheduled; tramp is chartered per voyage."
      },
      {
        "question": "What are shipping alliances?",
        "answer": "Agreements where carriers share vessel space on services."
      },
      {
        "question": "Can I book directly with a shipping line?",
        "answer": "Yes, or through a forwarder."
      },
      {
        "question": "How reliable are liner schedules?",
        "answer": "It varies by carrier and route and can be affected by disruptions."
      }
    ],
    "related": [
      "Shipping Line",
      "Mother Vessel",
      "Feeder Vessel",
      "Blank Sailing",
      "Booking Confirmation",
      "Bulk Cargo"
    ],
    "cta": "Want help comparing services and carriers for your lane? Contact Saudex Global."
  },
  "lead-time": {
    "eyebrow": "Freight glossary",
    "title": "Lead Time: Meaning, Components, Formula, Lead Time vs Transit Time and How to Reduce It | Saudex Global",
    "metaDescription": "Lead time is the total time from placing an order to receiving the goods. Learn the components, how to calculate it, lead time vs transit time and cycle time, and practical ways to shorten and stabilise it.",
    "summary": "Lead time is the total time between placing an order and receiving the goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Lead Time?",
        "paragraphs": [
          "For an importer, lead time includes everything from the decision to buy to the moment the goods are in your warehouse and ready to sell. It is the number that drives how much stock you need and when to reorder. Lead time can be short and reliable or long and uncertain, depending on the supplier, product and route."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Lead Time works",
        "subsections": [
          {
            "title": "Components of import lead time",
            "steps": [
              "Order processing: supplier confirms the order and issues invoices or documents.",
              "Production or preparation: manufacturing, or picking from stock.",
              "Quality control and inspection: time for checks and corrections.",
              "Pickup and origin handling: trucking to the port or airport, export clearance and cut-off.",
              "Main transit: ocean or air movement, including transhipment waits.",
              "Arrival and import clearance: discharge, customs, inspection and permits.",
              "Delivery: trucking to your warehouse and receiving."
            ],
            "paragraphs": [
              "Lead time = order processing + production + inspection + origin handling + transit + clearance + delivery"
            ]
          },
          {
            "title": "Lead time vs related terms",
            "bullets": [
              "Transit time: only the movement of the goods from origin to destination.",
              "Cycle time: time taken to complete a process step, such as production.",
              "Delivery time: from dispatch to receipt.",
              "Customer lead time: time from customer order to delivery to the customer."
            ]
          },
          {
            "title": "What affects lead time",
            "bullets": [
              "Supplier capacity and production schedules",
              "Order size and customisation",
              "Shipping mode and route, and carrier schedules",
              "Port congestion and blank sailings",
              "Customs clearance and permits",
              "Inspection and rework",
              "Documentation errors",
              "Seasonal peaks such as holidays"
            ]
          },
          {
            "title": "How to reduce and stabilise lead time",
            "steps": [
              "Share forecasts with suppliers so they can plan.",
              "Qualify reliable suppliers and agree delivery penalties or incentives.",
              "Prepare documents and permits in advance.",
              "Pre-book shipping space and meet cut-offs.",
              "Use consolidated shipments and efficient routes.",
              "Clear customs quickly, with correct data.",
              "Consider holding some stock closer to the customer.",
              "Track each stage so you can find delays."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why variability matters as much as length",
        "paragraphs": [
          "A long but predictable lead time is easier to manage than a shorter, unpredictable one. Variability forces you to hold extra safety stock."
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Lead Time matters",
        "paragraphs": [
          "Lead time affects inventory levels, customer service and cash flow. It also influences supplier choice, for example a cheaper but slower supplier may cost more once inventory and risk are included. Measuring actual lead time per supplier and lane helps with planning."
        ]
      },
      {
        "id": "example",
        "title": "Lead Time example",
        "paragraphs": [
          "An importer orders goods with 20 days of production, 3 days of inspection and origin handling, 14 days of ocean transit, 4 days of clearance and 1 day of delivery, giving a lead time of about 42 days. It plans orders accordingly and keeps safety stock for delays."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Total time from order to receipt.",
          "Includes production, handling, transit, clearance and delivery.",
          "Different from transit time.",
          "Variability increases the need for safety stock.",
          "Measure actual lead times by supplier and lane.",
          "Shorten it through planning, documentation and reliable partners."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is lead time?",
        "answer": "The time from placing an order to receiving the goods."
      },
      {
        "question": "What is the difference between lead time and transit time?",
        "answer": "Transit time covers only the movement; lead time includes everything."
      },
      {
        "question": "How do I calculate lead time?",
        "answer": "Add up the time of each stage from order to receipt."
      },
      {
        "question": "How can I reduce lead time?",
        "answer": "Better planning, reliable suppliers, prepared documents and efficient logistics."
      },
      {
        "question": "Why does lead time matter for inventory?",
        "answer": "Longer or more variable lead times need higher stock levels."
      }
    ],
    "related": [
      "Transit Time",
      "Safety Stock",
      "Just-in-Time (JIT)",
      "Inventory Turnover",
      "Dwell Time",
      "Customs Clearance"
    ]
  },
  "logistics": {
    "eyebrow": "Freight glossary",
    "title": "Logistics: Meaning, Functions, Types, Logistics vs Supply Chain and How It Works | Saudex Global",
    "metaDescription": "Logistics is the planning and management of the movement and storage of goods and information. Learn the key functions, types (inbound, outbound, reverse, third-party), logistics vs supply chain and cost drivers.",
    "summary": "Logistics is the planning, execution and control of the movement and storage of goods, services and related information from origin to destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Logistics?",
        "paragraphs": [
          "The word comes from military use, where it described supplying armies. In business, logistics makes sure goods are in the right place, at the right time, in the right condition and at the right cost. It covers transport, warehousing, inventory, packaging, customs and information flows."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Logistics works",
        "subsections": [
          {
            "title": "Key functions",
            "bullets": [
              "Transportation: moving goods by sea, air, road or rail.",
              "Warehousing: storing and handling goods.",
              "Inventory management: controlling stock levels.",
              "Packaging and labelling: protecting goods and providing information.",
              "Order processing and fulfilment: getting orders to customers.",
              "Customs and documentation: meeting import and export requirements.",
              "Information and tracking: providing visibility of goods and status."
            ]
          },
          {
            "title": "Types of logistics",
            "bullets": [
              "Inbound logistics: receiving goods from suppliers.",
              "Outbound logistics: delivering goods to customers.",
              "Reverse logistics: handling returns and recycling.",
              "Third-party logistics (3PL): outsourcing logistics to specialist providers.",
              "Fourth-party logistics (4PL): coordinating all logistics providers and the supply chain.",
              "Global or international logistics: cross-border flows involving customs and multiple modes."
            ]
          },
          {
            "title": "Logistics vs supply chain management",
            "paragraphs": [
              "Logistics focuses on moving and storing goods efficiently. Supply chain management is broader and includes sourcing, production planning and partner relationships. Logistics is one part of the supply chain."
            ]
          },
          {
            "title": "Main cost drivers",
            "bullets": [
              "Transport mode, distance and weight or volume",
              "Fuel prices and surcharges",
              "Warehousing and handling",
              "Customs duties and taxes",
              "Packaging",
              "Insurance",
              "Delays, such as demurrage, detention and storage",
              "Labour and technology"
            ]
          },
          {
            "title": "Ways to improve logistics performance",
            "steps": [
              "Choose the right mode for each shipment, balancing cost and speed.",
              "Consolidate shipments to reduce cost.",
              "Improve forecasting and planning.",
              "Use accurate documents and data to avoid delays.",
              "Work with reliable partners, and measure their performance.",
              "Use tracking and visibility tools.",
              "Review packaging for protection and space efficiency.",
              "Plan for disruption with contingency options."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Logistics matters",
        "paragraphs": [
          "Logistics affects cost, delivery speed, customer satisfaction and competitiveness. It is often a large share of the cost of goods, especially for imports. Good logistics supports growth, while poor logistics causes delays, damage and lost customers."
        ]
      },
      {
        "id": "example",
        "title": "Logistics example",
        "paragraphs": [
          "A company imports goods from an overseas factory. Logistics includes booking ocean freight, arranging customs clearance, storing goods in a warehouse and delivering orders to customers."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Moves and stores goods and information.",
          "Includes transport, warehousing, inventory, packaging and customs.",
          "Types include inbound, outbound, reverse and third-party.",
          "A part of supply chain management.",
          "Cost depends on mode, distance, handling and delays.",
          "Good planning and data improve performance."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is logistics?",
        "answer": "Managing the movement and storage of goods and information."
      },
      {
        "question": "What is the difference between logistics and supply chain?",
        "answer": "Logistics is part of the broader supply chain."
      },
      {
        "question": "What are the types of logistics?",
        "answer": "Inbound, outbound, reverse, third-party and global logistics."
      },
      {
        "question": "Why is logistics important?",
        "answer": "It affects cost, speed and customer satisfaction."
      },
      {
        "question": "Should I outsource logistics?",
        "answer": "It can help if you lack scale or expertise."
      }
    ],
    "related": [
      "Supply Chain Management (SCM)",
      "Inbound Logistics",
      "Outbound Logistics",
      "Reverse Logistics",
      "Third-Party Logistics (3PL)",
      "Freight Forwarder"
    ]
  },
  "lcl-less-than-container-load": {
    "eyebrow": "Freight glossary",
    "title": "LCL Shipping (Less than Container Load): Meaning, Cost, Process and Risks | Saudex Global",
    "metaDescription": "LCL means your cargo shares a container with other shippers. Learn how LCL is priced, the steps, transit times, risks and when FCL is the better choice.",
    "summary": "LCL (Less than Container Load) is a shipping method in which your cargo shares a container with goods from other shippers, and you pay only for the space or weight you use.",
    "sections": [
      {
        "id": "definition",
        "title": "What is LCL (Less than Container Load)?",
        "paragraphs": [
          "LCL is for shipments that are too small to fill a container. A freight forwarder or consolidator collects cargo from several shippers, loads it together in one container at a container freight station (CFS), and ships it to the destination. There it is unloaded and separated for each consignee. Because multiple shippers share the container, each shipment gets its own house bill of lading, and the master bill of lading is held by the forwarder."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How LCL (Less than Container Load) works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "Request a quote with cargo dimensions, weight, packaging and destination.",
              "Book with the forwarder and deliver the cargo to its CFS before the cut-off.",
              "The CFS checks, measures and consolidates the cargo into a container.",
              "The forwarder issues a house B/L and the container is shipped.",
              "At the destination CFS, the container is deconsolidated.",
              "Customs clearance happens for each consignee, and cargo is released after charges are paid.",
              "The consignee collects the cargo or arranges delivery."
            ]
          },
          {
            "title": "How LCL is priced",
            "paragraphs": [
              "LCL is usually charged per cubic metre or per ton, whichever is greater (called W/M or revenue ton). There is often a minimum charge of around one cubic metre. On top of freight, expect CFS handling, documentation, terminal and delivery charges at both ends. Always ask for a complete quote, because LCL local charges can make up a large part of the total."
            ]
          },
          {
            "title": "Pros and cons",
            "bullets": [
              "Benefits: lower cost for small volumes, no need to fill a container, flexible shipment frequency.",
              "Drawbacks: more handling and a slightly higher risk of damage or delay, longer transit due to consolidation, and clearance delays if any other shipper's cargo is held."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why LCL (Less than Container Load) matters",
        "paragraphs": [
          "LCL lets small and growing importers move goods internationally without paying for a full container. But it can cost more per cubic metre than FCL. As volume grows, compare FCL against LCL. Packaging also matters because cargo is handled more times, so use strong cartons and pallets and clear marks."
        ]
      },
      {
        "id": "example",
        "title": "LCL (Less than Container Load) example",
        "paragraphs": [
          "An importer buys 6 cubic metres of goods from a supplier in Singapore. It books LCL to Jeddah, pays per cubic metre plus local charges, and receives a house B/L. The cargo is consolidated with other shipments, shipped, deconsolidated in Jeddah and delivered to the importer's warehouse after clearance."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "You pay for the space or weight used, usually per W/M.",
          "Allow extra time for consolidation and deconsolidation.",
          "Ask for all local charges up front.",
          "Pack for extra handling and label clearly.",
          "Compare with FCL once volume grows.",
          "Each shipment has its own house B/L."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does LCL mean in shipping?",
        "answer": "Less than container load: your cargo shares a container."
      },
      {
        "question": "When should I use LCL instead of FCL?",
        "answer": "For small volumes, typically below about 10 to 15 cubic metres."
      },
      {
        "question": "How is LCL freight calculated?",
        "answer": "Per cubic metre or per ton, whichever is greater."
      },
      {
        "question": "Is LCL slower than FCL?",
        "answer": "Usually, because of consolidation and deconsolidation."
      },
      {
        "question": "Is LCL safe?",
        "answer": "Yes, with good packaging and insurance."
      }
    ],
    "related": [
      "Full Container Load (FCL)",
      "Consolidation",
      "Deconsolidation",
      "Container Freight Station (CFS)",
      "House Bill of Lading (HBL)",
      "Revenue Ton"
    ]
  },
  "laytime": {
    "eyebrow": "Freight glossary",
    "title": "Laytime in Chartering: Meaning, Laytime Calculation, Demurrage and Despatch, SHINC and SHEX and Notice of Readiness | Saudex Global",
    "metaDescription": "Laytime is the time allowed in a charter party for loading or discharging a vessel. Learn how laytime starts, how it is calculated, terms such as SHINC, SHEX and weather working days, demurrage and despatch, and a worked laytime example.",
    "summary": "Laytime is the period agreed in a charter party during which a charterer may load or discharge a vessel without paying extra.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Laytime?",
        "paragraphs": [
          "Laytime is a key concept in voyage chartering, especially for bulk cargo. The shipowner provides the vessel, and the charterer agrees to load and discharge within a set time. If the charterer takes longer, it pays demurrage. If it finishes early, the owner may pay despatch."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Laytime works",
        "paragraphs": [
          "When laytime starts Laytime usually begins after a valid notice of readiness (NOR) is given and accepted, and after any notice time stated in the charter party. The vessel must normally be an \"arrived ship\" at the place named in the contract. The exact rules depend on the charter party and the law that applies."
        ],
        "subsections": [
          {
            "title": "Common laytime terms",
            "bullets": [
              "Running hours or consecutive days: time counts continuously, including weekends and holidays.",
              "Weather working days (WWD): time counts only on days when weather allows work.",
              "SHINC: Sundays and holidays included.",
              "SHEX: Sundays and holidays excluded.",
              "Reversible laytime: laytime for loading and discharging is added together and used as one pool.",
              "Fixed laytime: a set number of hours or days.",
              "Rate-based laytime: calculated from the cargo quantity divided by an agreed loading or discharging rate."
            ]
          },
          {
            "title": "Demurrage and despatch",
            "bullets": [
              "Demurrage: an agreed daily rate payable by the charterer for time used beyond laytime.",
              "Despatch: a reward, often half the demurrage rate, for finishing before laytime ends."
            ],
            "paragraphs": [
              "In many charters, once a vessel is on demurrage, it stays on demurrage regardless of exceptions, unless the contract says otherwise."
            ]
          },
          {
            "title": "Documents used",
            "bullets": [
              "Charter party",
              "Notice of readiness",
              "Statement of facts: a record of events and times at the port",
              "Time sheet and laytime calculation",
              "Cargo documents, such as bills of lading"
            ]
          },
          {
            "title": "Worked example",
            "paragraphs": [
              "A charter party allows 3 days for loading, SHINC. The vessel gives NOR and laytime starts. Loading takes 4 days and 6 hours."
            ],
            "bullets": [
              "Laytime allowed: 3 days",
              "Time used: 4 days and 6 hours",
              "Excess time: 1 day and 6 hours",
              "If demurrage is USD 20,000 per day, demurrage = 1.25 × 20,000 = USD 25,000"
            ]
          },
          {
            "title": "Step by step: managing laytime",
            "steps": [
              "Understand the laytime terms in the charter party before agreeing them.",
              "Plan cargo readiness and port operations to meet laytime.",
              "Check the validity of the NOR and the start time of laytime.",
              "Keep accurate records of times and events.",
              "Prepare the laytime calculation promptly after completion.",
              "Address disputes with evidence from the statement of facts."
            ]
          },
          {
            "title": "Common disputes",
            "bullets": [
              "Whether the notice of readiness was valid",
              "Whether the vessel had arrived",
              "Exceptions for weather, strikes and holidays",
              "Interruptions to loading and discharging",
              "Interpretation of ambiguous charter party clauses"
            ]
          },
          {
            "title": "Laytime vs container free time",
            "paragraphs": [
              "Laytime applies to chartered vessels. Free time and demurrage for containers are separate concepts, though similar in principle: allowed time followed by daily charges."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Bulk and commodity trades involving the Gulf, India and Southeast Asia often use voyage charters with laytime terms. Local port practices, working hours and holidays affect laytime, so check them."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Laytime matters",
        "paragraphs": [
          "Time on a vessel is costly. Clear laytime terms and careful records avoid large demurrage claims."
        ]
      },
      {
        "id": "example",
        "title": "Laytime example",
        "paragraphs": [
          "A charterer loads a bulk cargo in four days and six hours when three days were allowed. It pays demurrage on the extra time."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Time allowed for loading or discharging a chartered vessel.",
          "Starts after a valid notice of readiness.",
          "Terms such as SHINC and SHEX affect counting.",
          "Excess time leads to demurrage; early finish may earn despatch.",
          "Keep detailed records.",
          "Different from container free time."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is laytime?",
        "answer": "The time allowed to load or discharge a chartered vessel."
      },
      {
        "question": "What is demurrage in chartering?",
        "answer": "Payment for time used beyond laytime."
      },
      {
        "question": "What is despatch?",
        "answer": "A reward for finishing early."
      },
      {
        "question": "What does SHEX mean?",
        "answer": "Sundays and holidays excluded."
      },
      {
        "question": "What is a statement of facts?",
        "answer": "A record of times and events at the port."
      }
    ],
    "cta": "Shipping bulk or project cargo and want help planning port operations and schedules? Contact Saudex Global.",
    "related": [
      "Notice of Readiness (NOR)",
      "Demurrage",
      "Bulk Cargo",
      "Dead Freight",
      "Vessel",
      "Port"
    ]
  },
  "last-free-day-lfd": {
    "eyebrow": "Freight glossary",
    "title": "Last Free Day (LFD): How It Is Calculated, LFD for Pickup vs Return, Demurrage Rates and How to Avoid Charges | Saudex Global",
    "metaDescription": "The last free day is the final day a container can stay at the terminal, or be held outside it, without charges. Learn how LFD is calculated for demurrage and detention, how weekends and holidays count, an example, how to find your LFD and how to avoid charges.",
    "summary": "The last free day (LFD) is the final day a container can remain at the terminal, or be used outside it, without incurring demurrage or detention.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Last Free Day?",
        "paragraphs": [
          "Carriers and terminals give a set number of free days. The last free day is the final day of that free period. After it, daily charges begin. There can be more than one LFD for a container:"
        ],
        "bullets": [
          "LFD for pickup (demurrage): the last day to collect a full import container from the terminal.",
          "LFD for return (detention): the last day to return the empty container.",
          "LFD for storage: a terminal's own free period, separate from the carrier's."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Last Free Day works",
        "subsections": [
          {
            "title": "How LFD is calculated",
            "paragraphs": [
              "LFD depends on the start date and number of free days.",
              "LFD = start date + number of free days − 1 (if the first day counts as day one)."
            ],
            "bullets": [
              "Start date: usually the discharge date of the container from the vessel, though some carriers count from the day after discharge.",
              "Free days: as stated in the carrier's tariff, contract or booking terms.",
              "Weekends and holidays: may or may not count, depending on the rules."
            ]
          },
          {
            "title": "Worked example",
            "paragraphs": [
              "A container is discharged on Monday 3 March with five free days, with weekends counting."
            ],
            "bullets": [
              "Day 1: Monday 3 March",
              "Day 2: Tuesday 4 March",
              "Day 3: Wednesday 5 March",
              "Day 4: Thursday 6 March",
              "Day 5: Friday 7 March The LFD is Friday 7 March. Charges begin on Saturday 8 March. If weekends do not count, the LFD would be later."
            ]
          },
          {
            "title": "How to find your LFD",
            "steps": [
              "Check the arrival notice and the carrier's website or portal.",
              "Ask your forwarder or customs broker.",
              "Check the terminal's website or the port community system.",
              "Confirm whether the date refers to demurrage, detention or terminal storage.",
              "Check for any changes if the vessel's discharge date moves."
            ]
          },
          {
            "title": "Typical charges after the LFD",
            "paragraphs": [
              "Demurrage and detention are charged per day, often at rising rates over time. Terminal storage may also be charged per day. The rates are set in the carrier's tariff or contract."
            ]
          },
          {
            "title": "How to avoid charges",
            "bullets": [
              "Prepare customs documents and permits before arrival.",
              "Pay charges and obtain the delivery order early.",
              "Book trucking and warehouse receiving in advance.",
              "Consider pre-pull if the warehouse is not ready.",
              "Ask for extra free days in contracts.",
              "Track discharge and update your plans if the schedule changes.",
              "Return empty containers promptly, and keep proof of return."
            ]
          },
          {
            "title": "Disputes",
            "paragraphs": [
              "If delays are caused by the carrier, the terminal or the authorities, you may be able to ask for an extension or waiver. Keep evidence, such as emails, timestamps and customs notices."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Practices for counting free days and holidays differ by port and carrier. At busy hubs in Singapore, Malaysia, the Gulf and India, check local rules for weekends and public holidays."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Last Free Day matters",
        "paragraphs": [
          "It is the key date for avoiding costly charges. Knowing it from the start lets you plan clearance, trucking and unloading."
        ]
      },
      {
        "id": "example",
        "title": "Last Free Day example",
        "paragraphs": [
          "An importer sees an LFD of 7 March on its arrival notice. It clears customs by 5 March and collects the container on 6 March, avoiding demurrage."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The last day before charges start.",
          "Separate LFDs may apply for pickup and return.",
          "Depends on start date, free days and counting rules.",
          "Weekends and holidays may count.",
          "Ask your forwarder for the LFD.",
          "Plan clearance and trucking before it."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the last free day?",
        "answer": "The final day before demurrage or detention charges start."
      },
      {
        "question": "How do I calculate LFD?",
        "answer": "Start date plus free days, following the counting rules."
      },
      {
        "question": "Do weekends count?",
        "answer": "Often, but check the tariff."
      },
      {
        "question": "Can the LFD change?",
        "answer": "Yes, if the discharge date changes."
      },
      {
        "question": "What happens after the LFD?",
        "answer": "Daily charges apply."
      }
    ],
    "cta": "Want help tracking your last free day and avoiding demurrage? Contact Saudex Global.",
    "related": [
      "Free Time",
      "Demurrage",
      "Detention",
      "Arrival Notice",
      "Dwell Time",
      "Delivery Order (D/O)"
    ]
  },
}
