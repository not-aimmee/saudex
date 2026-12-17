import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "free-on-board-fob": {
    "eyebrow": "Freight glossary",
    "title": "FOB (Free on Board): Meaning, Responsibilities, Costs and Risk | Saudex Global",
    "metaDescription": "FOB is an Incoterms rule where the seller loads goods on board the vessel at the named port, and the buyer pays main freight and takes risk from that point. Learn who pays what.",
    "summary": "Free on Board (FOB) is an Incoterms rule under which the seller delivers goods on board the vessel nominated by the buyer at the named port of shipment, and the buyer bears cost and risk from that point.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Free on Board (FOB)?",
        "paragraphs": [
          "FOB is one of the most common terms in international trade, but it applies only to sea and inland waterway transport. The named place is a port, for example \"FOB Shanghai\" or \"FOB Singapore\". The seller clears the goods for export and loads them on the buyer's vessel. After that, the buyer takes over."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Free on Board (FOB) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: packs the goods, delivers them to the port, clears export, loads them on board, and provides evidence of delivery.",
              "Buyer: nominates the carrier or forwarder, pays main freight, insures the cargo, handles import clearance and pays duties and taxes."
            ]
          },
          {
            "title": "Where cost and risk pass",
            "paragraphs": [
              "Risk passes when the goods are on board the vessel. Costs of loading are the seller's; ocean freight and everything after are the buyer's. Many FOB quotes also include \"origin charges\" paid by the seller. Confirm exactly what is included, because terminal handling charges at origin are often a point of confusion."
            ]
          },
          {
            "title": "Documents involved",
            "bullets": [
              "Commercial invoice and packing list",
              "Export declaration",
              "Bill of lading, usually issued to the buyer's forwarder or consignee",
              "Certificates required by the buyer, such as origin or inspection"
            ]
          },
          {
            "title": "FOB and containers",
            "paragraphs": [
              "For containerised cargo, the seller usually hands over the container at the terminal, before loading. In this case FCA (Free Carrier) is more accurate than FOB, because risk should pass when the carrier receives the container, not when it is hoisted on the ship. FOB remains common in practice, so ensure both sides understand where risk passes."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Free on Board (FOB) matters",
        "paragraphs": [
          "FOB gives the buyer control of freight, which can lower cost and allow the buyer to use its own forwarder. It also places responsibility on the buyer for insurance and import compliance, so a buyer without experience should plan carefully. For sellers, FOB reduces freight exposure but keeps export clearance and loading costs. When quoting FOB prices, sellers should clearly state the port and which charges are included."
        ]
      },
      {
        "id": "example",
        "title": "Free on Board (FOB) example",
        "paragraphs": [
          "A buyer in Jeddah orders goods from a Singapore factory on FOB Singapore terms. The factory delivers goods to the port, clears export and loads them on board. The buyer's forwarder books the shipping line, the buyer insures the cargo and clears customs in Saudi Arabia. If the cargo is damaged at sea, the buyer bears the loss, so insurance is important."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Sea and inland waterway only.",
          "Seller loads on board; buyer pays main freight.",
          "Risk passes when goods are on board.",
          "Always name the port.",
          "FCA is better for containers delivered to a terminal.",
          "Buyers should insure from the point of loading."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FOB mean in shipping?",
        "answer": "The seller is responsible until the goods are on board; after that, the buyer."
      },
      {
        "question": "Who pays origin charges under FOB?",
        "answer": "Typically the seller pays loading costs and export clearance; confirm terminal charges in the quote."
      },
      {
        "question": "Who arranges insurance under FOB?",
        "answer": "The buyer."
      },
      {
        "question": "FOB vs CIF?",
        "answer": "In CIF the seller pays freight and insurance to the destination port; in FOB the buyer does."
      },
      {
        "question": "Can FOB be used for air freight?",
        "answer": "No. For air, use FCA or another mode-neutral term."
      }
    ],
    "related": [
      "Incoterms",
      "Free Carrier (FCA)",
      "Cost, Insurance and Freight (CIF)",
      "Ex Works (EXW)",
      "Risk Transfer"
    ]
  },
  "freight-forwarder": {
    "eyebrow": "Freight glossary",
    "title": "Freight Forwarder: What They Do, Costs, Liability and How to Choose | Saudex Global",
    "metaDescription": "A freight forwarder arranges international shipping, documents and customs on behalf of shippers. Learn the services, how forwarders charge, liability limits and how to choose one.",
    "summary": "A freight forwarder is a company that arranges the transport, documentation, customs clearance and often the storage of cargo on behalf of shippers.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Freight Forwarder?",
        "paragraphs": [
          "Forwarders act as the shipper's logistics partner. They usually do not own ships or aircraft. Instead, they buy space from carriers and combine services such as booking, documentation, insurance, customs brokerage, warehousing and delivery. Many also act as NVOCCs and issue their own house bills of lading."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Freight Forwarder works",
        "subsections": [
          {
            "title": "Typical services",
            "bullets": [
              "Quoting and booking ocean, air, road or multimodal transport",
              "Consolidating small shipments (LCL or air consolidation)",
              "Preparing documents: bill of lading or air waybill, packing list, certificates and export declarations",
              "Customs clearance and permit filing, directly or through a broker",
              "Cargo insurance arrangements",
              "Warehousing, pick and pack, and distribution",
              "Tracking and exception handling"
            ]
          },
          {
            "title": "A typical shipment",
            "steps": [
              "The shipper requests a quote with cargo details, origin, destination and Incoterms.",
              "The forwarder confirms rates and books space.",
              "Cargo is collected or delivered, and the forwarder prepares documents.",
              "The forwarder files export or import declarations where required.",
              "The carrier moves the cargo, and the forwarder tracks it.",
              "At destination, the forwarder or its agent arranges clearance and delivery.",
              "The forwarder issues the final invoice for freight and charges."
            ]
          },
          {
            "title": "How forwarders charge",
            "paragraphs": [
              "Charges typically include the base freight, surcharges, origin and destination charges, documentation fees, customs brokerage, inland transport and a service margin. Ask for an itemised quote so you can compare like with like."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Freight Forwarder matters",
        "paragraphs": [
          "A good forwarder saves time, reduces errors and can access better rates through volume. It also gives you a single contact when something goes wrong. A poor forwarder can cause delays, hidden charges or lost cargo."
        ],
        "subsections": [
          {
            "title": "How to choose",
            "bullets": [
              "Check licences, memberships and any security certifications.",
              "Look for experience on your specific lanes and commodities.",
              "Ask about liability, insurance and claims handling.",
              "Compare itemised quotes, not just the headline rate.",
              "Check their destination network or agents.",
              "Ask how they communicate delays and exceptions.",
              "Test responsiveness before committing."
            ]
          },
          {
            "title": "Liability",
            "paragraphs": [
              "Forwarder liability is usually limited by contract terms or standard trading conditions. It can be far below the value of your goods, so cargo insurance is important. Read the terms before booking."
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Freight Forwarder example",
        "paragraphs": [
          "A Singapore company ships goods to a Gulf buyer. Its forwarder books an LCL container, prepares the house bill of lading, files the export permit, arranges insurance and coordinates with its partner in the destination country for clearance and delivery. The company pays one invoice and receives tracking updates throughout."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Arranges transport and documents; usually does not own the vessels.",
          "Often acts as NVOCC and issues house bills of lading.",
          "Ask for itemised quotes and check what is included.",
          "Liability is limited, so insure your cargo.",
          "A forwarder is different from a carrier, broker or 3PL.",
          "Choose based on experience on your lane and service quality, not only price."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between a freight forwarder and a carrier?",
        "answer": "A carrier moves the goods; a forwarder arranges the move."
      },
      {
        "question": "Do I need a forwarder to ship goods?",
        "answer": "Not always, but it helps with documents, customs and consolidation."
      },
      {
        "question": "What is the difference between a forwarder and a customs broker?",
        "answer": "A broker focuses on customs clearance; many forwarders offer both."
      },
      {
        "question": "How do I compare forwarder quotes?",
        "answer": "Ask for the same Incoterms and itemised charges, then compare the total landed cost."
      },
      {
        "question": "What is an NVOCC?",
        "answer": "A carrier without vessels that issues its own bills of lading."
      }
    ],
    "related": [
      "Non-Vessel Operating Common Carrier (NVOCC)",
      "House Bill of Lading (HBL)",
      "Consolidation",
      "Customs Broker",
      "Third-Party Logistics (3PL)",
      "Cargo Insurance"
    ]
  },
  "fak-freight-all-kinds": {
    "eyebrow": "Freight glossary",
    "title": "FAK (Freight All Kinds): Meaning, How FAK Rates Work, FAK vs Commodity Rates and What Is Excluded | Saudex Global",
    "metaDescription": "FAK is a flat container rate that applies regardless of the type of cargo inside. Learn how FAK rates work, what cargo is excluded, how FAK differs from commodity-specific and contract rates, what it includes and how to compare FAK quotes.",
    "summary": "FAK (Freight All Kinds) is a flat container rate that applies regardless of the type of general cargo inside the container.",
    "sections": [
      {
        "id": "definition",
        "title": "What is FAK (Freight All Kinds)?",
        "paragraphs": [
          "Instead of pricing each commodity separately, carriers quote a single rate per container for most general cargo between two ports. This simplifies quoting and booking, especially for mixed or varied loads. FAK rates are common in spot quotes and in contracts for general cargo."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How FAK (Freight All Kinds) works",
        "subsections": [
          {
            "title": "What FAK covers",
            "bullets": [
              "One rate per container size: for example, a rate per 20-foot and per 40-foot container on a given route.",
              "General cargo: most non-hazardous, non-specialised goods.",
              "Validity period: the rate applies for a defined time, often a week, a fortnight or a month.",
              "Base rate or all-in: some FAK quotes show only base freight, while others include surcharges."
            ]
          },
          {
            "title": "What is usually excluded",
            "bullets": [
              "Dangerous goods",
              "Refrigerated and temperature-controlled cargo",
              "Out-of-gauge and special equipment cargo",
              "High-value or commodity-specific cargo covered by other tariffs",
              "Certain commodities that the carrier lists as exceptions Excluded cargo is priced separately, often at higher rates."
            ]
          },
          {
            "title": "FAK vs commodity-specific rates",
            "bullets": [
              "FAK: one rate for many types of general cargo.",
              "Commodity rate (or named account rate): a rate specific to a commodity or customer, often negotiated in contracts."
            ],
            "paragraphs": [
              "A commodity rate can be lower than FAK for large, regular shippers of a specific product."
            ]
          },
          {
            "title": "Step by step: using FAK rates",
            "steps": [
              "Ask for the FAK rate for your route and container size.",
              "Check the validity dates and what surcharges are included.",
              "Confirm that your cargo is not on the excluded list.",
              "Compare local charges at origin and destination.",
              "Book before the rate expires and meet cut-offs.",
              "Check the final invoice against the quote."
            ]
          },
          {
            "title": "Tips for comparing FAK quotes",
            "bullets": [
              "Compare total door-to-door or port-to-port cost, not only base freight.",
              "Check free time, equipment availability and transit time.",
              "Ask whether the rate is subject to space and equipment availability.",
              "Check whether the rate depends on minimum volumes.",
              "Ask how long the rate is held."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "FAK rates are widely used on trade lanes from Singapore, Malaysia, China and India to the Gulf, Africa, Europe and the Americas. Rates change frequently with market conditions, so always request current quotes."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why FAK matters",
        "paragraphs": [
          "FAK is the most common way to buy spot container space. Understanding what it includes and excludes prevents surprises when your cargo turns out not to qualify."
        ]
      },
      {
        "id": "example",
        "title": "FAK example",
        "paragraphs": [
          "A carrier quotes USD 1,500 per 40-foot container from Singapore to Jebel Ali on FAK terms for general cargo, valid for two weeks. The shipper books general cargo cartons and pays the FAK rate plus local charges."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "One flat rate per container for general cargo.",
          "Excludes dangerous, reefer and special cargo.",
          "Valid for a limited period.",
          "Check whether surcharges are included.",
          "Commodity rates may be lower for regular shippers.",
          "Compare total cost, not only base rate."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FAK mean?",
        "answer": "Freight all kinds."
      },
      {
        "question": "Is FAK the same for all cargo?",
        "answer": "For general cargo, yes; some cargo is excluded."
      },
      {
        "question": "Does FAK include surcharges?",
        "answer": "Not always; check the quote."
      },
      {
        "question": "Is FAK cheaper than contract rates?",
        "answer": "Not necessarily; contracts can offer lower or more stable rates."
      },
      {
        "question": "Can I get a FAK rate for LCL?",
        "answer": "LCL is usually priced per cubic metre or tonne instead."
      }
    ],
    "related": [
      "Freight Rate",
      "Spot Rate and Contract Rate",
      "Surcharge",
      "Full Container Load (FCL)",
      "FEU (Forty-foot Equivalent Unit)",
      "Freight Quote"
    ],
    "cta": "Need a clear FAK or all-in container rate from Asia to the Gulf, India or beyond? Send Saudex Global your shipment details."
  },
  "feu-forty-foot-equivalent-unit": {
    "eyebrow": "Freight glossary",
    "title": "FEU (Forty-foot Equivalent Unit): Meaning, FEU vs TEU, 40ft vs 40HC and How Rates Are Quoted per FEU | Saudex Global",
    "metaDescription": "FEU is a unit of cargo capacity equal to one 40-foot container. Learn FEU vs TEU, how a 40-foot high cube and 45-foot container count, how rates are quoted per FEU, port statistics and how to compare per-FEU and per-TEU quotes.",
    "summary": "FEU (Forty-foot Equivalent Unit) is a unit of cargo capacity equal to one 40-foot container.",
    "sections": [
      {
        "id": "definition",
        "title": "What is an FEU?",
        "paragraphs": [
          "FEU is used in freight quotes, shipping schedules and port statistics. One FEU equals two TEU. The term helps compare capacity and volumes across different container sizes, and it is the most common unit for rates on many trade lanes because 40-foot containers carry much of world trade."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How an FEU works",
        "subsections": [
          {
            "title": "FEU and container types",
            "bullets": [
              "40-foot standard container: 1 FEU.",
              "40-foot high cube: 1 FEU, though taller and with more volume.",
              "45-foot container: about 1.125 FEU, or 2.25 TEU.",
              "20-foot container: 0.5 FEU."
            ]
          },
          {
            "title": "How rates are quoted",
            "paragraphs": [
              "Carriers and forwarders quote rates per container size. Some quotes use \"per 20'\" and \"per 40'\". Others use \"per TEU\" or \"per FEU\". When comparing offers:"
            ],
            "bullets": [
              "Check whether the rate is per container or per TEU.",
              "A per-TEU rate multiplied by two does not always equal the per-FEU rate, because carriers price sizes separately.",
              "Confirm whether the rate applies to a standard 40-foot or a 40-foot high cube."
            ]
          },
          {
            "title": "Step by step: comparing quotes",
            "steps": [
              "Identify the container size in each quote.",
              "Convert to the same unit, such as total cost per 40-foot container.",
              "Add surcharges and local charges.",
              "Compare transit time and free time.",
              "Check availability of the container type."
            ]
          },
          {
            "title": "FEU in port and trade statistics",
            "paragraphs": [
              "Ports and carriers report volumes in TEU, but FEU is also used to describe the number of 40-foot containers. For example, a port handling 1 million FEU handled 2 million TEU worth of 40-foot containers."
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Worked example",
        "paragraphs": [
          "A quote is USD 2,000 per FEU on a route. A shipper has cargo that needs one 40-foot container, so the base freight is USD 2,000. If the same route has a 20-foot rate of USD 1,200, two 20-foot containers would cost USD 2,400 and carry less volume than one FEU in total capacity, so the FEU is usually the better choice for larger volumes."
        ],
        "subsections": [
          {
            "title": "Common mistakes",
            "bullets": [
              "Comparing per-TEU quotes with per-FEU quotes without converting",
              "Assuming a high cube costs the same as a standard 40-foot",
              "Forgetting that weight limits can restrict how much cargo a 40-foot carries",
              "Ignoring local charges priced per container"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Rates from Singapore, Malaysia, China and India to the Gulf and other regions are often quoted per 20' and per 40'. Check which equipment is quoted, as availability of 40-foot high cubes can differ by port."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why FEU matters",
        "paragraphs": [
          "It is the basic unit for pricing and capacity, and understanding it helps you read quotes and compare options correctly."
        ]
      },
      {
        "id": "example",
        "title": "FEU example",
        "paragraphs": [
          "A forwarder quotes USD 1,800 per FEU for a 40-foot container, and the shipper loads goods into one 40-foot high cube."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "One FEU equals one 40-foot container.",
          "1 FEU = 2 TEU.",
          "A 40-foot high cube counts as 1 FEU.",
          "Convert quotes to the same unit before comparing.",
          "Check container type and local charges.",
          "Weight limits still apply."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an FEU?",
        "answer": "A forty-foot equivalent unit, one 40-foot container."
      },
      {
        "question": "How many TEU is an FEU?",
        "answer": "Two TEU."
      },
      {
        "question": "Is a 40ft high cube one FEU?",
        "answer": "Yes."
      },
      {
        "question": "Why are rates quoted per FEU?",
        "answer": "Because 40-foot containers are widely used."
      },
      {
        "question": "How do I convert per-TEU to per-FEU?",
        "answer": "Compare the quoted prices for each container size directly."
      }
    ],
    "related": [
      "TEU (Twenty-foot Equivalent Unit)",
      "High Cube Container",
      "Dry Container",
      "Full Container Load (FCL)",
      "FAK (Freight All Kinds)",
      "Freight Rate"
    ],
    "cta": "Want clear 20ft, 40ft and 40HC rates for your lane? Contact Saudex Global."
  },
  "freight-prepaid-and-freight-collect": {
    "eyebrow": "Freight glossary",
    "title": "Freight Prepaid vs Freight Collect: Meaning, Incoterms Link, Who Pays Destination Charges and Risks | Saudex Global",
    "metaDescription": "Freight prepaid means the shipper pays freight at origin; freight collect means the consignee pays at destination. Learn the difference, how it appears on the bill of lading, how it relates to Incoterms such as CIF and FOB, the risks of collect shipments and best practice.",
    "summary": "Freight prepaid means the shipper pays the freight charges at origin; freight collect means the consignee pays them at destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Freight Prepaid and Freight Collect?",
        "paragraphs": [
          "These terms show who pays the transport charges and when. They appear on the bill of lading or air waybill and on the booking. They are separate from Incoterms, but they normally follow them: for example, CIF and CFR sales are usually freight prepaid, while FOB and EXW sales are usually freight collect."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Freight Prepaid and Freight Collect work",
        "subsections": [
          {
            "title": "Freight prepaid",
            "bullets": [
              "Who pays: the shipper or seller, before the carrier releases the bill of lading.",
              "When: at origin, often before or at the time the B/L is issued.",
              "Effect: the carrier does not need to collect ocean freight at destination.",
              "Local charges: destination charges, such as terminal handling and delivery order fees, are usually still paid by the consignee unless the terms say otherwise."
            ]
          },
          {
            "title": "Freight collect",
            "bullets": [
              "Who pays: the consignee or buyer, at destination.",
              "When: before the carrier releases the cargo or delivery order.",
              "Effect: the carrier or its agent collects freight and destination charges from the consignee.",
              "Risk for the carrier: if the consignee refuses to pay, the carrier may hold the cargo or claim against the shipper."
            ]
          },
          {
            "title": "Third-party billing",
            "paragraphs": [
              "Some shipments use a third party, such as the buyer's forwarder or a head office, to pay freight. The B/L and invoice should state the third party clearly, and the carrier will usually require credit approval."
            ]
          },
          {
            "title": "How it appears on the bill of lading",
            "paragraphs": [
              "The B/L shows \"Freight Prepaid\" or \"Freight Collect\", sometimes with details of which charges are prepaid. L/Cs often specify the required freight status, so make sure the B/L matches."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Agree freight terms in the sales contract, matching the Incoterms.",
              "State prepaid or collect in the booking and shipping instructions.",
              "For prepaid, pay the carrier or forwarder as required before release of the B/L.",
              "For collect, make sure the consignee agrees and the carrier can collect at destination.",
              "Check the draft B/L for correct wording.",
              "Keep proof of payment."
            ]
          },
          {
            "title": "Risks and tips",
            "bullets": [
              "For sellers: prepaid means you carry the cost upfront, so build it into your price.",
              "For buyers: collect means you may face freight and charges you did not expect, so ask for a quote in advance.",
              "For carriers and forwarders: collect shipments carry credit risk, so they may ask for deposits or guarantees.",
              "For all: unclear terms can delay cargo release and lead to demurrage."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "In some destinations, including some Gulf and African markets, local regulations or banks affect how freight can be paid. Check the rules before agreeing freight collect, and confirm the consignee has access to foreign currency if needed."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Freight Prepaid and Freight Collect matter",
        "paragraphs": [
          "They decide who pays and when, and they affect cargo release. A mismatch with the L/C or contract can cause delays or disputes."
        ]
      },
      {
        "id": "example",
        "title": "Freight Prepaid and Freight Collect example",
        "paragraphs": [
          "A seller on CIF terms ships freight prepaid, so the buyer does not pay ocean freight. A seller on FOB terms ships freight collect, so the buyer pays freight to the carrier's agent at destination."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Prepaid: shipper pays at origin; collect: consignee pays at destination.",
          "Normally follows Incoterms.",
          "Shown on the B/L.",
          "Destination charges are often separate.",
          "Collect shipments carry credit risk.",
          "Match the L/C and contract."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does freight collect mean?",
        "answer": "The consignee pays freight at destination."
      },
      {
        "question": "What does freight prepaid mean?",
        "answer": "The shipper pays freight at origin."
      },
      {
        "question": "Which Incoterms are usually prepaid?",
        "answer": "CFR, CIF, CPT, CIP, DAP, DPU and DDP."
      },
      {
        "question": "Does prepaid include destination charges?",
        "answer": "Usually not; check the quote."
      },
      {
        "question": "Can freight be paid by a third party?",
        "answer": "Yes, with the carrier's approval."
      }
    ],
    "related": [
      "Incoterms",
      "Bill of Lading (B/L)",
      "Cost, Insurance and Freight (CIF)",
      "Free on Board (FOB)",
      "Freight Quote"
    ],
    "cta": "Want help choosing the right freight terms and avoiding surprise charges at destination? Contact Saudex Global."
  },
  "freight-quote": {
    "eyebrow": "Freight glossary",
    "title": "Freight Quote: How to Request One, What It Includes, How to Read and Compare Quotes and Hidden Charges to Check | Saudex Global",
    "metaDescription": "A freight quote is an offer listing the cost and terms of moving cargo. Learn how to request an accurate quote, what information forwarders need, how to read each line, all-in vs itemised quotes, validity, exclusions and how to compare quotes fairly.",
    "summary": "A freight quote is an offer from a carrier or forwarder listing the costs and terms of moving cargo from one place to another.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Freight Quote?",
        "paragraphs": [
          "A freight quote tells you how much it will cost to ship your goods and under what conditions. It usually includes base freight, surcharges, origin and destination charges, transit time and validity. Quotes can be all-in or itemised. A good quote makes it easy to see what you are paying for and what is not included."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Freight Quote works",
        "subsections": [
          {
            "title": "What to provide when requesting a quote",
            "bullets": [
              "Origin and destination: cities and ports or airports, and whether you need pickup or delivery",
              "Incoterms: for example FOB, CIF or DAP",
              "Cargo details: description, HS code if known, quantity, packaging, weight and dimensions",
              "Container needs: FCL, LCL, size and type, or air freight",
              "Cargo readiness date and required delivery date",
              "Special requirements: dangerous goods, temperature control, oversize cargo, insurance or customs clearance",
              "Documents required: such as certificates, attestation or telex release The more accurate your information, the more accurate the quote."
            ]
          },
          {
            "title": "What a freight quote typically includes",
            "bullets": [
              "Base freight: ocean or air rate.",
              "Surcharges: such as bunker, peak season, congestion, security or war risk surcharges.",
              "Origin charges: terminal handling, documentation, export clearance, trucking.",
              "Destination charges: terminal handling, delivery order, import clearance, trucking.",
              "Transit time and routing",
              "Free time: for demurrage and detention.",
              "Validity and conditions"
            ]
          },
          {
            "title": "All-in vs itemised quotes",
            "bullets": [
              "All-in: one price that includes most charges, easy to compare but may hide details.",
              "Itemised: separate lines for each charge, more transparent but needs careful comparison."
            ],
            "paragraphs": [
              "Ask which charges are excluded, such as customs duty, insurance, storage and inspection."
            ]
          },
          {
            "title": "Step by step: comparing quotes",
            "steps": [
              "Make sure each quote is for the same cargo, route, Incoterms and service level.",
              "List all charges in the same format.",
              "Add origin, freight, surcharges and destination charges to find the total.",
              "Compare transit time, routing, free time and reliability.",
              "Check validity and conditions, such as \"subject to space and equipment\".",
              "Ask about the forwarder's liability and claims process.",
              "Choose based on total cost, service and trust, not only the lowest number."
            ]
          },
          {
            "title": "Hidden charges to check",
            "bullets": [
              "Destination charges not shown in the quote",
              "Surcharges that can change before sailing",
              "Amendment and telex release fees",
              "Detention and demurrage terms",
              "Customs examination and storage fees",
              "Delivery to the final address"
            ]
          },
          {
            "title": "Quote validity and \"subject to\"",
            "paragraphs": [
              "Rates are valid for a limited time. Some quotes are subject to space, equipment, cut-offs or acceptance of the cargo. A quote does not guarantee booking until it is confirmed."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Freight quotes for routes between Singapore, Malaysia, the Gulf, India and Africa often include transhipment, so ask about the routing and any connection risk. Check whether local destination charges are included, as practices differ by port."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Freight Quote matters",
        "paragraphs": [
          "It is the basis for your budget and your landed cost calculation. A clear, complete quote avoids disputes and unpleasant surprises."
        ]
      },
      {
        "id": "example",
        "title": "Freight Quote example",
        "paragraphs": [
          "A forwarder quotes ocean freight, origin handling, documentation, destination terminal handling and delivery to the consignee's warehouse, valid for 14 days, with transit time and free days stated."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "An offer showing cost and terms.",
          "Give accurate cargo and route information.",
          "Ask whether the quote is all-in or itemised.",
          "Check validity, exclusions and free time.",
          "Compare total landed cost.",
          "Confirm that the booking is guaranteed before relying on the rate."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a freight quote?",
        "answer": "An offer of price and terms for moving cargo."
      },
      {
        "question": "What do I need to get a quote?",
        "answer": "Route, cargo details, Incoterms and timing."
      },
      {
        "question": "How long is a quote valid?",
        "answer": "It varies; check the validity date."
      },
      {
        "question": "What is not included in a quote?",
        "answer": "Often duty, taxes, insurance and storage."
      },
      {
        "question": "Is the lowest quote the best?",
        "answer": "Not always; compare total cost and service."
      }
    ],
    "related": [
      "Freight Rate",
      "Surcharge",
      "Terminal Handling Charge (THC)",
      "Documentation Fee",
      "Landed Cost",
      "Incoterms"
    ],
    "cta": "Ready for an itemised freight quote from Singapore, Malaysia or India to the Gulf and beyond? Contact Saudex Global with your cargo details."
  },
  "first-mile-and-last-mile-delivery": {
    "eyebrow": "Freight glossary",
    "title": "First-Mile and Last-Mile Delivery: Meaning, Challenges, Costs and Best Practices | Saudex Global",
    "metaDescription": "First mile is the initial leg from shipper to the first logistics hub; last mile is the final leg to the customer. Learn why last mile is expensive, the common problems, how to improve delivery success and what changes for cross-border e-commerce.",
    "summary": "First-mile delivery is the initial movement of goods from the shipper to the first logistics hub, and last-mile delivery is the final leg from the last hub to the end customer.",
    "sections": [
      {
        "id": "definition",
        "title": "What are First-Mile and Last-Mile Delivery?",
        "paragraphs": [
          "They are the start and end of the supply chain journey. They often use trucks, vans, motorbikes or other local delivery methods. They involve many small stops and handovers, which makes them the most complex and costly parts of the journey per unit moved."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How First-Mile and Last-Mile Delivery work",
        "subsections": [
          {
            "title": "First mile",
            "bullets": [
              "Collecting goods from the factory, supplier or seller's warehouse",
              "Delivering them to the consolidation centre, port or airport",
              "Typical issues: cut-off times, pickup readiness and packaging"
            ]
          },
          {
            "title": "Last mile",
            "bullets": [
              "Delivering goods from a local hub to the customer's home, shop or warehouse",
              "Typical issues: failed deliveries, address problems, traffic and delivery windows",
              "Includes options such as home delivery, pickup points and parcel lockers"
            ]
          },
          {
            "title": "Why last mile is expensive",
            "bullets": [
              "Many stops and low drop sizes",
              "Traffic and delivery time windows",
              "Failed first attempts and re-deliveries",
              "Labour and vehicle costs",
              "Customer expectations for speed and tracking"
            ]
          },
          {
            "title": "Cross-border considerations",
            "paragraphs": [
              "For cross-border e-commerce, the last mile often includes customs clearance, duties and taxes, and local carrier handover. Changes in low-value import rules in many markets mean sellers must plan for duty collection and customer communication."
            ]
          },
          {
            "title": "How to improve performance",
            "steps": [
              "Use accurate address data and phone numbers.",
              "Offer delivery windows, tracking and notifications.",
              "Use local carriers with strong coverage.",
              "Combine deliveries and plan efficient routes.",
              "Offer alternatives such as pickup points.",
              "Keep returns simple and clear.",
              "Measure first-attempt delivery rates and cost per parcel."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Last-mile conditions differ between dense cities such as Singapore and Kuala Lumpur, large Gulf cities and Indian metros, as well as rural areas. Local carriers, address formats and delivery expectations vary, so adapt your service to each market."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why First-Mile and Last-Mile Delivery matter",
        "paragraphs": [
          "Customer satisfaction depends heavily on the last mile, and the first mile sets the pace for the rest of the journey. Together, they can account for a large share of logistics cost."
        ]
      },
      {
        "id": "example",
        "title": "First-Mile and Last-Mile Delivery example",
        "paragraphs": [
          "A truck collects goods from a factory (first mile) and delivers them to an airport. After the flight, a local courier delivers the parcels to customers (last mile)."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "First mile: origin to the first hub; last mile: final hub to the customer.",
          "Often the costliest and most complex legs.",
          "Address accuracy and communication are critical.",
          "Cross-border last mile includes customs and duty.",
          "Use local partners and tracking.",
          "Measure delivery success and cost."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is last-mile delivery?",
        "answer": "The final leg of delivery to the customer."
      },
      {
        "question": "What is first-mile delivery?",
        "answer": "The first leg from the seller to the first hub."
      },
      {
        "question": "Why is last mile expensive?",
        "answer": "Many stops and small drops."
      },
      {
        "question": "How can I improve last-mile success?",
        "answer": "Accurate data, notifications and local carriers."
      },
      {
        "question": "Does last mile include customs?",
        "answer": "For cross-border shipments, it often does."
      }
    ],
    "related": [
      "Pickup and Delivery (P&D)",
      "Door-to-Door",
      "Fulfilment",
      "Drop Shipping",
      "Proof of Delivery (POD)",
      "De Minimis"
    ],
    "cta": "Selling across Asia and the Gulf and need dependable delivery partners? Contact Saudex Global."
  },
  "full-truckload-ftl-and-less-than-truckload-ltl": {
    "eyebrow": "Freight glossary",
    "title": "FTL vs LTL: Full Truckload and Less than Truckload Explained, Pricing and When to Use Each | Saudex Global",
    "metaDescription": "FTL uses a whole truck for one shipper; LTL shares truck space among several shippers. Learn how each is priced, transit times, handling and damage risk, when to choose FTL or LTL and how cross-border trucking works.",
    "summary": "Full truckload (FTL) uses an entire truck for one shipper's cargo, while less than truckload (LTL) shares truck space between several shippers.",
    "sections": [
      {
        "id": "definition",
        "title": "What are FTL and LTL?",
        "paragraphs": [
          "FTL is for large shipments that fill most of a truck, or for goods that need a dedicated vehicle. LTL is for smaller shipments that do not need a whole truck, so the carrier combines freight from several shippers in one trailer or truck. Both are common in domestic and cross-border road freight."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How FTL and LTL work",
        "subsections": [
          {
            "title": "FTL",
            "bullets": [
              "Dedicated truck: the whole vehicle is booked for your cargo.",
              "Direct route: the truck goes from origin to destination without stopping for other freight.",
              "Pricing: usually per truck or per kilometre, plus tolls, fuel and waiting time.",
              "Handling: loaded once and unloaded once, so less handling."
            ]
          },
          {
            "title": "LTL",
            "bullets": [
              "Shared truck: cargo travels with other shippers' freight.",
              "Hub-and-spoke routing: freight is collected, sorted at terminals and moved to destination, which can add time.",
              "Pricing: based on weight, volume, pallet count or loading metres, plus fuel and accessorial charges. In North America, freight class and density can also affect rates. In Europe, loading metres are commonly used.",
              "Handling: more handling and transfer points."
            ]
          },
          {
            "title": "FTL vs LTL: how to choose",
            "bullets": [
              "Volume: if cargo fills a large part of the truck, FTL is often more economical.",
              "Speed: FTL is usually faster because it is direct.",
              "Risk: FTL has less handling, so lower damage risk.",
              "Cost for small loads: LTL is cheaper when cargo is small.",
              "Special requirements: temperature control, security or hazardous goods may need dedicated trucks."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Give the carrier or forwarder cargo details: pallets, weight, dimensions and special requirements.",
              "Compare FTL and LTL quotes, considering transit time and handling.",
              "Book and prepare packaging, labels and documents.",
              "The truck collects the cargo, or the cargo is delivered to the LTL terminal.",
              "The cargo moves to destination and is delivered.",
              "The consignee checks the delivery and signs the proof of delivery."
            ]
          },
          {
            "title": "Cross-border considerations",
            "paragraphs": [
              "For cross-border shipments, customs documents, vehicle permits and driver requirements apply. For example, trucks crossing between Singapore and Malaysia need customs declarations and meet checkpoint procedures. Cross-border trucking in the Gulf involves permits, border crossings and local rules. In Southeast Asia, regional customs transit systems aim to simplify movements."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Underestimating dimensions or weight in an LTL quote",
              "Poor packing that fails in multi-handling LTL",
              "Not allowing for longer LTL transit",
              "Missing documents for cross-border moves",
              "Not checking access at pickup or delivery sites"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Road freight is a major mode across Southeast Asia, the Gulf, India and Europe. Typical lanes include Singapore–Malaysia, Malaysia–Thailand, Saudi Arabia–UAE and across India's industrial corridors."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why FTL and LTL matter",
        "paragraphs": [
          "Choosing the right mode saves cost and time. Matching load size to the service avoids paying for unused space or suffering unnecessary handling."
        ]
      },
      {
        "id": "example",
        "title": "FTL and LTL example",
        "paragraphs": [
          "A shipper moves 20 pallets by FTL from a factory to a port and sends 3 pallets by LTL to a customer in another city."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "FTL: dedicated truck; LTL: shared truck.",
          "FTL is faster and has less handling.",
          "LTL is cheaper for small loads but takes longer.",
          "Pricing methods differ by region.",
          "Cross-border moves need permits and customs documents.",
          "Pack carefully for LTL."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FTL mean?",
        "answer": "Full truckload."
      },
      {
        "question": "What does LTL mean?",
        "answer": "Less than truckload."
      },
      {
        "question": "When is FTL cheaper than LTL?",
        "answer": "When the cargo fills a large part of the truck."
      },
      {
        "question": "Is LTL slower?",
        "answer": "Often, because of terminal handling and multiple stops."
      },
      {
        "question": "Can I do LTL across borders?",
        "answer": "Yes, with the right documents and carrier."
      }
    ],
    "related": [
      "Land Freight",
      "Haulage",
      "Pallet",
      "Consolidation",
      "Pickup and Delivery (P&D)",
      "Drayage"
    ],
    "cta": "Need FTL or LTL trucking between Singapore, Malaysia, the Gulf or India? Contact Saudex Global."
  },
  "free-carrier-fca": {
    "eyebrow": "Freight glossary",
    "title": "FCA Incoterm (Free Carrier): Meaning, Responsibilities, Risk Transfer and FCA vs FOB vs EXW | Saudex Global",
    "metaDescription": "FCA is an Incoterms 2020 rule where the seller delivers goods, cleared for export, to the buyer's carrier at a named place. Learn who pays what, where risk passes, the on-board bill of lading option and why FCA suits containers.",
    "summary": "Free Carrier (FCA) is an Incoterms rule under which the seller delivers goods, cleared for export, to the buyer's carrier or another party at a named place, and risk passes to the buyer at that point.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Free Carrier (FCA)?",
        "paragraphs": [
          "FCA is one of the most flexible Incoterms. It can be used for any mode of transport, including containers and multimodal shipments. The named place is crucial. It may be the seller's premises, a terminal or any other agreed place. The seller handles export clearance, which makes FCA easier for buyers than EXW."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Free Carrier (FCA) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: delivers the goods to the carrier or other party nominated by the buyer, clears the goods for export and provides evidence of delivery.",
              "Buyer: nominates the carrier, pays main transport and insurance, clears import and pays duties and taxes."
            ]
          },
          {
            "title": "Where risk passes"
          },
          {
            "title": "Risk passes to the buyer when the goods are delivered at the named place:",
            "bullets": [
              "At the seller's premises: when the goods are loaded on the buyer's collecting vehicle. The seller is responsible for loading.",
              "At another place: when the goods are placed at the buyer's carrier's disposal on the seller's vehicle, ready for unloading. The seller does not unload."
            ]
          },
          {
            "title": "Bill of lading option in Incoterms 2020",
            "paragraphs": [
              "If the buyer asks, the buyer can instruct its carrier to issue an on-board bill of lading to the seller after loading. The seller can then pass it to the buyer, which is useful when a letter of credit requires an on-board bill of lading under FCA."
            ]
          },
          {
            "title": "Documents",
            "bullets": [
              "Commercial invoice and packing list",
              "Export declaration and any export licence",
              "Proof of delivery to the carrier",
              "Optional on-board bill of lading"
            ]
          },
          {
            "title": "FCA vs FOB vs EXW",
            "bullets": [
              "EXW: the buyer clears export and loads; minimum seller duty.",
              "FCA: the seller clears export and delivers to the buyer's carrier; any mode.",
              "FOB: the seller loads the goods on board the vessel; sea only."
            ],
            "paragraphs": [
              "For containers delivered to a terminal before loading, FCA is usually more accurate than FOB."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "FCA is widely used in trade from Asia, including Singapore, Malaysia, China and India, to the Gulf and beyond, because it separates export responsibilities clearly. State the exact named place, such as \"FCA Singapore Port Terminal\" or \"FCA Seller's Factory, Johor\"."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Free Carrier (FCA) matters",
        "paragraphs": [
          "It reduces confusion on export clearance and risk. It gives the buyer control of freight and a clear point where the seller's responsibility ends."
        ]
      },
      {
        "id": "example",
        "title": "Free Carrier (FCA) example",
        "paragraphs": [
          "A seller in Malaysia delivers a container at its factory under FCA to the buyer's trucker. The seller clears export, and the buyer arranges freight, insurance and import clearance."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Seller clears export and delivers to the buyer's carrier.",
          "Works for any mode, including containers.",
          "Risk passes at the named place.",
          "Seller loads at its premises; does not unload elsewhere.",
          "Buyer pays main freight and insurance.",
          "Often better than FOB or EXW for containers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FCA mean?",
        "answer": "Free Carrier: the seller delivers to the buyer's carrier."
      },
      {
        "question": "What is the difference between FCA and FOB?",
        "answer": "FCA works for any mode and risk passes on handover; FOB is for sea and risk passes on board."
      },
      {
        "question": "Who clears export under FCA?",
        "answer": "The seller."
      },
      {
        "question": "Who pays freight under FCA?",
        "answer": "The buyer."
      },
      {
        "question": "Is FCA good for containers?",
        "answer": "Yes, usually better than FOB."
      }
    ],
    "related": [
      "Incoterms",
      "Free on Board (FOB)",
      "Ex Works (EXW)",
      "Free Alongside Ship (FAS)",
      "Risk Transfer",
      "Landed Cost"
    ],
    "cta": "Quoting FCA or FOB and need freight, documents and clearance handled? Contact Saudex Global."
  },
  "free-alongside-ship-fas": {
    "eyebrow": "Freight glossary",
    "title": "FAS Incoterm (Free Alongside Ship): Meaning, Responsibilities and When to Use It | Saudex Global",
    "metaDescription": "FAS is an Incoterms 2020 rule where the seller delivers goods alongside the vessel at the named port. Learn who pays what, where risk passes, why FAS suits bulk and break bulk and why it is not suitable for containers.",
    "summary": "Free Alongside Ship (FAS) is an Incoterms rule under which the seller delivers goods alongside the vessel nominated by the buyer at the named port of shipment, and the buyer bears cost and risk from that point.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Free Alongside Ship (FAS)?",
        "paragraphs": [
          "FAS is for sea and inland waterway transport only. The seller places the goods on the quay or on a barge alongside the ship, and clears them for export. The buyer arranges loading and carriage, and bears all costs and risks from then on."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Free Alongside Ship (FAS) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: delivers goods alongside the vessel, clears export and provides evidence of delivery.",
              "Buyer: nominates the vessel and berth, pays loading and main carriage, insures, clears import and pays duties and taxes."
            ]
          },
          {
            "title": "Where risk passes",
            "paragraphs": [
              "Risk passes when the goods are placed alongside the vessel, for example on the quay or on a lighter, at the named port."
            ]
          },
          {
            "title": "When FAS is suitable",
            "bullets": [
              "Bulk cargo, such as grain and minerals",
              "Break bulk and heavy cargo, such as steel and machinery",
              "Situations where the buyer wants control of loading and vessel scheduling"
            ]
          },
          {
            "title": "Why FAS is not suitable for containers",
            "paragraphs": [
              "Containers are normally handed over at a terminal before loading, not alongside the vessel. For containers, FCA is more appropriate."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The buyer nominates the vessel and informs the seller of the loading time.",
              "The seller delivers the goods to the quay or lighter alongside the vessel.",
              "The seller clears export and gives the buyer evidence of delivery.",
              "The buyer's stevedores load the goods, and the vessel sails.",
              "The buyer clears import and takes delivery at the destination."
            ]
          },
          {
            "title": "Documents",
            "bullets": [
              "Commercial invoice and packing list",
              "Export declaration",
              "Proof of delivery alongside the vessel",
              "Any quality or quantity certificates required"
            ]
          },
          {
            "title": "FAS vs FOB",
            "bullets": [
              "FAS: the seller delivers alongside the vessel; the buyer loads.",
              "FOB: the seller loads the goods on board."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "FAS is used in commodity and project cargo trade at ports in Asia, the Gulf and elsewhere, where the buyer arranges vessels. Name the port, and where possible the berth or terminal, such as \"FAS Port Klang\"."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Free Alongside Ship (FAS) matters",
        "paragraphs": [
          "It gives the buyer more control over loading and shipping and defines a clear handover point. But the buyer must manage vessel nomination and loading."
        ]
      },
      {
        "id": "example",
        "title": "Free Alongside Ship (FAS) example",
        "paragraphs": [
          "A seller of steel coils delivers them to the quay next to the buyer's vessel at a port. The buyer's stevedores load the coils, and the buyer takes the risk from the moment they are alongside."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Sea and inland waterway only.",
          "Seller delivers alongside the vessel.",
          "Buyer loads and pays main carriage.",
          "Risk passes when goods are alongside.",
          "Suited to bulk and break bulk cargo.",
          "Not suitable for containers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FAS mean?",
        "answer": "Free Alongside Ship."
      },
      {
        "question": "Who loads the goods under FAS?",
        "answer": "The buyer."
      },
      {
        "question": "Who clears export under FAS?",
        "answer": "The seller."
      },
      {
        "question": "Can FAS be used for containers?",
        "answer": "It is not suitable; use FCA instead."
      },
      {
        "question": "What is the difference between FAS and FOB?",
        "answer": "In FOB the seller loads on board."
      }
    ],
    "related": [
      "Incoterms",
      "Free on Board (FOB)",
      "Free Carrier (FCA)",
      "Break Bulk Cargo",
      "Bulk Cargo",
      "Risk Transfer"
    ],
    "cta": "Shipping bulk or break bulk cargo and need port and vessel coordination? Contact Saudex Global."
  },
  "free-time": {
    "eyebrow": "Freight glossary",
    "title": "Free Time in Shipping: Demurrage and Detention Free Days, How They Are Counted and How to Negotiate More | Saudex Global",
    "metaDescription": "Free time is the period a container can stay at the terminal or outside it without demurrage or detention charges. Learn how free days are counted, combined vs separate free time, how to check yours and how to negotiate extra free days.",
    "summary": "Free time is the period during which a container may remain at the terminal, or be used outside it, without incurring demurrage or detention charges.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Free Time?",
        "paragraphs": [
          "Carriers give a number of free days for importers to clear and collect cargo and return empty containers. After that, daily charges apply. Free time varies by carrier, port, container type, trade lane and contract."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Free Time works",
        "subsections": [
          {
            "title": "Types of free time",
            "bullets": [
              "Demurrage free time: days a full import container can stay inside the terminal before charges start.",
              "Detention free time: days a container can be used outside the terminal, such as at your warehouse, before the empty must be returned.",
              "Combined free time: a single free period covering both stages, used by some carriers.",
              "Export free time: days an empty or loaded container can stay at the terminal before the vessel arrives, if the carrier charges for early gate-in."
            ]
          },
          {
            "title": "How days are counted",
            "bullets": [
              "Free time typically starts on the day after discharge for imports, though some carriers count from the discharge day or from gate-out.",
              "Weekends and public holidays may count as free days, or may be excluded under some tariffs. Check the terms.",
              "The last free day (LFD) is the final day before charges start."
            ]
          },
          {
            "title": "Typical free time",
            "paragraphs": [
              "Many carriers offer a few free days for standard containers, with different rules for reefers, dangerous goods and special equipment. Actual numbers depend on the route and tariff, so check your booking and carrier terms."
            ]
          },
          {
            "title": "How to find your free time",
            "steps": [
              "Check the booking confirmation and arrival notice.",
              "Check the carrier's tariff or contract terms for your port and container type.",
              "Ask your forwarder for the last free day.",
              "Confirm whether weekends and holidays are included."
            ]
          },
          {
            "title": "How to negotiate more free time",
            "bullets": [
              "Ask for extended free days when you book, especially for ports with known delays.",
              "Negotiate in contracts for regular shipments.",
              "Ask for combined free time if you need flexibility.",
              "Provide a forecast of volumes to strengthen your position.",
              "Document any terminal or carrier delays to support requests for extension."
            ]
          },
          {
            "title": "How to use free time wisely",
            "bullets": [
              "Prepare customs documents before arrival.",
              "Pay destination charges promptly and obtain the delivery order.",
              "Book trucking and warehouse receiving in advance.",
              "Unload and return containers on time."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Free time rules differ by carrier and port. Busy hubs such as Singapore, Port Klang, Jebel Ali, Jeddah and Nhava Sheva may have different terms and sometimes shorter free periods during congestion. Always check the terms for your specific shipment."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Free Time matters",
        "paragraphs": [
          "Missing free time leads to daily charges that can add up quickly. Planning clearance and delivery within free time saves cost."
        ]
      },
      {
        "id": "example",
        "title": "Free Time example",
        "paragraphs": [
          "A container has five days of demurrage free time at discharge and three days of detention free time after gate-out. The consignee collects it on day four and returns the empty on day six, avoiding all charges."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The period before demurrage or detention charges start.",
          "Varies by carrier, port and container type.",
          "Check whether weekends and holidays count.",
          "Know the last free day.",
          "Negotiate extra days where delays are likely.",
          "Plan clearance, trucking and unloading in advance."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is free time in shipping?",
        "answer": "Days a container can stay without charges."
      },
      {
        "question": "How many free days do I get?",
        "answer": "It varies by carrier and route; check your terms."
      },
      {
        "question": "What is the difference between demurrage and detention free time?",
        "answer": "Demurrage is inside the terminal; detention is outside."
      },
      {
        "question": "Can I get more free time?",
        "answer": "Often by negotiation or contract."
      },
      {
        "question": "Do weekends count?",
        "answer": "They often do, so check the tariff."
      }
    ],
    "related": [
      "Demurrage",
      "Detention",
      "Last Free Day (LFD)",
      "Arrival Notice",
      "Dwell Time",
      "Delivery Order (D/O)"
    ],
    "cta": "Want help negotiating free time and avoiding demurrage? Contact Saudex Global."
  },
  "foreign-trade-zone-free-trade-zone-ftz": {
    "eyebrow": "Freight glossary",
    "title": "Free Trade Zone (FTZ): Meaning, Benefits, How It Works and Examples in Singapore, Malaysia and the Gulf | Saudex Global",
    "metaDescription": "A free trade zone is a designated area where goods can be imported, stored and processed with duty suspended or reduced. Learn how FTZs work, the benefits, the rules, and examples in Singapore, Malaysia, the UAE and Saudi Arabia.",
    "summary": "A free trade zone (FTZ), or foreign-trade zone, is a designated area where goods can be imported, stored, processed and re-exported with customs duties suspended or reduced.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Free Trade Zone?",
        "paragraphs": [
          "FTZs are treated as being outside normal customs territory for duty purposes. They are designed to attract trade, investment and logistics activity. Governments set rules on what companies can do in the zone, and customs supervises the movement of goods in and out."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Free Trade Zone works",
        "subsections": [
          {
            "title": "Typical features",
            "bullets": [
              "Duty suspension: goods enter and are stored without paying import duty.",
              "Simplified procedures: reduced paperwork for storage, processing and re-export.",
              "Flexibility: goods can be repacked, labelled, assembled or consolidated.",
              "Customs control: the zone is monitored and records must be kept.",
              "Duty on release: when goods leave the zone for the local market, duty and tax apply."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "A company obtains approval or a licence to operate in the zone.",
              "Goods are shipped into the zone under a customs declaration.",
              "Goods are stored, handled or processed within the rules.",
              "Goods are re-exported, or declared for release into the domestic market.",
              "Duty and taxes are paid when goods enter the domestic market."
            ]
          },
          {
            "title": "Examples by region",
            "bullets": [
              "Singapore: has free trade zones at ports and the airport, operated under customs licence, supporting storage, transhipment and re-export.",
              "Malaysia: has free zones, including free commercial zones and free industrial zones, such as at Port Klang and Penang.",
              "UAE: many free zones, including Jebel Ali Free Zone in Dubai, offer storage, trading and industrial activity with specific rules and benefits.",
              "Saudi Arabia: special economic zones and logistics zones near ports and airports support trade and industry."
            ],
            "paragraphs": [
              "Rules differ by zone, so check the zone authority's current terms."
            ]
          },
          {
            "title": "Benefits and limits",
            "bullets": [
              "Benefits: better cash flow, support for re-export and regional distribution, and lower handling costs.",
              "Limits: compliance duties, restrictions on domestic sales and costs of zone licences."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Free Trade Zone matters",
        "paragraphs": [
          "FTZs can reduce cost and increase flexibility for companies serving regional markets. They also help with inventory strategy because goods can be stored close to customers without paying duty until needed."
        ]
      },
      {
        "id": "example",
        "title": "Free Trade Zone example",
        "paragraphs": [
          "A company stores goods in a free zone near a major port. It ships some to regional customers, and clears others into the domestic market when ordered, paying duty and tax only on those goods."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Designated area with duty suspended or reduced.",
          "Customs supervises the zone.",
          "Duty applies when goods enter the domestic market.",
          "Singapore, Malaysia, the UAE and Saudi Arabia all have zones.",
          "Rules and benefits vary by zone.",
          "Keep accurate records."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a free trade zone?",
        "answer": "A designated area with duty relief for trade and storage."
      },
      {
        "question": "Is a free zone the same as a bonded warehouse?",
        "answer": "They are similar, but a zone covers a wider area and activities."
      },
      {
        "question": "Do I pay duty in a free zone?",
        "answer": "Not while goods remain in the zone, but you pay when they enter the domestic market."
      },
      {
        "question": "Can I sell locally from a free zone?",
        "answer": "Often with restrictions, and duty and tax apply."
      },
      {
        "question": "How do I set up in a free zone?",
        "answer": "Apply to the zone authority and meet its requirements."
      }
    ],
    "related": [
      "Free Commercial Zone (FCZ)",
      "Free Industrial Zone (FIZ)",
      "Bonded Warehouse",
      "Free Port (Singapore)",
      "Re-export",
      "Zero-GST Warehouse Scheme (ZGWS)"
    ],
    "cta": "Looking at free zone storage or re-export in Singapore, Malaysia or the Gulf? Contact Saudex Global."
  },
  "free-commercial-zone-fcz": {
    "eyebrow": "Freight glossary",
    "title": "Free Commercial Zone (FCZ) Malaysia: Meaning, Benefits, Rules and Port Klang Free Zone | Saudex Global",
    "metaDescription": "A Free Commercial Zone in Malaysia is a customs-designated area for trading, storage and re-export with duty relief. Learn how FCZs work, the benefits, examples such as Port Klang Free Zone and how they differ from FIZs.",
    "summary": "A Free Commercial Zone (FCZ) is a customs-designated area in Malaysia for trading, warehousing, distribution and re-export, with duty and tax relief on goods within the zone.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Free Commercial Zone?",
        "paragraphs": [
          "Malaysia's free zones are established under customs law. They include free commercial zones for trading, storage and distribution, and free industrial zones for manufacturing. Goods in the zone are not subject to normal import duty and tax while they remain there. Customs supervises operations."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Free Commercial Zone works",
        "subsections": [
          {
            "title": "Typical activities",
            "bullets": [
              "Storage and distribution of goods",
              "Trading and re-export",
              "Repacking, labelling and simple processing",
              "Consolidation and transhipment support"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "A company obtains the necessary approvals to operate in the free zone.",
              "Goods are brought into the zone under customs declarations.",
              "Goods are stored or handled under customs supervision.",
              "Goods for export leave the zone without Malaysian import duty.",
              "Goods for the Malaysian domestic market are declared, and duty and tax are paid."
            ]
          },
          {
            "title": "Examples",
            "paragraphs": [
              "Malaysia has free zones at or near major ports and airports, including at Port Klang and Tanjung Pelepas. These locations help companies connect with regional shipping networks."
            ]
          },
          {
            "title": "FCZ vs FIZ",
            "bullets": [
              "FCZ: mainly trading, warehousing and distribution.",
              "FIZ: mainly manufacturing for export."
            ]
          },
          {
            "title": "Customs forms",
            "paragraphs": [
              "Movements between free zones and the rest of Malaysia involve customs forms for imports, exports and inter-area movements. Your customs agent can advise on the correct forms."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Free Commercial Zone matters",
        "paragraphs": [
          "It supports regional distribution and re-export, and can lower cost and improve cash flow. It must be used according to the rules, with accurate stock records."
        ]
      },
      {
        "id": "example",
        "title": "Free Commercial Zone example",
        "paragraphs": [
          "A trading company stores goods in a free commercial zone near a major port. It ships some goods to customers in other countries without Malaysian duty and declares others for the domestic market."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Malaysian customs-designated trading and storage zone.",
          "Duty relief inside the zone.",
          "Duty and tax apply when goods enter the domestic market.",
          "Different from FIZ, which is for manufacturing.",
          "Customs supervision and records are required.",
          "Check current rules with RMCD."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a free commercial zone?",
        "answer": "A Malaysian zone for trading, storage and re-export with duty relief."
      },
      {
        "question": "What is the difference between FCZ and FIZ?",
        "answer": "FCZ is for trading and storage; FIZ is for manufacturing."
      },
      {
        "question": "Do I pay duty in an FCZ?",
        "answer": "Not while goods are in the zone, but yes on release locally."
      },
      {
        "question": "Where are FCZs?",
        "answer": "Near major ports and airports, such as Port Klang."
      },
      {
        "question": "Who regulates FCZs?",
        "answer": "Customs and zone authorities."
      }
    ],
    "related": [
      "Free Industrial Zone (FIZ)",
      "Foreign-Trade Zone (Free Trade Zone, FTZ)",
      "Royal Malaysian Customs Department (RMCD)",
      "Re-export",
      "Licensed Warehouse (Malaysia)"
    ],
    "cta": "Using Malaysia as a regional hub? Contact Saudex Global for routing and free zone support."
  },
  "free-industrial-zone-fiz": {
    "eyebrow": "Freight glossary",
    "title": "Free Industrial Zone (FIZ) Malaysia: Meaning, Benefits, Rules and Examples | Saudex Global",
    "metaDescription": "A Free Industrial Zone in Malaysia supports export-oriented manufacturing with duty relief on inputs. Learn how FIZs work, the benefits, the rules on local sales and how they differ from LMWs and FCZs.",
    "summary": "A Free Industrial Zone (FIZ) is a Malaysian customs-designated area for export-oriented manufacturing, where raw materials and components can be imported without duty and tax.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Free Industrial Zone?",
        "paragraphs": [
          "Manufacturers in an FIZ import inputs free of duty and tax, make finished goods and export them. The zone is under customs supervision, and companies must follow rules on stock records, security and reporting. FIZs have been important for electronics and other export industries in Malaysia."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Free Industrial Zone works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "A manufacturer obtains approval to operate in the zone.",
              "Raw materials and components are imported into the zone without duty.",
              "The company manufactures goods under customs supervision.",
              "Finished goods are exported, without Malaysian duty on the inputs.",
              "If goods or waste are sold into the Malaysian market, they are declared, and duty and tax are paid according to the rules."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Lower cost of inputs",
              "Simplified customs procedures",
              "Support for global supply chains",
              "Proximity to ports and airports"
            ]
          },
          {
            "title": "Rules and limits",
            "bullets": [
              "Strict stock and production records",
              "Restrictions on local sales",
              "Customs audits and inspections",
              "Security requirements"
            ]
          },
          {
            "title": "FIZ vs LMW vs FCZ",
            "bullets": [
              "FIZ: a designated zone for export manufacturing.",
              "Licensed manufacturing warehouse (LMW): a licensed factory outside a zone with similar duty relief.",
              "FCZ: a zone for trading, storage and distribution."
            ]
          },
          {
            "title": "Examples",
            "paragraphs": [
              "Penang's free industrial zone is a well-known example, and Malaysia has other zones in several states."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Free Industrial Zone matters",
        "paragraphs": [
          "It lets manufacturers compete globally by reducing the cost of imported inputs. For buyers, suppliers in FIZs often have experience with export documentation and compliance."
        ]
      },
      {
        "id": "example",
        "title": "Free Industrial Zone example",
        "paragraphs": [
          "A factory in an FIZ imports components duty-free, assembles products and exports them to customers around the world, reporting stock and production to customs."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Customs-designated zone for export manufacturing.",
          "Inputs enter without duty and tax.",
          "Local sales are restricted and dutiable.",
          "Strict records and supervision.",
          "Different from LMW and FCZ.",
          "Check current rules with RMCD."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a free industrial zone?",
        "answer": "A Malaysian zone for export manufacturing with duty relief."
      },
      {
        "question": "Can FIZ goods be sold locally?",
        "answer": "Subject to rules, and duty and tax apply."
      },
      {
        "question": "What is the difference between FIZ and LMW?",
        "answer": "An FIZ is a zone; an LMW is a licensed factory elsewhere."
      },
      {
        "question": "Who supervises an FIZ?",
        "answer": "Customs."
      },
      {
        "question": "Which industries use FIZs?",
        "answer": "Often electronics and other export manufacturing."
      }
    ],
    "related": [
      "Free Commercial Zone (FCZ)",
      "Licensed Manufacturing Warehouse (LMW)",
      "Foreign-Trade Zone (Free Trade Zone, FTZ)",
      "Duty Drawback"
    ],
    "cta": "Sourcing from Malaysian manufacturers or exporting from Malaysia? Contact Saudex Global."
  },
  "fda-prior-notice": {
    "eyebrow": "Freight glossary",
    "title": "FDA Prior Notice: Requirements for Exporting Food to the USA, Deadlines and Common Mistakes | Saudex Global",
    "metaDescription": "FDA Prior Notice is advance notification to the US FDA before food arrives in the United States. Learn who files, timing, the data required, food facility registration and common reasons shipments are held.",
    "summary": "FDA Prior Notice is advance notification to the US Food and Drug Administration that food is being imported or offered for import into the United States.",
    "sections": [
      {
        "id": "definition",
        "title": "What is FDA Prior Notice?",
        "paragraphs": [
          "Under US rules, most imported food, including animal feed and some dietary supplements, needs prior notice before it arrives. The FDA uses the information to screen shipments and decide whether to inspect them. A confirmation number is issued, and it must be linked to the shipment."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How FDA Prior Notice works",
        "subsections": [
          {
            "title": "Who submits it",
            "paragraphs": [
              "The importer, customs broker, forwarder or other authorised submitter can file the notice."
            ]
          },
          {
            "title": "Timing",
            "paragraphs": [
              "The notice must be submitted and confirmed before the food arrives. The minimum time before arrival depends on the mode of transport (for example, about two hours for road, four hours for air or rail and eight hours for water), and the notice may be submitted up to 15 calendar days before arrival. Check the FDA's current rules."
            ]
          },
          {
            "title": "Information required",
            "bullets": [
              "Product and FDA product code",
              "Manufacturer and grower details",
              "Shipper and consignee details",
              "Country of origin and country of shipment",
              "Anticipated arrival details and carrier information",
              "FDA food facility registration number of the manufacturer"
            ]
          },
          {
            "title": "Related FDA requirements",
            "bullets": [
              "Food facility registration: foreign facilities that make, process, pack or hold food for US consumption must register with the FDA and designate a US agent.",
              "Labelling and safety requirements: food must meet US rules.",
              "Food Safety Modernization Act (FSMA) rules: such as foreign supplier verification obligations for US importers."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Not registering the facility with the FDA before shipping.",
              "Incorrect or incomplete product codes.",
              "Missing prior notice confirmation on shipping documents.",
              "Filing late or filing the wrong arrival information."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Food exporters in Asia, the Gulf and India supplying US buyers must ensure their facilities are registered and that their importer files prior notice. Halal, health and other certificates are separate and may be required by other markets."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why FDA Prior Notice matters",
        "paragraphs": [
          "Without it, food shipments can be refused, held or destroyed at the US port. Good coordination between the exporter and the US importer is essential."
        ]
      },
      {
        "id": "example",
        "title": "FDA Prior Notice example",
        "paragraphs": [
          "An exporter in Malaysia ships packaged snacks to the US. The factory is registered with the FDA, the importer files prior notice and the confirmation number is added to the shipping documents."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Advance notice to the FDA for food imports to the US.",
          "Must be confirmed before arrival.",
          "Foreign food facilities must register with the FDA.",
          "Provide accurate product and manufacturer data.",
          "Include the confirmation number with the shipment.",
          "Check FDA rules for current timing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is FDA Prior Notice?",
        "answer": "Advance notification to the FDA about food shipments."
      },
      {
        "question": "Who files it?",
        "answer": "The importer, broker or another authorised party."
      },
      {
        "question": "How far ahead must it be filed?",
        "answer": "Before arrival, with minimum times by transport mode."
      },
      {
        "question": "Do I need FDA registration?",
        "answer": "Foreign food facilities usually do."
      },
      {
        "question": "What happens without prior notice?",
        "answer": "The shipment may be refused or held."
      }
    ],
    "related": [
      "Partner Government Agency (PGA)",
      "Health Certificate",
      "Halal Certification",
      "Importer Security Filing (ISF)",
      "Automated Commercial Environment (ACE)"
    ],
    "cta": "Exporting food products to the US or other markets? Contact Saudex Global to check document and compliance requirements."
  },
  "freight-rate": {
    "eyebrow": "Freight glossary",
    "title": "Freight Rate: What Affects Shipping Rates, How Rates Are Quoted and How to Get the Best Freight Quote | Saudex Global",
    "metaDescription": "A freight rate is the price charged to move cargo between two points. Learn what drives container and air freight rates, spot vs contract rates, freight indices, how to compare quotes and ways to reduce shipping cost.",
    "summary": "A freight rate is the price charged to move a unit of cargo between an origin and a destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Freight Rate?",
        "paragraphs": [
          "Rates are quoted per container, per kilogram, per cubic metre or per ton. They change with supply and demand, fuel costs, seasons, trade imbalances and events. The rate you pay usually includes a base rate plus surcharges and local charges."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Freight Rate works",
        "subsections": [
          {
            "title": "What drives freight rates",
            "bullets": [
              "Supply and demand: vessel and aircraft capacity compared with cargo volume.",
              "Fuel costs: reflected in bunker or fuel surcharges.",
              "Seasonality: peak seasons before holidays and major sales periods.",
              "Trade imbalance: busy export directions are more expensive than the return leg.",
              "Port congestion and disruptions: delays and rerouting raise costs.",
              "Regulation and environmental charges: such as emissions-related surcharges on some routes.",
              "Currency movements.",
              "Cargo type and service level: dangerous goods, reefer cargo or express services cost more."
            ]
          },
          {
            "title": "Types of rates",
            "bullets": [
              "Spot rate: the current market price for immediate shipment, valid for a short time.",
              "Contract rate: a rate agreed for a period or volume, giving stability.",
              "FAK (freight all kinds): a single rate for most cargo types in a container.",
              "Commodity rate: a specific rate for a product category.",
              "All-in rate: includes base freight and most surcharges."
            ]
          },
          {
            "title": "Freight indices",
            "paragraphs": [
              "Market indices, such as the Shanghai Containerized Freight Index and the Drewry World Container Index, track container rates on major routes. They are useful for understanding trends, but your actual rate depends on route, carrier, volume and timing."
            ]
          },
          {
            "title": "How to read a freight quote",
            "bullets": [
              "Check the Incoterms and which charges are included.",
              "Separate base freight, surcharges, origin and destination charges.",
              "Note validity dates, cut-offs and transit time.",
              "Check free time for demurrage and detention.",
              "Ask about inclusions and exclusions, such as customs clearance and delivery."
            ]
          },
          {
            "title": "Ways to get better rates",
            "steps": [
              "Plan early and avoid last-minute bookings.",
              "Compare quotes on the same basis.",
              "Consolidate shipments and choose the right container size.",
              "Be flexible with sailing dates and routing.",
              "Negotiate contracts if you ship regularly.",
              "Consider alternative ports or modes.",
              "Pack efficiently to reduce volume or weight."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Rates differ widely between trade lanes, such as Asia to the Gulf, Asia to Europe and transpacific. Rates from Singapore and Southeast Asia to Gulf ports also depend on routing, transhipment and local charges at destination, so compare total door-to-door cost."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Freight Rate matters",
        "paragraphs": [
          "Freight is a major part of landed cost, and it can change quickly. Understanding what is included in a rate prevents surprises. Clear communication with your forwarder about volumes and timing helps secure better terms."
        ]
      },
      {
        "id": "example",
        "title": "Freight Rate example",
        "paragraphs": [
          "A forwarder quotes ocean freight for a 40-foot container from Singapore to Jebel Ali, plus surcharges, origin charges and destination charges, valid for two weeks. The shipper compares the total landed cost against other quotes."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The price to move cargo between two points.",
          "Driven by supply and demand, fuel, season and disruptions.",
          "Spot rates change quickly; contract rates give stability.",
          "Compare total cost, not only base freight.",
          "Check validity, inclusions and exclusions.",
          "Plan early and consolidate to save."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a freight rate?",
        "answer": "The price charged to move cargo."
      },
      {
        "question": "What is the difference between spot and contract rates?",
        "answer": "Spot is the current market price; contract is fixed for a period."
      },
      {
        "question": "Why do freight rates change?",
        "answer": "Because of demand, capacity, fuel and events."
      },
      {
        "question": "What is an all-in rate?",
        "answer": "A rate that includes base freight and most surcharges."
      },
      {
        "question": "How can I get a better rate?",
        "answer": "Plan early, compare quotes, consolidate and be flexible."
      }
    ],
    "related": [
      "Spot Rate and Contract Rate",
      "FAK (Freight All Kinds)",
      "Surcharge",
      "Freight Quote",
      "Landed Cost",
      "General Rate Increase (GRI)"
    ],
    "cta": "Want a clear, itemised freight quotation for your lane? Send Saudex Global your shipment details."
  },
  "feeder-vessel": {
    "eyebrow": "Freight glossary",
    "title": "Feeder Vessel: Meaning, How Feeder Services Work and Why They Matter for Regional Shipping | Saudex Global",
    "metaDescription": "A feeder vessel is a smaller ship that connects regional ports with major hubs. Learn how feeders work with mother vessels, typical routes in Asia and the Gulf, and how they affect transit time.",
    "summary": "A feeder vessel is a smaller container ship that carries containers between regional ports and major hub ports, where they connect with larger ocean-going vessels.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Feeder Vessel?",
        "paragraphs": [
          "Large mother vessels call at only a few major ports. Feeders collect cargo from smaller ports and bring it to hubs, and distribute cargo from hubs to smaller ports. They have shallower draft and smaller capacity, so they can use ports that larger ships cannot."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Feeder Vessel works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "A container is loaded at a regional port on a feeder.",
              "The feeder sails to the hub port.",
              "The container is discharged and stored, then loaded onto a mother vessel or another feeder.",
              "At the destination hub, the process reverses for the last leg."
            ]
          },
          {
            "title": "Typical feeder networks",
            "bullets": [
              "Southeast Asia: feeders link ports in Indonesia, Thailand, Vietnam, the Philippines and Malaysia with hubs such as Singapore.",
              "The Gulf: feeders link Jebel Ali with ports in Kuwait, Bahrain, Qatar, Iraq and Iran, and with smaller ports in Saudi Arabia and Oman.",
              "Indian Ocean: feeders serve ports in India, Sri Lanka, East Africa and the Red Sea from hubs."
            ]
          },
          {
            "title": "Benefits and risks",
            "bullets": [
              "Benefits: wider port coverage, more frequent options and lower cost than direct services.",
              "Risks: connection delays, cargo waiting at the hub, more handling and weather effects on smaller ports."
            ]
          },
          {
            "title": "Booking tips",
            "bullets": [
              "Ask for the routing, including the hub and feeder schedule.",
              "Check cut-offs, which can be earlier for feeder cargo.",
              "Allow extra time for connections.",
              "Confirm that free time and charges are clear at the final port."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Feeder Vessel matters",
        "paragraphs": [
          "Feeder services make regional trade possible. They determine whether your cargo can reach smaller ports at a reasonable cost, and how reliable that route is. Delays in the feeder leg can affect the whole journey."
        ]
      },
      {
        "id": "example",
        "title": "Feeder Vessel example",
        "paragraphs": [
          "A shipper sends goods from a smaller Indonesian port to Dubai. The container sails on a feeder to Singapore, connects with a mother vessel to Jebel Ali and continues on a feeder to the final Gulf port."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Smaller ship that connects regional ports to hubs.",
          "Works with mother vessels in a hub and spoke system.",
          "Adds handling and connection risk.",
          "Important in Southeast Asia, the Gulf and the Indian Ocean.",
          "Ask about routing and connection times.",
          "Charges are usually included in through rates."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a feeder vessel?",
        "answer": "A small container ship that connects smaller ports to hubs."
      },
      {
        "question": "What is the difference between a feeder and a mother vessel?",
        "answer": "The mother vessel is the large ocean ship; the feeder is the smaller connecting ship."
      },
      {
        "question": "Do feeders slow down shipments?",
        "answer": "They can add time because of connections."
      },
      {
        "question": "Who arranges the feeder?",
        "answer": "The carrier, as part of your booking."
      },
      {
        "question": "Can I track a feeder shipment?",
        "answer": "Yes, using the container or B/L number."
      }
    ],
    "related": [
      "Mother Vessel",
      "Hub",
      "Transshipment",
      "Liner Shipping",
      "Port",
      "Through Bill of Lading"
    ],
    "cta": "Shipping to smaller or secondary ports in Asia, the Gulf or Africa? Contact Saudex Global to check routings and schedules."
  },
  "fulfilment": {
    "eyebrow": "Freight glossary",
    "title": "Fulfilment: Meaning, Process, Types, Costs and How to Choose a Fulfilment Partner | Saudex Global",
    "metaDescription": "Fulfilment is the process of receiving, storing, picking, packing and delivering customer orders. Learn the steps, in-house vs outsourced fulfilment, costs, key metrics and cross-border considerations.",
    "summary": "Fulfilment is the process of receiving customer orders and storing, picking, packing and delivering the goods, and handling returns.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Fulfilment?",
        "paragraphs": [
          "Fulfilment covers everything that happens between a customer placing an order and receiving it. It is a core function for e-commerce, retail and distribution, and it affects customer satisfaction directly. The term is sometimes spelled \"fulfillment\"."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Fulfilment works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "Inventory receiving: goods arrive at the warehouse and are checked and recorded.",
              "Storage: items are stored by SKU and location.",
              "Order processing: orders arrive from the sales channel and are sent to the warehouse system.",
              "Picking: staff or systems select items for each order.",
              "Packing: items are packed securely with documents, labels and, if needed, customs forms.",
              "Shipping: the carrier collects the parcels, and tracking is provided.",
              "Delivery and returns: the customer receives the order, and returns are processed if needed."
            ]
          },
          {
            "title": "In-house vs outsourced",
            "bullets": [
              "In-house fulfilment: the business runs its own warehouse. It gives control but needs investment, space and staff.",
              "Outsourced fulfilment (3PL): a specialist provider handles storage and fulfilment. It reduces fixed cost and gives flexibility.",
              "Dropshipping: the supplier ships directly to the customer, and the seller does not hold stock."
            ]
          },
          {
            "title": "Cross-border fulfilment",
            "paragraphs": [
              "Selling across borders adds customs clearance, duties and taxes, labelling requirements and longer delivery times. Options include shipping orders directly from the origin country, or storing stock in a destination country warehouse to deliver faster and manage duty and tax more predictably. Changes in low-value import rules in many countries, such as the US and EU, make duty and tax planning more important."
            ]
          },
          {
            "title": "Key metrics",
            "bullets": [
              "Order accuracy: share of orders delivered correctly.",
              "Order cycle time: time from order to dispatch.",
              "On-time delivery rate",
              "Cost per order",
              "Return rate",
              "Inventory accuracy"
            ]
          },
          {
            "title": "Typical costs",
            "bullets": [
              "Storage fees",
              "Pick and pack fees",
              "Packaging materials",
              "Shipping and delivery fees",
              "Returns processing",
              "Setup and integration fees"
            ]
          },
          {
            "title": "How to choose a partner",
            "bullets": [
              "Check location, capacity and technology integration with your sales channels.",
              "Review service levels and accuracy performance.",
              "Check experience with your product type and markets.",
              "Understand pricing, minimums and contract length.",
              "Ask about peak season capacity and customer support."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Fulfilment matters",
        "paragraphs": [
          "Customers expect fast and accurate delivery. Mistakes, delays or poor packaging damage reviews and repeat sales. Efficient fulfilment also controls costs, because pick, pack and shipping costs can make up a large share of the cost of each order."
        ]
      },
      {
        "id": "example",
        "title": "Fulfilment example",
        "paragraphs": [
          "An online seller stores products at a 3PL fulfilment centre. When an order is placed, the system sends it to the warehouse, which picks, packs and ships it the same day. Tracking details are sent to the customer."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Covers receiving, storage, picking, packing, shipping and returns.",
          "Can be in-house, outsourced or dropshipping.",
          "Cross-border adds customs, duty and tax planning.",
          "Track accuracy, speed and cost per order.",
          "Choose partners by systems, service levels and pricing.",
          "Packaging and returns affect cost and customer satisfaction."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is fulfilment?",
        "answer": "The process of getting orders to customers."
      },
      {
        "question": "What is the difference between fulfilment and shipping?",
        "answer": "Shipping is one step within fulfilment."
      },
      {
        "question": "What is a fulfilment centre?",
        "answer": "A warehouse built to process and ship orders quickly."
      },
      {
        "question": "When should I outsource fulfilment?",
        "answer": "When volume grows or you want to reduce fixed costs and increase flexibility."
      },
      {
        "question": "How much does fulfilment cost?",
        "answer": "It depends on storage, handling, packaging and shipping."
      }
    ],
    "related": [
      "Third-Party Logistics (3PL)",
      "Warehousing",
      "Drop Shipping",
      "Reverse Logistics",
      "SKU (Stock Keeping Unit)",
      "De Minimis"
    ]
  },
  "flat-rack-container": {
    "eyebrow": "Freight glossary",
    "title": "Flat Rack Container: Uses, Sizes, Loading, Lashing and OOG Surcharges | Saudex Global",
    "metaDescription": "A flat rack is an open-sided container for oversize and heavy cargo. Learn when to use it, how it is loaded and lashed, the costs and what to prepare.",
    "summary": "A flat rack container is a container with a floor and end walls but no side walls or roof, used for oversize, heavy and awkward cargo that cannot fit through the doors of a standard container.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Flat Rack Container?",
        "paragraphs": [
          "A flat rack provides a strong platform for cargo that is too wide, too tall, too long or too heavy for a dry container. The end walls may be fixed or collapsible. Cargo can be loaded from the top or the sides by crane, forklift or other equipment. Typical cargo includes heavy machinery, vehicles, construction equipment, large pipes, transformers and yachts."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Flat Rack Container works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The shipper provides precise dimensions, weight, centre of gravity and lifting points.",
              "The carrier checks whether the cargo qualifies as out of gauge (OOG) and approves it, and may require a stowage plan.",
              "The empty flat rack is delivered to the loading site.",
              "The cargo is loaded and secured with lashing, chains, straps and dunnage.",
              "The shipper declares the cargo dimensions and VGM.",
              "The flat rack is delivered to the terminal and is usually stowed on deck or in a slot designed for OOG cargo.",
              "At destination, the cargo is discharged, and the lashing is removed."
            ]
          },
          {
            "title": "Costs",
            "paragraphs": [
              "Flat racks cost more than dry containers. Charges include equipment rental, OOG surcharges (for overheight, overwidth and overlength), special handling, lashing materials and, in some cases, the loss of adjacent slots on the vessel."
            ]
          },
          {
            "title": "Key preparation",
            "bullets": [
              "Accurate cargo dimensions, since small errors can mean refusal.",
              "A lashing plan with sufficient strength for sea conditions.",
              "Protection against weather, such as tarpaulins or wrapping, because cargo is exposed.",
              "Customs and insurance arrangements that reflect the exposure."
            ]
          },
          {
            "title": "Flat rack vs open top",
            "bullets": [
              "Flat rack: no roof or side walls, best for very wide or heavy items.",
              "Open top: side walls but no roof, best for tall items loaded from above."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Flat Rack Container matters",
        "paragraphs": [
          "It makes it possible to containerise cargo that would otherwise need break bulk shipping. It also keeps cargo in the container logistics chain, which can simplify handling. But it must be planned early, because space is limited and OOG cargo needs carrier approval."
        ]
      },
      {
        "id": "example",
        "title": "Flat Rack Container example",
        "paragraphs": [
          "A contractor ships an excavator to Jebel Ali. The machine is loaded onto a 40-foot flat rack, lashed with chains, and declared as overwide and overheight. The carrier approves the booking, stows it on deck and discharges it at destination."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "No roof or side walls.",
          "For oversize and heavy cargo.",
          "Needs carrier approval and accurate dimensions.",
          "Lashing and weather protection are critical.",
          "Extra OOG surcharges apply.",
          "Different from open top containers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a flat rack container?",
        "answer": "An open platform container for oversize or heavy cargo."
      },
      {
        "question": "What is OOG cargo?",
        "answer": "Cargo that exceeds standard container dimensions."
      },
      {
        "question": "What is the difference between a flat rack and an open top?",
        "answer": "An open top has side walls; a flat rack does not."
      },
      {
        "question": "Do I need approval to ship OOG?",
        "answer": "Yes, carriers need details before accepting."
      },
      {
        "question": "Is flat rack shipping expensive?",
        "answer": "Usually more than standard containers."
      }
    ],
    "related": [
      "OOG (Out of Gauge)",
      "Open Top Container",
      "Project Cargo and Heavy Lift",
      "Lashing",
      "Break Bulk Cargo",
      "Dunnage"
    ]
  },
  "form-d": {
    "eyebrow": "Freight glossary",
    "title": "Form D (ASEAN Certificate of Origin): What It Is, How to Apply and Common Mistakes | Saudex Global",
    "metaDescription": "Form D is the ASEAN certificate of origin used to claim preferential tariffs under ATIGA. Learn who issues it, how to apply, the documents needed and the mistakes that cost duty savings.",
    "summary": "Form D is the certificate of origin used to claim preferential tariff treatment on goods traded between ASEAN countries under the ASEAN Trade in Goods Agreement (ATIGA).",
    "sections": [
      {
        "id": "definition",
        "title": "What is Form D?",
        "paragraphs": [
          "Form D certifies that goods originate in an ASEAN member country and meet the origin rules of ATIGA. The importer presents it to customs in the destination country to claim a reduced or zero duty rate instead of the normal rate. Many Form D certificates are issued and exchanged electronically as e-Form D through the ASEAN Single Window."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Form D works",
        "subsections": [
          {
            "title": "Who issues it",
            "paragraphs": [
              "A designated authority in the exporting country issues it, such as the Ministry of Investment, Trade and Industry (MITI) in Malaysia or Singapore Customs in Singapore. The exporter applies, and the authority checks origin before issuing."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Confirm the HS code and check the tariff rate under ATIGA in the importing country.",
              "Check that the goods meet ATIGA rules of origin, such as the regional value content or change in tariff classification test.",
              "Prepare supporting documents: commercial invoice, packing list, bill of materials, supplier declarations and cost records.",
              "Apply to the issuing authority, usually through an electronic system.",
              "The authority reviews and issues the Form D, within the validity rules.",
              "The exporter sends it to the importer, or it is exchanged electronically.",
              "The importer presents it at customs clearance to claim the preferential rate."
            ]
          },
          {
            "title": "What it must match",
            "paragraphs": [
              "The details on Form D, including the description, HS code, quantity, invoice number and parties, should match the commercial invoice and transport documents. Differences can lead customs to reject the claim."
            ]
          },
          {
            "title": "Timing",
            "paragraphs": [
              "Forms are generally issued at or before shipment. Many countries allow limited retrospective issuance. Validity is limited, so submit it within the period allowed."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Form D matters",
        "paragraphs": [
          "Preferential duty can reduce landed cost significantly. Without a valid Form D, the importer pays the standard rate. Customs can also verify the claim later, so keep records of the origin calculation. Form D applies to ASEAN origin goods only. For trade with other partners, other agreements such as RCEP may offer different origin documents."
        ]
      },
      {
        "id": "example",
        "title": "Form D example",
        "paragraphs": [
          "A Malaysian manufacturer exports goods to Indonesia. It applies for a Form D with supporting cost records. The authority issues it, and the Indonesian importer presents it to customs to pay the ATIGA rate, instead of the standard rate."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "ASEAN preferential origin certificate under ATIGA.",
          "Issued by a designated authority in the exporting country.",
          "Requires goods to meet rules of origin.",
          "Details must match other documents.",
          "Electronic exchange is increasingly common.",
          "Keep supplier and cost records for verification."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is Form D used for?",
        "answer": "To claim ASEAN preferential duty on origin goods."
      },
      {
        "question": "Who issues Form D?",
        "answer": "The designated authority in the exporting country."
      },
      {
        "question": "Is Form D required for all ASEAN trade?",
        "answer": "No. It is needed only to claim preferential duty."
      },
      {
        "question": "Can I get a Form D after shipment?",
        "answer": "Some countries allow it within limits."
      },
      {
        "question": "What is the difference between Form D and a normal certificate of origin?",
        "answer": "Form D is preferential, for claiming ATIGA duty; a normal CO only states origin."
      }
    ],
    "related": [
      "Rules of Origin",
      "Certificate of Origin (CO)",
      "ASEAN Single Window (ASW)",
      "Preferential Duty",
      "Free Trade Agreement (FTA)"
    ]
  },
  "free-port-singapore": {
    "eyebrow": "Freight glossary",
    "title": "Singapore Free Port: What It Means, Which Goods Pay Duty and How GST Applies | Saudex Global",
    "metaDescription": "Singapore is a free port where most goods enter without customs duty. Learn which goods are dutiable, how GST still applies and what it means for importers and re-exporters.",
    "summary": "Singapore is a free port, which means most goods can be imported and exported without customs duty, although GST and permits still apply.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Free Port (Singapore)?",
        "paragraphs": [
          "A free port is one where goods generally enter and leave without paying import or export duty. Singapore applies customs duty to only a few categories of goods. The main ones are intoxicating liquors, tobacco products, motor vehicles and certain petroleum products. Most other goods can be imported duty-free. This is one reason Singapore is a major hub for trade, transhipment and re-export."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Free Port (Singapore) works",
        "subsections": [
          {
            "title": "What still applies",
            "bullets": [
              "Permits: most shipments still need a customs permit through TradeNet.",
              "GST: most imports are subject to GST, currently 9%, unless a scheme or relief applies.",
              "Controlled goods: regulated items, such as food, medicines, strategic goods and some chemicals, need approvals from the relevant agencies.",
              "Excise duty: applies to certain goods."
            ]
          },
          {
            "title": "Free trade zones and schemes",
            "paragraphs": [
              "Singapore also has free trade zones and GST schemes that help with storage, transhipment and re-export. Examples include the Zero-GST Warehouse Scheme and the Major Exporter Scheme, which are available to approved businesses."
            ]
          },
          {
            "title": "What it means for importers",
            "steps": [
              "Check whether your goods are dutiable.",
              "Plan for import GST in cash flow and claim it back if you are GST-registered.",
              "Obtain any control permits before shipping.",
              "Consider re-export and transhipment options if you serve regional customers."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Free Port (Singapore) matters",
        "paragraphs": [
          "Low duty and efficient clearance make Singapore a base for regional distribution. However, \"free port\" does not mean \"free of rules\". Missing permits or wrong GST treatment can lead to delays and penalties. Goods you re-export to other countries still face import duty and tax there."
        ]
      },
      {
        "id": "example",
        "title": "Free Port (Singapore) example",
        "paragraphs": [
          "A trader imports electronics into Singapore without customs duty, pays GST at import and claims it back as input tax. It stores part of the stock and re-exports the rest to Indonesia, where local import duty and tax apply."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Most goods enter Singapore duty-free.",
          "Duty applies only to a few categories.",
          "GST of 9% generally applies on imports.",
          "Permits through TradeNet are still required.",
          "Regulated goods need extra approvals.",
          "Re-exports pay duty in the destination country."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is Singapore duty-free?",
        "answer": "For most goods, yes, but not for all."
      },
      {
        "question": "Which goods are dutiable in Singapore?",
        "answer": "Mainly liquor, tobacco, motor vehicles and some petroleum products."
      },
      {
        "question": "Do I pay GST in Singapore if there is no duty?",
        "answer": "Yes, GST generally applies on imports."
      },
      {
        "question": "Do I need a permit if goods are duty-free?",
        "answer": "Yes, most shipments still need a customs permit."
      },
      {
        "question": "Can I re-export from Singapore?",
        "answer": "Yes. Check permits, origin and the importing country's duty."
      }
    ],
    "related": [
      "Dutiable Goods (Singapore)",
      "GST on Imports (Singapore)",
      "TradeNet",
      "Singapore Customs",
      "Re-export",
      "Foreign-Trade Zone (Free Trade Zone, FTZ)"
    ]
  },
  "full-container-load-fcl": {
    "eyebrow": "Freight glossary",
    "title": "FCL Shipping (Full Container Load): Meaning, Cost, Sizes and FCL vs LCL | Saudex Global",
    "metaDescription": "FCL means you rent a whole container for your cargo. Learn container sizes, how FCL is priced, when it beats LCL and what documents you need.",
    "summary": "Full Container Load (FCL) is a shipping method in which one shipper uses an entire container, whether it is full or not, and pays one rate for the container.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Full Container Load (FCL)?",
        "paragraphs": [
          "With FCL you book a whole container from the shipping line. You, or your supplier, load it, seal it and hand it to the carrier. Nobody else's cargo goes inside. You pay a rate per container rather than per cubic metre, so the cost is the same whether the container is 70% full or 100% full. The most common sizes are the 20-foot container, the 40-foot container and the 40-foot high cube, which is about a foot taller. As a rough guide, a 20-foot container holds around 33 cubic metres, a 40-foot about 67 and a 40-foot high cube about 76, though internal dimensions vary slightly by container."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Full Container Load (FCL) works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "Choose the container size based on your cargo volume and weight.",
              "Get a quote and book space with the carrier or forwarder.",
              "Collect the empty container from the depot, or have it delivered.",
              "Load and seal the container at your factory or warehouse (door stuffing), or at a warehouse near the port.",
              "Submit shipping instructions and the verified gross mass (VGM) before the cut-off.",
              "Deliver the sealed container to the terminal before the cargo cut-off.",
              "The container is loaded on the vessel, and the carrier issues the bill of lading.",
              "At destination, the consignee clears customs, pays charges and collects the container, then returns the empty within free time."
            ]
          },
          {
            "title": "What you pay",
            "bullets": [
              "Ocean freight per container, plus surcharges such as BAF and peak season charges",
              "Origin charges: terminal handling, documentation, export clearance, trucking",
              "Destination charges: terminal handling, delivery order, customs clearance, trucking",
              "Demurrage and detention if time limits are exceeded FCL or LCL?"
            ],
            "paragraphs": [
              "A common rule of thumb is that LCL suits small shipments, and FCL becomes cheaper once volume reaches roughly 10 to 15 cubic metres, although this depends on the route and rates. FCL also gives less handling, lower damage risk and shorter transit because there is no consolidation or deconsolidation step."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Full Container Load (FCL) matters",
        "paragraphs": [
          "FCL gives you control and security. Your cargo is loaded once and stays sealed until the consignee opens it, which reduces damage, theft and mix-ups. For importers, it often means more predictable transit and clearance. The cost per unit is usually lower once you have enough volume. Weight limits matter as much as volume. A container can reach its maximum payload before it is full, especially with dense cargo like tiles or machinery. Overloading can lead to fines and extra charges."
        ]
      },
      {
        "id": "example",
        "title": "Full Container Load (FCL) example",
        "paragraphs": [
          "A Malaysian importer buys 800 cartons of homeware. The cartons total about 55 cubic metres, so the importer books a 40-foot container from Singapore. The supplier loads and seals it, the container is shipped, and the importer clears customs at Port Klang and trucks it to its warehouse."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "You pay per container, not per cubic metre.",
          "Choose size by both volume and weight.",
          "FCL often beats LCL from about 10 to 15 cubic metres, but compare quotes.",
          "You need a VGM and must meet carrier cut-offs.",
          "Return empties on time to avoid detention.",
          "Door stuffing needs good loading and sealing practice."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FCL mean in shipping?",
        "answer": "Full container load: you use a whole container for your cargo."
      },
      {
        "question": "What is the difference between FCL and LCL?",
        "answer": "In FCL you rent the whole container; in LCL you share a container and pay for the space you use."
      },
      {
        "question": "How much does FCL shipping cost?",
        "answer": "It depends on route, size, season and surcharges, so ask for an itemised quote."
      },
      {
        "question": "Can I ship a half-filled container as FCL?",
        "answer": "Yes, but you pay the full container rate."
      },
      {
        "question": "How long does FCL take compared with LCL?",
        "answer": "Often faster, because LCL needs consolidation and deconsolidation."
      }
    ],
    "related": [
      "LCL (Less than Container Load)",
      "TEU (Twenty-foot Equivalent Unit)",
      "Dry Container",
      "Verified Gross Mass (VGM)",
      "Demurrage",
      "Detention"
    ]
  },
  "free-trade-agreement-fta": {
    "eyebrow": "Freight glossary",
    "title": "Free Trade Agreement (FTA): Meaning, Benefits and How to Claim Lower Duty | Saudex Global",
    "metaDescription": "An FTA reduces or removes tariffs on goods traded between member countries. Learn how FTAs work, how to claim preferential duty and the documents and mistakes to watch.",
    "summary": "A Free Trade Agreement (FTA) is an agreement between two or more countries to reduce or eliminate tariffs and other barriers on goods and services traded between them.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Free Trade Agreement (FTA)?",
        "paragraphs": [
          "FTAs create preferential tariff rates for goods from member countries. They often also cover services, investment, intellectual property and trade facilitation. Goods must meet the agreement's rules of origin to qualify, so not every product shipped from a member country gets the benefit. Southeast Asia has several widely used agreements, including ATIGA within ASEAN and RCEP across Asia-Pacific. Singapore has a large network of FTAs. Gulf Cooperation Council countries also have trade agreements and customs arrangements, so the right agreement depends on the origin and destination."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Free Trade Agreement (FTA) works",
        "subsections": [
          {
            "title": "Types",
            "bullets": [
              "Bilateral FTA: between two countries.",
              "Regional or plurilateral FTA: among several countries, such as ATIGA or RCEP.",
              "Customs union: members also share a common external tariff."
            ]
          },
          {
            "title": "How to claim FTA benefits",
            "steps": [
              "Identify the correct HS code of your goods.",
              "Check which FTA applies to your origin and destination.",
              "Confirm the tariff rate under the FTA compared with the normal MFN rate.",
              "Verify that your goods meet the rules of origin.",
              "Obtain the proof of origin required, such as Form D or the agreement's certificate or origin declaration.",
              "Make sure the invoice, packing list and origin document match.",
              "The importer claims the preferential rate at customs clearance.",
              "Keep supporting records, because customs can verify origin later."
            ]
          },
          {
            "title": "Common documents",
            "bullets": [
              "Certificate of origin or origin declaration",
              "Commercial invoice and packing list",
              "Supplier declarations or cost records",
              "Transport document showing direct shipment, if required"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Free Trade Agreement (FTA) matters",
        "paragraphs": [
          "Preferential duty can reduce landed cost significantly. FTAs can also make a supplier in a member country more competitive than one outside. But benefits depend on compliance. Mistakes in origin, documents or timing can cost you the preference and lead to penalties. When comparing suppliers, include the duty difference under each FTA in the landed cost calculation."
        ]
      },
      {
        "id": "example",
        "title": "Free Trade Agreement (FTA) example",
        "paragraphs": [
          "A Malaysian manufacturer exports to Indonesia. The goods qualify under ATIGA rules of origin, so the manufacturer obtains a Form D. The Indonesian importer presents it at customs and pays the preferential rate rather than the standard rate."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Preferential duty depends on rules of origin, not only the shipping country.",
          "Check the agreement's product-specific rules.",
          "Proof of origin must be valid and match other documents.",
          "Keep records, as customs can verify later.",
          "Compare the FTA rate with the MFN rate.",
          "Multiple FTAs may apply; choose the best you qualify for."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a free trade agreement?",
        "answer": "An agreement to reduce or remove tariffs between member countries."
      },
      {
        "question": "How do I claim FTA benefits?",
        "answer": "Prove origin with the required document and claim the rate at import."
      },
      {
        "question": "Do all goods qualify?",
        "answer": "No. Only goods that meet the origin rules."
      },
      {
        "question": "What is Form D?",
        "answer": "The ATIGA certificate of origin for ASEAN preferential tariffs."
      },
      {
        "question": "Can I use more than one FTA?",
        "answer": "You can choose the agreement that gives the best benefit if the goods qualify."
      }
    ],
    "related": [
      "Rules of Origin",
      "Certificate of Origin (CO)",
      "Form D",
      "Regional Comprehensive Economic Partnership (RCEP)",
      "Preferential Duty"
    ]
  },
  "fmcg-fast-moving-consumer-goods": {
    "eyebrow": "Freight glossary",
    "title": "FMCG (Fast-Moving Consumer Goods): Meaning, Examples, Supply Chain Needs, Shelf Life and How to Export FMCG to the Gulf and Asia | Saudex Global",
    "metaDescription": "FMCG are products that sell quickly at relatively low cost, such as packaged food, drinks and toiletries. Learn the categories, supply chain needs, shelf life and labelling rules, halal and Arabic labelling in the Gulf, and how to import or export FMCG efficiently.",
    "summary": "FMCG (Fast-Moving Consumer Goods) are low-cost products that sell quickly and in high volume, such as packaged food, drinks and toiletries.",
    "sections": [
      {
        "id": "definition",
        "title": "What is FMCG?",
        "paragraphs": [
          "Also called consumer packaged goods (CPG), FMCG includes items people buy frequently and consume or use up soon. Because margins per unit are small, success depends on volume, efficient distribution and tight cost control. The FMCG sector is one of the largest users of logistics and cold chain services."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How FMCG works",
        "subsections": [
          {
            "title": "Main categories",
            "bullets": [
              "Food and beverages: packaged foods, snacks, drinks, dairy and frozen products",
              "Personal care: soap, shampoo, cosmetics and oral care",
              "Household products: cleaning supplies, detergents and paper goods",
              "Over-the-counter health products: basic medicines and supplements",
              "Tobacco and alcohol, where legal and licensed"
            ]
          },
          {
            "title": "Characteristics",
            "bullets": [
              "High turnover and frequent purchase",
              "Low price per unit",
              "Short or moderate shelf life",
              "Strong competition and brand loyalty",
              "Heavy use of promotions",
              "Large volumes and wide distribution networks"
            ]
          },
          {
            "title": "Supply chain needs",
            "bullets": [
              "Fast and reliable replenishment: to avoid stock-outs.",
              "Shelf life management: first-expiry-first-out stock rotation.",
              "Temperature control: for chilled and frozen items.",
              "Efficient warehousing and distribution: to serve many outlets.",
              "Accurate forecasting: demand can be seasonal and promotional.",
              "Packaging and labelling compliance: for each market."
            ]
          },
          {
            "title": "Import and export requirements",
            "bullets": [
              "Labelling: ingredients, nutrition, origin, expiry dates, language and manufacturer details.",
              "Food safety and registrations: product registration, food import licences and inspection.",
              "Certificates: health, halal, origin or quality certificates.",
              "Minimum remaining shelf life: buyers and authorities may require a minimum percentage or number of days of shelf life on arrival.",
              "Customs and duties: classification, duty and taxes."
            ]
          },
          {
            "title": "Gulf and Asian market notes",
            "bullets": [
              "Halal: many Gulf and Southeast Asian markets require or expect halal certification for food products from recognised bodies.",
              "Language: Arabic labelling is commonly required in Gulf countries.",
              "Registration: food authorities may require product registration and approval of labels.",
              "Singapore: food importers deal with licensing and permit requirements from the national food agency."
            ],
            "paragraphs": [
              "Requirements change, so check the latest rules for each market."
            ]
          },
          {
            "title": "Step by step: exporting FMCG",
            "steps": [
              "Check product regulations and labelling requirements in the target market.",
              "Obtain required certificates and registrations.",
              "Choose packaging and pack sizes suitable for the market.",
              "Agree Incoterms, payment and shipping schedules with the distributor.",
              "Plan transport, using reefers where needed.",
              "Prepare documents and pre-clear if possible.",
              "Monitor stock and shelf life, and plan replenishment."
            ]
          },
          {
            "title": "Common risks",
            "bullets": [
              "Short shelf life and delays at the port",
              "Rejection for labelling errors",
              "Temperature failures",
              "Counterfeits and parallel imports",
              "Margin pressure from retailers and promotions"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why FMCG matters",
        "paragraphs": [
          "FMCG is a huge market with continuous demand. Reliable logistics and compliance are crucial because delays and mistakes quickly lead to lost sales and wasted stock."
        ]
      },
      {
        "id": "example",
        "title": "FMCG example",
        "paragraphs": [
          "A manufacturer exports packaged snacks to a Gulf distributor. The goods carry halal certification and Arabic labels, ship by container with enough shelf life remaining, and are distributed to retailers."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "High-volume, quick-selling consumer products.",
          "Supply chains must be fast, reliable and compliant.",
          "Shelf life and labelling are critical.",
          "Halal and Arabic labelling matter in the Gulf.",
          "Check import registration and certificates.",
          "Plan cold chain where needed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does FMCG mean?",
        "answer": "Fast-moving consumer goods."
      },
      {
        "question": "What are examples of FMCG?",
        "answer": "Packaged food, drinks, toiletries and household products."
      },
      {
        "question": "Does FMCG need special shipping?",
        "answer": "Often, especially chilled and frozen items."
      },
      {
        "question": "What is minimum shelf life on arrival?",
        "answer": "The shelf life remaining that buyers or authorities require when goods arrive."
      },
      {
        "question": "Do I need halal certification?",
        "answer": "For many food products in Gulf and Southeast Asian markets, yes."
      }
    ],
    "cta": "Exporting or importing FMCG between Asia and the Gulf? Contact Saudex Global for FCL, reefer and distribution support.",
    "related": [
      "Shelf Life",
      "Halal Certification",
      "Cold Chain",
      "HoReCa",
      "Wholesale and Distribution",
      "Singapore Food Agency (SFA) Requirements"
    ]
  },
}
