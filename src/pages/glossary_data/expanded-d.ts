import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "demurrage": {
    "eyebrow": "Freight glossary",
    "title": "Demurrage and Detention: Meaning, Charges and How to Avoid Them | Saudex Global",
    "metaDescription": "Demurrage is the daily charge when a container stays at the terminal beyond free time. Learn how it is calculated, how it differs from detention and how to avoid it.",
    "summary": "Demurrage is a charge by the shipping line or terminal when a container remains inside the port terminal after the agreed free time has run out.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Demurrage?",
        "paragraphs": [
          "Demurrage compensates the carrier for the use of its container and the terminal space while cargo sits in port. Each container gets a number of free days. After the last free day, a daily charge applies, often rising in steps the longer the container stays. It is often confused with detention. Demurrage applies while the container is inside the terminal. Detention applies after the container has been taken out of the terminal and is held beyond the free time before the empty is returned."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Demurrage works",
        "paragraphs": [
          "Free time normally starts on the day the container is discharged from the vessel, though some carriers count from gate-in for exports. The days, rates and rules are set out in the carrier's tariff or your contract."
        ],
        "subsections": [
          {
            "title": "What drives demurrage",
            "bullets": [
              "Late customs clearance or missing documents",
              "Unpaid destination charges or the original B/L not yet presented",
              "Customs holds, inspections or permit delays",
              "Trucking or warehouse delays",
              "Port congestion and vessel delays that compress your window"
            ]
          },
          {
            "title": "How it is calculated",
            "paragraphs": [
              "Demurrage is usually per container per day. Charges typically increase after a first block of days. Check whether weekends and public holidays count, because in many tariffs they do."
            ]
          },
          {
            "title": "How to avoid it",
            "steps": [
              "Track the arrival date and the last free day from the arrival notice.",
              "Prepare the customs declaration and permits before arrival.",
              "Pay destination charges and obtain the delivery order early.",
              "Book trucking in advance and confirm warehouse receiving times.",
              "Ask for extra free days in contracts for routes with known delays.",
              "If delays are caused by the terminal or carrier, document them and dispute the charge."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Demurrage matters",
        "paragraphs": [
          "Demurrage can add up fast and sometimes exceeds the cost of the delay it relates to. A few days of delay on several containers can add a significant amount to landed cost. It also affects customer relationships, because charges often land on the importer or consignee and may become a dispute with the seller or forwarder. Importers should also remember that cargo cannot be delivered without payment of outstanding charges, so unpaid demurrage can hold up the next shipment."
        ]
      },
      {
        "id": "example",
        "title": "Demurrage example",
        "paragraphs": [
          "A container is discharged at Port Klang on 1 March with five free days. The last free day is 5 March. The consignee collects it on 10 March, so five chargeable days apply. If the tariff is USD 80 per day for the first block of days, the importer pays roughly USD 400, plus any detention if the empty is returned late."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Demurrage is inside the terminal; detention is outside.",
          "Know your last free day on the day you receive the arrival notice.",
          "Free time varies by carrier, port, container type and contract.",
          "Weekends and holidays often count.",
          "Evidence of terminal or carrier delay supports a dispute.",
          "Pre-clearance and early trucking are the best protection."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Who pays demurrage?",
        "answer": "Usually the consignee or importer, unless the contract with the seller or forwarder says otherwise."
      },
      {
        "question": "Can demurrage be waived?",
        "answer": "Sometimes, particularly where the delay was caused by the carrier, terminal or government hold, but it is not automatic."
      },
      {
        "question": "How is demurrage different from detention?",
        "answer": "Demurrage is for containers in the terminal; detention is for containers held outside after gate-out."
      },
      {
        "question": "What is dwell time?",
        "answer": "The total time cargo spends at a port or terminal; long dwell time is what triggers demurrage."
      }
    ],
    "related": [
      "Detention",
      "Free Time",
      "Last Free Day (LFD)",
      "Arrival Notice",
      "Delivery Order (D/O)",
      "Dwell Time"
    ]
  },
  "dwell-time": {
    "eyebrow": "Freight glossary",
    "title": "Dwell Time in Shipping: Container Dwell Time, Port Dwell Time, Causes, Costs and How to Reduce It | Saudex Global",
    "metaDescription": "Dwell time is how long cargo or a container stays at a port, terminal or warehouse. Learn the types of dwell time, how it is measured, what causes long dwell, its cost in demurrage and storage, port performance indicators and how to reduce it.",
    "summary": "Dwell time is the amount of time cargo or a container remains in a port, terminal, yard or warehouse before moving on.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Dwell Time?",
        "paragraphs": [
          "It measures how long goods sit idle. High dwell time means cargo is waiting, often because of congestion, paperwork or holds. Low dwell time suggests an efficient flow. Dwell time affects costs, supply chain speed and the performance of ports."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dwell Time works",
        "subsections": [
          {
            "title": "Types",
            "bullets": [
              "Import container dwell time: from discharge from the vessel to gate-out of the terminal.",
              "Export container dwell time: from gate-in to loading on the vessel.",
              "Cargo dwell time: how long cargo stays before clearance or delivery, including warehouse time.",
              "Vessel time in port: how long a ship stays at the berth and anchorage.",
              "Rail and truck dwell: waiting time at terminals or depots."
            ]
          },
          {
            "title": "How to measure"
          },
          {
            "title": "Dwell time = time out − time in",
            "paragraphs": [
              "Using gate and vessel event data, calculate the average, median and distribution. Many terminals and ports publish indicators, and international indices, such as the World Bank's Container Port Performance Index, measure vessel time in port."
            ]
          },
          {
            "title": "Common causes of long dwell",
            "bullets": [
              "Late or incomplete customs documents",
              "Customs inspections and holds",
              "Unpaid freight or destination charges",
              "Delays in delivery orders",
              "Shortage of trucks, chassis or rail slots",
              "Warehouse capacity or appointment delays",
              "Port or terminal congestion",
              "Missing permits or certificates"
            ]
          },
          {
            "title": "Costs of long dwell",
            "bullets": [
              "Demurrage and detention charges from carriers",
              "Storage charges from terminals or warehouses",
              "Delays to production and sales",
              "Cash tied up in goods in transit",
              "Risk of damage, theft or spoilage"
            ]
          },
          {
            "title": "Step by step: reducing dwell time",
            "steps": [
              "Prepare customs documents and permits before arrival.",
              "Submit declarations early, where allowed, and pre-clear cargo.",
              "Pay charges promptly and obtain the delivery order.",
              "Book trucking and terminal appointments in advance.",
              "Prepare the warehouse for receiving.",
              "Use pre-pull or inland clearance if useful.",
              "Track the container and monitor the last free day.",
              "Review dwell data to find recurring problems."
            ]
          },
          {
            "title": "Benchmarks",
            "paragraphs": [
              "Acceptable dwell time depends on the port, cargo type and customs processes. Compare your own dwell with the port average and with your free time. Aim to clear well before the last free day."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Ports in Singapore, Malaysia, the Gulf and India differ in clearance speed, systems and congestion. Advance filing, trusted trader programmes and efficient forwarders can shorten dwell time."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dwell Time matters",
        "paragraphs": [
          "Time in port is money. Shorter dwell reduces cost and risk and improves supply chain reliability."
        ]
      },
      {
        "id": "example",
        "title": "Dwell Time example",
        "paragraphs": [
          "A container discharges on Monday and gates out on Thursday, giving three days of dwell time. The importer used pre-clearance and booked trucking in advance to avoid longer delays."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Time cargo or containers wait in a port, terminal or yard.",
          "Long dwell triggers demurrage, detention and storage.",
          "Causes include documents, holds, charges and congestion.",
          "Pre-clearance, early payment and trucking reduce dwell.",
          "Measure and review dwell data.",
          "Compare with free time."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is dwell time?",
        "answer": "The time cargo or containers wait at a port or terminal."
      },
      {
        "question": "Why is dwell time important?",
        "answer": "It drives cost and affects supply chain speed."
      },
      {
        "question": "How is dwell time measured?",
        "answer": "Time out minus time in."
      },
      {
        "question": "What causes long dwell time?",
        "answer": "Documents, holds, unpaid charges and congestion."
      },
      {
        "question": "How can I reduce it?",
        "answer": "Prepare early, pre-clear and plan trucking."
      }
    ],
    "related": [
      "Demurrage",
      "Detention",
      "Free Time",
      "Port Congestion",
      "Gate-In and Gate-Out",
      "Pre-Pull"
    ],
    "cta": "Want faster clearance and lower demurrage on your imports? Contact Saudex Global."
  },
  "deconsolidation": {
    "eyebrow": "Freight glossary",
    "title": "Deconsolidation (Devanning) in LCL Shipping: Process, CFS Charges, Cargo Release and Common Delays | Saudex Global",
    "metaDescription": "Deconsolidation is the breaking down of a consolidated LCL shipment into individual consignments at destination. Learn how it works at the CFS, the charges, cargo release steps, typical delays, how it differs from consolidation and how to prepare as a consignee.",
    "summary": "Deconsolidation is the process of unpacking a consolidated shipment and separating it into individual consignments for each consignee.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Deconsolidation?",
        "paragraphs": [
          "When several shippers' cargo is combined in one container (consolidation), it must be separated at the destination. This happens at a container freight station (CFS) or warehouse, in a process also called devanning or stripping. Each consignee then receives and clears only its own cargo."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Deconsolidation works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The container is discharged from the vessel and released from the terminal to the CFS, often under a customs transfer procedure.",
              "The CFS opens the container, usually under customs supervision where required.",
              "Cargo is unloaded, counted and sorted by house bill of lading and marks.",
              "Damage, shortages and discrepancies are noted.",
              "Each consignee pays local charges and clears customs.",
              "Cargo is released against a delivery order and collected."
            ]
          },
          {
            "title": "Documents involved",
            "bullets": [
              "Master bill of lading: for the container, held by the forwarder's agent.",
              "House bills of lading: one for each consignee.",
              "Cargo manifest and delivery orders",
              "Customs declarations for each consignee"
            ]
          },
          {
            "title": "Charges",
            "bullets": [
              "CFS or deconsolidation charges: per cubic metre, tonne or shipment",
              "Destination handling and documentation fees",
              "Delivery order fee",
              "Storage charges after free time at the CFS",
              "Trucking to the final destination"
            ]
          },
          {
            "title": "Typical delays",
            "bullets": [
              "Late arrival of the master B/L or release",
              "Customs holds on one consignee's cargo",
              "CFS congestion and limited appointment slots",
              "Missing or unpaid charges",
              "Marks and numbers that do not match documents",
              "Shortages or damage that need inspection CFS free time is often shorter than container free time, so move quickly."
            ]
          },
          {
            "title": "Step by step: preparing as a consignee",
            "steps": [
              "Check the arrival notice and house B/L details.",
              "Prepare customs documents and permits.",
              "Pay destination charges and obtain the delivery order.",
              "Book trucking and warehouse receiving.",
              "Inspect cargo on collection, and note any exceptions.",
              "Remove cargo before CFS storage charges accumulate."
            ]
          },
          {
            "title": "Consolidation vs deconsolidation",
            "bullets": [
              "Consolidation: combining cargo at origin into one container.",
              "Deconsolidation: separating cargo at destination."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "LCL cargo from Singapore, Malaysia, China and India to the Gulf, Africa and Europe is deconsolidated at CFS facilities near the port of arrival. Local practices and charges vary, so ask your forwarder for a breakdown."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Deconsolidation matters",
        "paragraphs": [
          "It is a key step in LCL and groupage services. Delays can affect many consignees at once, and charges at the CFS can add up."
        ]
      },
      {
        "id": "example",
        "title": "Deconsolidation example",
        "paragraphs": [
          "A container with cargo for five consignees is moved to a CFS. Staff unload and sort the cargo by house B/L. Each consignee pays its charges, clears customs and collects its goods."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Separating a consolidated shipment into individual consignments.",
          "Done at a CFS or warehouse.",
          "Uses house bills of lading and manifests.",
          "Charges at the CFS apply.",
          "Delays affect several consignees.",
          "Act quickly to avoid storage charges."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is deconsolidation?",
        "answer": "Breaking down a consolidated container into separate consignments."
      },
      {
        "question": "What is devanning?",
        "answer": "Another term for unloading a container."
      },
      {
        "question": "Who pays deconsolidation charges?",
        "answer": "Usually the consignee, depending on terms."
      },
      {
        "question": "Why does LCL take longer?",
        "answer": "Because of consolidation and deconsolidation steps."
      },
      {
        "question": "Can I avoid it?",
        "answer": "By shipping FCL instead of LCL."
      }
    ],
    "related": [
      "Consolidation",
      "LCL (Less than Container Load)",
      "Container Freight Station (CFS)",
      "House Bill of Lading (HBL)",
      "Groupage",
      "Handling Charges"
    ],
    "cta": "Shipping LCL to the Gulf, India or Africa and want clear destination handling and deconsolidation costs? Contact Saudex Global."
  },
  "documentation-fee": {
    "eyebrow": "Freight glossary",
    "title": "Documentation Fee in Shipping: B/L Fee, AWB Fee, Telex Release and Amendment Charges Explained | Saudex Global",
    "metaDescription": "A documentation fee is a charge for preparing and processing shipping documents. Learn what it covers, typical related fees such as bill of lading, telex release and amendments, who pays at origin and destination, and how to avoid extra charges.",
    "summary": "A documentation fee is a charge by a carrier or forwarder for preparing and processing shipping documents.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Documentation Fee?",
        "paragraphs": [
          "It covers the cost of issuing transport documents such as the bill of lading or air waybill, preparing manifests, filing data and handling related paperwork. It is usually a fixed fee per shipment or per document and may be charged at origin, at destination or both."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Documentation Fee works",
        "subsections": [
          {
            "title": "What it may cover",
            "bullets": [
              "Issuing the bill of lading, sea waybill or air waybill",
              "Manifest preparation and filing",
              "Data entry and checking of shipping instructions",
              "Release of cargo and delivery order issuance",
              "Handling of originals and courier of documents, where included"
            ]
          },
          {
            "title": "Related fees you may see",
            "bullets": [
              "Bill of lading fee or B/L issuance fee",
              "Telex release or surrender fee",
              "Amendment fee for changes to the bill of lading after issue",
              "Manifest filing fee, such as for advance cargo information filings",
              "Delivery order fee at destination",
              "Courier fee for sending originals",
              "Cargo release or \"release fee\" Who pays?"
            ],
            "paragraphs": [
              "It depends on the Incoterms and freight terms. Often the shipper pays origin documentation fees and the consignee pays destination fees. Check which charges are included in the quote."
            ]
          },
          {
            "title": "Step by step: managing documentation fees",
            "steps": [
              "Ask what documentation and related fees are included in the quote.",
              "Provide accurate shipping instructions to avoid amendments.",
              "Request telex release or sea waybill at booking if needed, so fees are known.",
              "Review the draft B/L carefully before approval.",
              "Check destination fees with the consignee.",
              "Compare fees across quotes."
            ]
          },
          {
            "title": "How to avoid extra charges",
            "bullets": [
              "Submit complete and accurate shipping instructions before the cut-off.",
              "Avoid changes after the B/L is issued.",
              "Ask for a clear list of fees at origin and destination.",
              "Combine shipments where possible to reduce the number of documents.",
              "Use electronic documents when accepted, which may reduce courier cost."
            ]
          },
          {
            "title": "Common issues",
            "bullets": [
              "Fees that are not shown in the base quote",
              "Multiple fees for similar services",
              "High amendment charges for late changes",
              "Fees at destination that the consignee is not expecting"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Documentation fees differ by carrier, port and country. In some markets, additional government or system fees apply for filing electronic manifests and customs data, so ask your forwarder for the full list."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Documentation Fee matters",
        "paragraphs": [
          "It is a small but frequent cost. Hidden or duplicated fees can add up, and errors that cause amendments can be expensive."
        ]
      },
      {
        "id": "example",
        "title": "Documentation Fee example",
        "paragraphs": [
          "A quote shows a documentation fee per bill of lading at origin and another at destination, plus a telex release fee. The shipper asks for a clear list before booking."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Fee for preparing and processing shipping documents.",
          "Often charged at both origin and destination.",
          "Related fees include telex release and amendments.",
          "Accurate instructions avoid amendment charges.",
          "Ask for a full list of fees.",
          "Compare across quotes."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a documentation fee?",
        "answer": "A charge for preparing and processing shipping documents."
      },
      {
        "question": "Is it charged per shipment?",
        "answer": "Usually per bill of lading or shipment."
      },
      {
        "question": "What is an amendment fee?",
        "answer": "A charge for changing a B/L after issue."
      },
      {
        "question": "Can I avoid documentation fees?",
        "answer": "Not entirely, but you can avoid extra ones by being accurate."
      },
      {
        "question": "Who pays at destination?",
        "answer": "Usually the consignee, depending on terms."
      }
    ],
    "related": [
      "Bill of Lading (B/L)",
      "Telex Release",
      "Shipping Instructions (SI)",
      "Handling Charges",
      "Delivery Order (D/O)",
      "Freight Quote"
    ],
    "cta": "Want transparent documentation and release fees on every shipment? Contact Saudex Global."
  },
  "dead-freight": {
    "eyebrow": "Freight glossary",
    "title": "Dead Freight: Meaning, How It Is Calculated, Dead Freight in Charter Parties and Container Booking Cancellation Charges | Saudex Global",
    "metaDescription": "Dead freight is the freight a shipper pays for cargo space that was booked or chartered but not used. Learn how dead freight is calculated, how it appears in voyage charters and contracts of affreightment, how it differs from container no-show fees and how to avoid it.",
    "summary": "Dead freight is the freight a shipper or charterer must pay for cargo space that was booked or chartered but not used.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Dead Freight?",
        "paragraphs": [
          "When a shipper reserves space on a vessel but ships less cargo than agreed, the carrier loses income for the unused space. Dead freight compensates the carrier for that loss. The term is most used in bulk and charter shipping, where a vessel is hired for a specific quantity of cargo."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dead Freight works",
        "subsections": [
          {
            "title": "In voyage charters and contracts of affreightment",
            "paragraphs": [
              "The charterer agrees to load a specified quantity of cargo. If less is loaded, the shipowner can claim dead freight on the shortfall. The charter party sets out the quantity, the freight rate and the rules for dead freight."
            ]
          },
          {
            "title": "How dead freight is calculated",
            "paragraphs": [
              "Dead freight = (agreed quantity − quantity loaded) × freight rate − expenses saved by the owner Expenses saved can include costs that the owner did not incur because less cargo was loaded, such as cargo handling or port costs that depend on quantity. The exact calculation follows the charter party terms and applicable law."
            ]
          }
        ]
      },
      {
        "id": "example",
        "title": "Worked example",
        "paragraphs": [
          "A charterer agrees to load 10,000 tonnes at a freight rate of USD 20 per tonne. It loads only 8,000 tonnes."
        ],
        "bullets": [
          "Shortfall: 2,000 tonnes",
          "Freight on shortfall: 2,000 × USD 20 = USD 40,000",
          "If the owner saved USD 5,000 in expenses, dead freight is USD 35,000"
        ],
        "subsections": [
          {
            "title": "In container shipping",
            "paragraphs": [
              "Container bookings do not usually use the term dead freight. Instead, carriers may charge cancellation, no-show or \"dead cargo\" fees if you cancel late or fail to deliver the container. The booking terms or tariff set out the amounts and conditions."
            ]
          },
          {
            "title": "How to avoid dead freight and cancellation fees",
            "steps": [
              "Book only the space you are sure to use.",
              "Confirm cargo readiness before booking.",
              "Cancel early and in writing if plans change.",
              "Check the cancellation and no-show terms in your contract or tariff.",
              "Negotiate flexibility on quantity tolerances, such as a percentage more or less.",
              "Communicate with the carrier or forwarder as soon as delays are known.",
              "Use reliable suppliers and check production schedules."
            ]
          },
          {
            "title": "Common causes",
            "bullets": [
              "Production delays",
              "Quality problems or inspections that hold cargo",
              "Documents or permits not ready",
              "Financing or payment problems",
              "Cancellation of the sales contract"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Dead freight issues arise in bulk shipments of commodities from and to the Gulf, India, Southeast Asia and elsewhere, and in container trades through no-show fees. Always read the charter party or booking terms before committing."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dead Freight matters",
        "paragraphs": [
          "It can create significant unexpected costs. Clear contract terms and good planning reduce the risk."
        ]
      },
      {
        "id": "example",
        "title": "Dead Freight example",
        "paragraphs": [
          "A charterer books a vessel for 10,000 tonnes but loads only 8,000. The shipowner claims dead freight on the 2,000-tonne shortfall under the charter party."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Freight payable for booked but unused space.",
          "Mostly used in charters and bulk shipping.",
          "Calculated on the shortfall, minus saved expenses.",
          "Container trades use cancellation or no-show fees.",
          "Cancel early and check terms.",
          "Negotiate quantity tolerances."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is dead freight?",
        "answer": "Freight paid for cargo space that was not used."
      },
      {
        "question": "How is dead freight calculated?",
        "answer": "Shortfall quantity times the freight rate, less expenses saved."
      },
      {
        "question": "Does dead freight apply to containers?",
        "answer": "The term is rare; no-show and cancellation fees apply instead."
      },
      {
        "question": "How can I avoid it?",
        "answer": "Book only what you will use and cancel early."
      },
      {
        "question": "Is dead freight negotiable?",
        "answer": "It follows the contract, but disputes can be negotiated."
      }
    ],
    "related": [
      "Bulk Cargo",
      "Laytime",
      "Booking Confirmation",
      "Shut Out",
      "Surcharge",
      "Freight Rate"
    ],
    "cta": "Need flexible booking and clear cancellation terms for your shipments? Contact Saudex Global."
  },
  "distributor": {
    "eyebrow": "Freight glossary",
    "title": "Distributor in International Trade: Role, Distribution Agreement Clauses, Exclusive vs Non-Exclusive and How to Choose One | Saudex Global",
    "metaDescription": "A distributor buys goods from a supplier and resells them in a territory. Learn how distributors work, distribution agreement clauses, exclusive vs non-exclusive distribution, targets, pricing, logistics and how to choose and manage a distributor.",
    "summary": "A distributor is a company that buys goods from a manufacturer or supplier and resells them, usually within a defined territory.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Distributor?",
        "paragraphs": [
          "Distributors take ownership of goods, hold stock, sell to retailers or customers and often provide after-sales service. They operate under a distribution agreement that sets territory, pricing, targets and exclusivity. Manufacturers use distributors to reach markets without building their own sales and logistics networks."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Distributor works",
        "subsections": [
          {
            "title": "Typical functions",
            "bullets": [
              "Buying goods and taking title and risk",
              "Importing, customs clearance and local compliance",
              "Warehousing and inventory management",
              "Marketing, selling and customer support",
              "Credit to customers and collection of payment",
              "After-sales service and returns"
            ]
          },
          {
            "title": "Exclusive vs non-exclusive",
            "bullets": [
              "Exclusive distributor: the only distributor in a territory. This motivates investment but limits flexibility.",
              "Non-exclusive distributor: the supplier may appoint others.",
              "Selective distribution: the supplier appoints distributors who meet specific criteria."
            ],
            "paragraphs": [
              "Exclusivity is often tied to minimum purchase or sales targets."
            ]
          },
          {
            "title": "Key clauses in a distribution agreement",
            "bullets": [
              "Territory and products",
              "Exclusivity and non-compete terms",
              "Minimum purchase or sales targets",
              "Pricing and discounts: including resale price rules, which can be restricted by competition law",
              "Payment terms and credit limits",
              "Marketing and brand use",
              "Stock levels and order process",
              "Service, warranty and returns",
              "Intellectual property and confidentiality",
              "Term, renewal and termination",
              "Governing law and dispute resolution",
              "Compliance: sanctions, anti-bribery and product regulations"
            ]
          },
          {
            "title": "Step by step: finding and appointing a distributor",
            "steps": [
              "Define your target market, product positioning and requirements.",
              "Research and shortlist candidates through trade shows, referrals and industry contacts.",
              "Check financial strength, experience, customer base and reputation.",
              "Visit the distributor, or arrange a video meeting and references.",
              "Negotiate a written distribution agreement.",
              "Provide training, marketing materials and support.",
              "Set up logistics, including Incoterms, payment and documentation.",
              "Review performance and adjust."
            ]
          },
          {
            "title": "Logistics for distributors",
            "paragraphs": [
              "Reliable freight, customs clearance and warehousing are crucial. Terms such as FOB, FCA, CIF or DAP shift responsibilities between supplier and distributor. Clear arrangements for documents, certificates and permits help avoid delays."
            ]
          },
          {
            "title": "Legal considerations",
            "paragraphs": [
              "Some countries regulate distribution relationships, including termination and compensation. Competition law may limit exclusivity and resale price restrictions. Get legal advice, particularly for exclusive arrangements."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Distributors play a central role in Gulf, Indian and Southeast Asian markets, where local networks, language and relationships are important. Many importers also act as distributors, so check whether they have the registrations and capabilities you need."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Distributor matters",
        "paragraphs": [
          "A strong distributor can scale sales quickly. A weak one can damage your brand and block your market access. Careful selection, clear agreements and good logistics are the foundation."
        ]
      },
      {
        "id": "example",
        "title": "Distributor example",
        "paragraphs": [
          "A supplier in Asia appoints a distributor in the Gulf. The distributor buys on FOB terms, imports, stores and sells to retailers, and provides after-sales support."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Buys and resells goods, taking title and risk.",
          "Operates under a distribution agreement.",
          "Exclusivity needs targets and clear terms.",
          "Check legal and competition rules.",
          "Plan logistics, documentation and payment.",
          "Monitor performance and relationships."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a distributor?",
        "answer": "A company that buys goods and resells them in a territory."
      },
      {
        "question": "Distributor vs agent?",
        "answer": "A distributor owns the goods; an agent earns commission."
      },
      {
        "question": "Should I give exclusivity?",
        "answer": "Only with targets and exit rights."
      },
      {
        "question": "How do I find a distributor abroad?",
        "answer": "Trade fairs, networks and referrals, followed by checks."
      },
      {
        "question": "What documents do I need to supply?",
        "answer": "Commercial invoices, packing lists and any certificates the market requires."
      }
    ],
    "related": [
      "Agent",
      "Wholesale and Distribution",
      "Minimum Order Quantity (MOQ)",
      "Private Label",
      "Importer",
      "Incoterms"
    ],
    "cta": "Supporting distributors in the Gulf, India or Southeast Asia with reliable shipping? Contact Saudex Global."
  },
  "declaring-agent-da": {
    "eyebrow": "Freight glossary",
    "title": "Declaring Agent (DA) in Singapore: Role, TradeNet Permits, Responsibilities, Liability and How to Choose One | Saudex Global",
    "metaDescription": "A declaring agent submits customs declarations and permit applications for traders in Singapore through TradeNet. Learn what a DA does, the information you must provide, who is liable for errors, how to appoint one and how to avoid permit mistakes.",
    "summary": "A declaring agent (DA) is a party that submits customs declarations and permit applications on behalf of a trader, such as through Singapore's TradeNet.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Declaring Agent?",
        "paragraphs": [
          "In Singapore, most traders use a declaring agent, often a freight forwarder or customs broker, to apply for customs permits. The agent prepares and submits permits using information from the trader and the supplier. The permit shows the goods, value, classification, origin and parties, and it records duty and GST."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Declaring Agent works",
        "subsections": [
          {
            "title": "What a declaring agent does",
            "bullets": [
              "Prepares import, export and transhipment permit applications",
              "Classifies goods and checks required permits from other agencies",
              "Calculates GST and any duty",
              "Submits the application in TradeNet",
              "Responds to queries from Singapore Customs and other agencies",
              "Arranges payment of duty and GST, if instructed",
              "Keeps records, as required"
            ]
          },
          {
            "title": "What you must provide",
            "bullets": [
              "Commercial invoice and packing list",
              "Transport documents such as a bill of lading or air waybill",
              "Details of the importer or exporter, including company registration number",
              "HS code, if known, and a clear description of goods",
              "Value, currency and Incoterms",
              "Origin of goods",
              "Control permits or licences for regulated goods",
              "Instructions on GST schemes, if applicable"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Appoint a declaring agent and sign terms of service or a letter of authority.",
              "Send complete and accurate shipping documents.",
              "The agent prepares the permit and may ask you to confirm details.",
              "The permit is submitted and approved.",
              "Duty and GST are paid, or deferred under approved schemes.",
              "The goods are released.",
              "Keep a copy of the permit and supporting documents."
            ]
          },
          {
            "title": "Responsibility and liability",
            "paragraphs": [
              "The trader is responsible for the accuracy of the information it provides. The declaring agent is responsible for the accuracy of what it submits. Both can face consequences for incorrect declarations, so check permit details and keep records. Be clear in your agreement about who is responsible for what."
            ]
          },
          {
            "title": "How to choose a declaring agent",
            "bullets": [
              "Experience with your type of goods",
              "Understanding of GST schemes and controlled goods",
              "Responsiveness and clear communication",
              "Transparent fees",
              "Systems for accurate data and record keeping",
              "References and reputation"
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Incorrect HS codes or values",
              "Missing control permits",
              "Wrong importer details or UEN",
              "Late submission, causing delays and storage charges",
              "Misuse of GST schemes"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Malaysia uses licensed customs agents for K forms, India uses customs brokers for bills of entry and shipping bills, and Gulf countries use clearing agents. If you trade in several countries, work with partners who understand each system."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Declaring Agent matters",
        "paragraphs": [
          "Accurate permits are essential for clearance and compliance in Singapore. A skilled agent saves time and reduces risk, but you still need to provide correct information."
        ]
      },
      {
        "id": "example",
        "title": "Declaring Agent example",
        "paragraphs": [
          "A trader sends invoices and transport documents to its declaring agent. The agent submits an import permit through TradeNet, pays GST on behalf of the trader and obtains approval for release."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Submits permits for traders through TradeNet.",
          "Traders must provide accurate information.",
          "Both trader and agent can be responsible for errors.",
          "Choose experienced, transparent agents.",
          "Keep copies of permits and documents.",
          "Check GST scheme and control permit requirements."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a declaring agent?",
        "answer": "A party that files customs permits for traders in Singapore."
      },
      {
        "question": "Do I need one?",
        "answer": "Most traders use one, but traders can also declare for themselves with the right set-up."
      },
      {
        "question": "Who is liable for errors?",
        "answer": "Both parties can be, depending on the circumstances."
      },
      {
        "question": "What does a declaring agent need from me?",
        "answer": "Invoices, transport documents and accurate trader details."
      },
      {
        "question": "Is a declaring agent the same as a customs broker?",
        "answer": "The roles overlap; terminology varies by country."
      }
    ],
    "related": [
      "TradeNet",
      "Customs Permit (Singapore)",
      "Customs Broker",
      "Singapore Customs",
      "GST on Imports (Singapore)",
      "Importer"
    ],
    "cta": "Need permits and clearance support for shipments to or from Singapore? Contact Saudex Global."
  },
  "dutiable-goods-singapore": {
    "eyebrow": "Freight glossary",
    "title": "Dutiable Goods in Singapore: Which Goods Pay Customs Duty, GST on Top and Licensed Warehouse Rules | Saudex Global",
    "metaDescription": "Singapore is a free port where most goods are duty-free, but a few categories are dutiable. Learn which goods pay customs duty (liquor, tobacco, motor vehicles and petroleum products), how GST applies, permits and warehouse options.",
    "summary": "Dutiable goods in Singapore are the limited categories of goods on which customs duty is payable.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Dutiable Goods in Singapore?",
        "paragraphs": [
          "Singapore is a free port, and most goods enter without customs duty. The main categories of dutiable goods are intoxicating liquors, tobacco products, motor vehicles and certain petroleum products. Goods subject to duty must be declared accurately, and duty is paid on import or when released from a licensed warehouse."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dutiable Goods work in Singapore",
        "subsections": [
          {
            "title": "Main categories",
            "bullets": [
              "Intoxicating liquors: such as beer, wine and spirits.",
              "Tobacco products: such as cigarettes and cigars.",
              "Motor vehicles: including cars and motorcycles, subject to additional vehicle quota and registration requirements.",
              "Petroleum products: such as petrol and certain fuels."
            ],
            "paragraphs": [
              "Rates and details are set by Singapore Customs and can change, so check the current duty rates."
            ]
          },
          {
            "title": "GST and other requirements",
            "bullets": [
              "GST: generally applies on imports at the prevailing rate, calculated on the value plus duty.",
              "Permits: most imports need a customs permit through TradeNet.",
              "Licences: importing, storing or selling dutiable goods may require licences or approvals.",
              "Health and safety rules: extra controls apply to tobacco and other regulated goods, including packaging and health warning requirements."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Confirm that your goods are dutiable and check the current rates.",
              "Check licences and approvals needed for import, storage or sale.",
              "Classify the goods and prepare the permit application.",
              "A declaring agent submits the permit through TradeNet.",
              "Duty and GST are paid on import, or goods go to a licensed warehouse to defer payment.",
              "Goods are released and delivered.",
              "Keep records for audit."
            ]
          },
          {
            "title": "Licensed warehouses",
            "paragraphs": [
              "Dutiable goods can be stored in licensed warehouses under duty suspension. Duty is paid when goods are released for local consumption, and goods for re-export can leave without Singapore duty. This is useful for trading and distribution."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Misclassifying goods or understating quantities and strengths",
              "Not obtaining required licences or approvals",
              "Forgetting GST on top of duty",
              "Poor stock records in warehouses",
              "Importing dutiable goods in personal luggage beyond allowances"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Singapore's duty regime is narrow, but compliance requirements are strict. Re-exporting dutiable goods to other markets triggers the import duties and rules of the destination country."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dutiable Goods matter",
        "paragraphs": [
          "Even in a free port, duty on these goods can be significant, and penalties for evasion are severe. Understanding the categories helps you plan costs and compliance."
        ]
      },
      {
        "id": "example",
        "title": "Dutiable Goods example",
        "paragraphs": [
          "An importer brings in wine to Singapore. It declares the goods through TradeNet, pays customs duty and GST, and stores part of the shipment under duty suspension in a licensed warehouse."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Singapore is a free port, with duty on few categories.",
          "Dutiable goods are liquor, tobacco, motor vehicles and petroleum products.",
          "GST applies on top.",
          "Permits and licences are required.",
          "Licensed warehouses defer duty.",
          "Check current rates with Singapore Customs."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Which goods are dutiable in Singapore?",
        "answer": "Mainly liquor, tobacco, motor vehicles and certain petroleum products."
      },
      {
        "question": "Is everything else duty-free?",
        "answer": "Most other goods are, but GST usually applies."
      },
      {
        "question": "Can I store dutiable goods without paying duty?",
        "answer": "In a licensed warehouse, yes."
      },
      {
        "question": "Do I need a permit?",
        "answer": "Yes, through TradeNet, with any required licences."
      },
      {
        "question": "Where can I check rates?",
        "answer": "On Singapore Customs' website."
      }
    ],
    "related": [
      "Excise Duty",
      "Free Port (Singapore)",
      "GST on Imports (Singapore)",
      "TradeNet",
      "Singapore Customs",
      "Bonded Warehouse"
    ],
    "cta": "Importing into or re-exporting from Singapore? Contact Saudex Global for permits, licensed storage and routing."
  },
  "drayage": {
    "eyebrow": "Freight glossary",
    "title": "Drayage: Meaning, How Container Drayage Works, Costs, Chassis and Per Diem Charges | Saudex Global",
    "metaDescription": "Drayage is the short-distance trucking of containers between ports, rail yards and warehouses. Learn how drayage works, the typical charges such as chassis and waiting time, appointment systems and how to avoid delays and detention.",
    "summary": "Drayage is the short-distance trucking of containers between a port or rail terminal and a nearby warehouse, depot or customer.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Drayage?",
        "paragraphs": [
          "Drayage covers the \"first mile\" and \"last mile\" of container shipping. A drayage truck collects a container from the terminal after import clearance and delivers it to the consignee, or collects an export container from the shipper and takes it to the port. The term is widely used in North America and increasingly elsewhere."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Drayage works",
        "subsections": [
          {
            "title": "Step by step: import drayage",
            "steps": [
              "The consignee obtains the delivery order and customs release.",
              "The trucker books a terminal appointment, where required.",
              "The truck collects the container, usually on a chassis.",
              "The container is delivered to the warehouse and unloaded.",
              "The empty container is returned to the carrier's designated depot or terminal."
            ]
          },
          {
            "title": "Step by step: export drayage",
            "steps": [
              "The trucker collects an empty container from the depot.",
              "The container is delivered to the shipper to be loaded and sealed.",
              "The loaded container is delivered to the port terminal before the cargo cut-off."
            ]
          },
          {
            "title": "Typical charges",
            "bullets": [
              "Base drayage rate, by distance",
              "Fuel surcharge",
              "Chassis charges, daily or per move",
              "Terminal or gate fees",
              "Waiting time or detention of the truck",
              "Overweight or permit charges, where relevant",
              "Pre-pull and storage in a yard, if used",
              "Demurrage and per diem (detention) from the carrier, if the container is late"
            ]
          },
          {
            "title": "Why drayage causes delay",
            "bullets": [
              "Terminal congestion and appointment shortages",
              "Chassis shortages",
              "Late customs release or unpaid charges",
              "Warehouse delays in unloading",
              "Driver availability"
            ]
          },
          {
            "title": "How to avoid problems",
            "steps": [
              "Pre-book trucking before the container arrives.",
              "Confirm the delivery order, release and terminal requirements.",
              "Prepare the warehouse for receiving, including unloading equipment and staff.",
              "Return empties promptly.",
              "Consider pre-pull if the terminal is congested."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Drayage conditions vary by port, including Singapore, Port Klang, Jebel Ali, Jeddah, Nhava Sheva and major US and European ports. Local rules on truck permits, weight limits and operating hours apply. Cross-border trucking, such as between Singapore and Malaysia, involves customs formalities in addition to port drayage."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Drayage matters",
        "paragraphs": [
          "Drayage is a small part of the journey but a large source of delay and cost. Planning avoids demurrage and detention."
        ]
      },
      {
        "id": "example",
        "title": "Drayage example",
        "paragraphs": [
          "A trucker collects an import container at the terminal using the delivery order, delivers it to a warehouse, and returns the empty to the depot the next day."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Short-haul container trucking at ports.",
          "Includes chassis and terminal charges.",
          "Delays lead to demurrage and detention.",
          "Pre-book trucks and terminal slots.",
          "Prepare warehouses and return empties on time.",
          "Related to inland haulage and pre-pull."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is drayage?",
        "answer": "Short-distance container trucking at or near ports."
      },
      {
        "question": "Is drayage the same as haulage?",
        "answer": "They overlap; drayage usually refers to port moves."
      },
      {
        "question": "What is a chassis?",
        "answer": "The wheeled frame that carries a container."
      },
      {
        "question": "How can I reduce drayage cost?",
        "answer": "Plan ahead, avoid waiting time and return empties quickly."
      },
      {
        "question": "Is drayage included in freight rates?",
        "answer": "Not always; check the quote."
      }
    ],
    "related": [
      "Haulage",
      "Inland Haulage",
      "Pre-Pull",
      "Chassis",
      "Pickup and Delivery (P&D)",
      "Detention"
    ],
    "cta": "Want reliable port trucking and delivery in Singapore, Malaysia or the Gulf? Contact Saudex Global."
  },
  "delivered-at-place-dap": {
    "eyebrow": "Freight glossary",
    "title": "DAP Incoterm (Delivered at Place): Meaning, Responsibilities, Risk and DAP vs DDP | Saudex Global",
    "metaDescription": "DAP is an Incoterms 2020 rule where the seller delivers goods to a named place, ready for unloading, with the buyer handling import clearance. Learn who pays what, where risk passes and how DAP differs from DDP and DPU.",
    "summary": "Delivered at Place (DAP) is an Incoterms rule under which the seller delivers goods to a named place of destination, ready for unloading, with the buyer responsible for import clearance, duties and taxes.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Delivered at Place (DAP)?",
        "paragraphs": [
          "DAP can be used for any mode of transport. The seller arranges and pays for carriage to the named place and bears the risk until the goods arrive there, ready for unloading from the arriving vehicle. The buyer unloads, clears import and pays duties and taxes."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Delivered at Place (DAP) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: arranges transport, clears export, delivers to the named place and bears the risk until then.",
              "Buyer: unloads the goods, clears import, and pays duties and taxes."
            ]
          },
          {
            "title": "Where risk passes",
            "paragraphs": [
              "Risk passes when the goods are placed at the buyer's disposal at the named place of destination, ready for unloading. The place could be the buyer's warehouse, a terminal or another agreed location. Be precise about the address."
            ]
          },
          {
            "title": "Insurance",
            "paragraphs": [
              "The seller has no obligation to insure for the buyer's benefit under DAP, but it should insure its own risk during transit."
            ]
          },
          {
            "title": "DAP vs DDP vs DPU",
            "bullets": [
              "DAP: delivered, not unloaded; buyer clears import.",
              "DPU: delivered and unloaded by the seller; buyer clears import.",
              "DDP: delivered, not unloaded; seller clears import and pays duties."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Agree the named place and Incoterms in the contract.",
              "The seller books transport to the destination and clears export.",
              "The goods travel and arrive at the named place.",
              "The buyer's import clearance is completed before or at arrival, with the seller providing documents.",
              "The buyer unloads and receives the goods."
            ]
          },
          {
            "title": "Practical issues",
            "bullets": [
              "Make sure the buyer is ready to clear import, especially permits and customs registration.",
              "Make sure the seller's carrier can reach the named place.",
              "Agree who pays for waiting time and demurrage.",
              "Clarify whether local delivery and terminal charges at destination are included."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "DAP is common for sales into the Gulf, India, Southeast Asia and Europe where the buyer prefers to control import clearance but wants the seller to manage freight. Charges at destination, such as terminal handling, may be treated differently depending on the contract, so state them."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Delivered at Place (DAP) matters",
        "paragraphs": [
          "It gives the buyer a delivered price and simplifies freight, while keeping duties and compliance in the buyer's hands. It carries more risk and cost for the seller than FCA or FOB."
        ]
      },
      {
        "id": "example",
        "title": "Delivered at Place (DAP) example",
        "paragraphs": [
          "A seller ships goods to a buyer's warehouse in Dubai on DAP terms. The seller pays freight to Dubai and delivers the goods to the warehouse. The buyer unloads, and clears import."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Seller delivers to the named place, ready for unloading.",
          "Buyer unloads and clears import.",
          "Risk passes at the named place.",
          "Any mode of transport.",
          "Different from DDP and DPU.",
          "Be precise about the place and destination charges."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does DAP mean?",
        "answer": "Delivered at Place."
      },
      {
        "question": "Who pays import duty under DAP?",
        "answer": "The buyer."
      },
      {
        "question": "What is the difference between DAP and DDP?",
        "answer": "In DDP the seller clears import and pays duty."
      },
      {
        "question": "Does DAP include unloading?",
        "answer": "No. Unloading is the buyer's responsibility."
      },
      {
        "question": "Does the seller have to insure under DAP?",
        "answer": "Not for the buyer's benefit."
      }
    ],
    "related": [
      "Incoterms",
      "Delivered Duty Paid (DDP)",
      "Delivered at Place Unloaded (DPU)",
      "Risk Transfer",
      "Landed Cost",
      "Door-to-Door"
    ],
    "cta": "Selling or buying on DAP terms to or from the Gulf or Asia? Contact Saudex Global for freight and delivery support."
  },
  "delivered-at-place-unloaded-dpu": {
    "eyebrow": "Freight glossary",
    "title": "DPU Incoterm (Delivered at Place Unloaded): Meaning, Responsibilities and DPU vs DAP vs DAT | Saudex Global",
    "metaDescription": "DPU is an Incoterms 2020 rule where the seller delivers goods unloaded at a named place. Learn who pays what, where risk passes, how DPU replaced DAT and how it differs from DAP.",
    "summary": "Delivered at Place Unloaded (DPU) is an Incoterms rule under which the seller delivers goods unloaded from the arriving means of transport at a named place of destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Delivered at Place Unloaded (DPU)?",
        "paragraphs": [
          "DPU replaced DAT (Delivered at Terminal) in Incoterms 2020. Unlike DAT, the named place can be any place, not just a terminal. DPU is the only Incoterm where the seller is responsible for unloading at the destination. The buyer clears import and pays duties and taxes."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Delivered at Place Unloaded (DPU) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: arranges transport, clears export, delivers and unloads at the named place and bears the risk until then.",
              "Buyer: clears import, pays duties and taxes and takes the goods after unloading."
            ]
          },
          {
            "title": "Where risk passes",
            "paragraphs": [
              "Risk passes when the goods are unloaded and placed at the buyer's disposal at the named place."
            ]
          },
          {
            "title": "When DPU is suitable",
            "bullets": [
              "The seller can arrange unloading at the destination, for example it has equipment or an agent there.",
              "The place is a terminal, depot or warehouse with facilities.",
              "The goods are large or heavy and need special equipment to unload, and the seller is better placed to arrange it."
            ]
          },
          {
            "title": "Practical checks",
            "bullets": [
              "Confirm that the seller can unload at the named place, including access, equipment and staff.",
              "Agree who pays unloading charges and waiting time.",
              "Make sure import clearance is ready, because the buyer is responsible.",
              "Be precise about the place and whether it includes terminal charges."
            ]
          },
          {
            "title": "DPU vs DAP vs DDP",
            "bullets": [
              "DPU: seller unloads; buyer clears import.",
              "DAP: seller does not unload; buyer clears import.",
              "DDP: seller does not unload; seller clears import and pays duties."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "DPU is used for deliveries to terminals and project sites, including in the Gulf, Southeast Asia and South Asia, where unloading may be complex. Because it is less familiar than FOB or CIF, state its meaning clearly in contracts."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Delivered at Place Unloaded (DPU) matters",
        "paragraphs": [
          "It is useful where the seller is best positioned to manage unloading. It increases the seller's risk and cost compared with DAP, so price should reflect it."
        ]
      },
      {
        "id": "example",
        "title": "Delivered at Place Unloaded (DPU) example",
        "paragraphs": [
          "A seller delivers machinery to a buyer's site on DPU terms. The seller's team unloads it using a crane, and the buyer clears import and takes responsibility from that point."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Seller delivers and unloads at the named place.",
          "Replaced DAT in Incoterms 2020.",
          "Any place, not just a terminal.",
          "Buyer clears import.",
          "Risk passes after unloading.",
          "Check unloading capability and costs."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does DPU mean?",
        "answer": "Delivered at Place Unloaded."
      },
      {
        "question": "Is DPU the same as DAT?",
        "answer": "It replaces DAT and allows any named place."
      },
      {
        "question": "Who unloads under DPU?",
        "answer": "The seller."
      },
      {
        "question": "Who pays import duty?",
        "answer": "The buyer."
      },
      {
        "question": "What is the difference between DPU and DAP?",
        "answer": "Under DPU the seller unloads; under DAP the buyer does."
      }
    ],
    "related": [
      "Delivered at Place (DAP)",
      "Delivered Duty Paid (DDP)",
      "Incoterms",
      "Risk Transfer",
      "Project Cargo and Heavy Lift"
    ],
    "cta": "Need delivery and unloading arranged at your destination? Contact Saudex Global."
  },
  "delivery-order-do": {
    "eyebrow": "Freight glossary",
    "title": "Delivery Order (D/O): Meaning, How to Get One, Charges, Validity and Electronic D/O | Saudex Global",
    "metaDescription": "A delivery order authorises the release of cargo to the consignee. Learn how to obtain a D/O, what documents and payments are needed, typical charges, validity and common reasons for delay.",
    "summary": "A delivery order (D/O) is a document issued by the carrier or its agent that authorises the release of cargo to the consignee.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Delivery Order?",
        "paragraphs": [
          "When cargo arrives, the terminal or warehouse will not release it without authority from the carrier. The delivery order is that authority. It is given to the consignee after it has surrendered the original bill of lading (or received an electronic release) and paid the charges due. The consignee, or its trucker, then presents the D/O at the terminal to collect the container."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Delivery Order works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The carrier sends an arrival notice.",
              "The consignee gets the original bill of lading, or the shipper arranges telex release or a sea waybill.",
              "The consignee or its agent pays freight (if collect) and destination charges.",
              "The consignee surrenders the original B/L, or presents proof of release.",
              "The carrier or agent issues the delivery order.",
              "Customs clearance is completed, and the terminal gives the container to the trucker.",
              "The trucker collects the container and delivers it."
            ]
          },
          {
            "title": "Documents usually needed",
            "bullets": [
              "Original bill of lading (or release confirmation)",
              "Company stamp or authority letter",
              "Proof of payment of charges",
              "Identification of the person collecting",
              "Customs clearance documents, as required by the terminal"
            ]
          },
          {
            "title": "Typical charges",
            "bullets": [
              "Destination terminal handling charge",
              "Delivery order fee",
              "Documentation or bill of lading fees",
              "Local surcharges and, where relevant, cleaning, container deposit or guarantee"
            ]
          },
          {
            "title": "Electronic delivery orders",
            "paragraphs": [
              "Many carriers and terminals now issue electronic delivery orders, which speeds up collection and reduces paper. Check what your carrier and terminal accept."
            ]
          },
          {
            "title": "Validity",
            "paragraphs": [
              "Delivery orders usually have a validity period, and expired orders may need to be reissued with fees. Plan collection within the validity period."
            ]
          },
          {
            "title": "Common reasons for delay",
            "bullets": [
              "Original B/L not yet received",
              "Unpaid charges",
              "Customs holds or missing permits",
              "Wrong consignee name on documents",
              "Lost B/L requiring an indemnity"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Practices are broadly similar in Singapore, Malaysia, the Gulf, India and other markets, but local rules for deposits, guarantees and customs can differ. Your forwarder's destination agent can advise."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Delivery Order matters",
        "paragraphs": [
          "Without it, you cannot collect the cargo. Delays in obtaining it can lead to demurrage, detention and storage costs."
        ]
      },
      {
        "id": "example",
        "title": "Delivery Order example",
        "paragraphs": [
          "A consignee in Jeddah surrenders the original bill of lading, pays charges and receives the delivery order. Its trucker presents the D/O at the terminal and collects the container."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Authorises release of cargo.",
          "Issued after surrendering the B/L and paying charges.",
          "Electronic D/Os are increasingly used.",
          "Has a validity period.",
          "Delays cause demurrage and storage charges.",
          "Check details match the B/L and customs documents."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a delivery order?",
        "answer": "Authority from the carrier to release cargo."
      },
      {
        "question": "How do I get one?",
        "answer": "Surrender the B/L (or release), pay charges and request it from the carrier or agent."
      },
      {
        "question": "Is a D/O the same as an arrival notice?",
        "answer": "No. The arrival notice informs you; the D/O authorises release."
      },
      {
        "question": "What if I lose the original B/L?",
        "answer": "An indemnity or guarantee may be needed."
      },
      {
        "question": "Is there an electronic D/O?",
        "answer": "Many carriers offer one."
      }
    ],
    "related": [
      "Arrival Notice",
      "Bill of Lading (B/L)",
      "Telex Release",
      "Demurrage",
      "Free Time",
      "Customs Clearance"
    ],
    "cta": "Want a destination agent who gets delivery orders and clearance done quickly? Contact Saudex Global."
  },
  "door-to-door": {
    "eyebrow": "Freight glossary",
    "title": "Door-to-Door Shipping: What It Includes, Costs, Customs Clearance and Door-to-Door vs DDP | Saudex Global",
    "metaDescription": "Door-to-door shipping moves goods from the shipper's premises to the consignee's address. Learn what it includes, how it is priced, who handles customs and duties, risks and the difference between door-to-door and DDP.",
    "summary": "Door-to-door is a shipping service in which the provider handles transport from the shipper's premises to the consignee's address, including main carriage and local legs.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Door-to-Door?",
        "paragraphs": [
          "Door-to-door covers pickup at origin, export handling, main transport by sea, air or land, destination handling and delivery. Many providers also offer customs clearance at one or both ends. It simplifies logistics for customers who want a single contact and a single quote."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Door-to-Door works",
        "subsections": [
          {
            "title": "Typical components",
            "steps": [
              "Pickup at origin: trucking from the shipper's factory or warehouse.",
              "Export handling: documentation, customs clearance and loading.",
              "Main carriage: ocean, air or land transport.",
              "Import handling: arrival processing, customs clearance and payment of duties and taxes, if included.",
              "Final delivery: trucking to the consignee's address and unloading, if included."
            ]
          },
          {
            "title": "What can differ between providers",
            "bullets": [
              "Whether customs clearance is included at origin and destination",
              "Whether duties and taxes are included or paid by the consignee",
              "Whether unloading and last-mile delivery are included",
              "Insurance, storage and waiting time",
              "Delivery time commitments and tracking"
            ]
          },
          {
            "title": "Door-to-door vs DDP",
            "bullets": [
              "Door-to-door: a service scope describing how far the provider carries the goods.",
              "DDP: an Incoterm that makes the seller responsible for duty, import clearance and delivery."
            ],
            "paragraphs": [
              "A door-to-door service can be used with different Incoterms, and it does not always include duty payment."
            ]
          },
          {
            "title": "Pricing"
          },
          {
            "title": "Providers may quote:",
            "bullets": [
              "An all-in rate that includes most charges.",
              "An itemised rate listing freight, local charges, customs and delivery."
            ],
            "paragraphs": [
              "Ask what is included and excluded, and request a clear list of charges, especially for destination."
            ]
          },
          {
            "title": "Step by step: arranging a door-to-door shipment",
            "steps": [
              "Give the provider cargo details, origin, destination, Incoterms and timeline.",
              "Agree the scope of service, including customs and duties.",
              "Provide commercial documents and any permits.",
              "The provider collects, ships and clears the goods.",
              "The consignee receives the goods and checks them on delivery.",
              "Review the invoice against the quote."
            ]
          },
          {
            "title": "Risks and considerations",
            "bullets": [
              "Hidden charges at destination",
              "Customs and permit requirements",
              "Delays caused by clearance, inspections or last-mile problems",
              "Insurance coverage across the whole journey"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Door-to-door services are popular for shipments between Singapore, Malaysia, the Gulf, India and Europe, especially for small and mid-sized shippers. For restricted or regulated goods, check import permits and certificates before the shipment leaves."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Door-to-Door matters",
        "paragraphs": [
          "It saves time and reduces coordination effort. But convenience should not come at the cost of clarity. Understanding the scope helps avoid disputes over duties, delivery and delays."
        ]
      },
      {
        "id": "example",
        "title": "Door-to-Door example",
        "paragraphs": [
          "A forwarder collects cartons from a factory in Singapore, ships them to the Gulf, clears customs and delivers them to the buyer's warehouse. The buyer pays duties and taxes separately."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "One provider handles pickup to delivery.",
          "Scope varies, so confirm what is included.",
          "Not the same as DDP.",
          "Ask for itemised or clear all-in pricing.",
          "Check customs, permits and insurance.",
          "Track the shipment and verify delivery."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is door-to-door shipping?",
        "answer": "A service that moves goods from origin address to destination address."
      },
      {
        "question": "Does door-to-door include duty?",
        "answer": "Not always; check the quote."
      },
      {
        "question": "Is door-to-door the same as DDP?",
        "answer": "No. DDP is an Incoterm; door-to-door is a service scope."
      },
      {
        "question": "Is door-to-door more expensive?",
        "answer": "It may cost more than port-to-port, but saves coordination effort."
      },
      {
        "question": "Does it include customs clearance?",
        "answer": "It depends on the provider and agreed scope."
      }
    ],
    "related": [
      "Delivered Duty Paid (DDP)",
      "Pickup and Delivery (P&D)",
      "First-Mile and Last-Mile Delivery",
      "Freight Forwarder",
      "Landed Cost",
      "Customs Clearance"
    ],
    "cta": "Want a clear door-to-door quote from Asia to the Gulf, India or beyond? Contact Saudex Global."
  },
  "dangerous-goods-dg": {
    "eyebrow": "Freight glossary",
    "title": "Dangerous Goods (DG) in Shipping: 9 Classes, Documents, Packing and How to Ship Safely by Sea and Air | Saudex Global",
    "metaDescription": "Dangerous goods are substances that pose a risk during transport. Learn the nine DG classes, UN numbers, required documents, packing and labelling, carrier approval and the penalties for misdeclaration.",
    "summary": "Dangerous goods (DG) are substances or articles that pose a risk to health, safety, property or the environment during transport and are regulated by international rules.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Dangerous Goods (DG)?",
        "paragraphs": [
          "Dangerous goods include many everyday products, such as paints, aerosols, perfumes, cleaning chemicals and lithium batteries, as well as industrial chemicals and gases. They are classified by hazard and shipped under strict rules for packing, marking, labelling, documentation and handling."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dangerous Goods (DG) work",
        "subsections": [
          {
            "title": "The nine classes",
            "steps": [
              "Explosives",
              "Gases: flammable, non-flammable or toxic",
              "Flammable liquids",
              "Flammable solids, substances prone to spontaneous combustion, and substances that emit flammable gas when wet",
              "Oxidising substances and organic peroxides",
              "Toxic and infectious substances",
              "Radioactive material",
              "Corrosive substances",
              "Miscellaneous dangerous goods, including lithium batteries and environmentally hazardous substances Many goods also have a packing group (I, II or III) showing the degree of danger."
            ]
          },
          {
            "title": "Which rules apply",
            "bullets": [
              "Sea: the IMDG Code.",
              "Air: the IATA Dangerous Goods Regulations.",
              "Road and rail: national or regional rules, such as ADR and RID in Europe, or US regulations for hazardous materials."
            ],
            "paragraphs": [
              "Different modes and carriers can have different restrictions, so check before booking."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Identify and classify the product using its safety data sheet.",
              "Find the UN number, proper shipping name, class and packing group.",
              "Choose approved packaging that is tested and marked for the goods.",
              "Mark and label the packages as required.",
              "Book with the carrier and declare the dangerous goods at booking, with carrier approval.",
              "Prepare documents: dangerous goods declaration, safety data sheet and, for containers at sea, a container packing certificate.",
              "Load and secure correctly, following segregation rules.",
              "Deliver within cut-offs; DG cut-offs are often earlier than for general cargo."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Not declaring dangerous goods or misdeclaring them",
              "Using the wrong packaging or labels",
              "Out-of-date or incomplete safety data sheets",
              "Mixing incompatible goods in one container",
              "Missing carrier approval",
              "Lithium batteries shipped without correct UN numbers and marks"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Major ports and airports in Singapore, Malaysia, the Gulf, India and China apply international rules plus local requirements and carrier policies. Some terminals and carriers restrict certain classes, so confirm acceptance early."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dangerous Goods (DG) matter",
        "paragraphs": [
          "Mistakes can cause accidents, fires, injuries and legal liability. Carriers may refuse, hold or return cargo, and authorities can impose heavy fines. Proper declaration is essential for safety and for insurance."
        ]
      },
      {
        "id": "example",
        "title": "Dangerous Goods (DG) example",
        "paragraphs": [
          "A shipper sends lithium batteries by sea. It identifies the correct UN number and class, packs and labels them accordingly, declares them at booking and provides the dangerous goods declaration and safety data sheet."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Nine hazard classes and packing groups.",
          "IMDG Code for sea; IATA DGR for air.",
          "Declare at booking and get carrier approval.",
          "Use correct packaging, marks, labels and documents.",
          "Surcharges and earlier cut-offs usually apply.",
          "Misdeclaration can lead to serious penalties."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What are dangerous goods?",
        "answer": "Substances that pose a risk during transport and are regulated."
      },
      {
        "question": "Are batteries dangerous goods?",
        "answer": "Lithium batteries are regulated as class 9."
      },
      {
        "question": "What documents do I need?",
        "answer": "A dangerous goods declaration and safety data sheet, plus a container packing certificate for sea."
      },
      {
        "question": "Can I ship dangerous goods by air?",
        "answer": "Yes, if you follow the IATA DGR and the airline accepts them."
      },
      {
        "question": "What is a UN number?",
        "answer": "A four-digit code identifying the substance."
      }
    ],
    "related": [
      "IMDG Code",
      "UN Number",
      "Safety Data Sheet (SDS)",
      "Hazardous Materials (HAZMAT)",
      "IATA (International Air Transport Association)",
      "Verified Gross Mass (VGM)"
    ],
    "cta": "Shipping chemicals, batteries or other dangerous goods from Asia to the Gulf, India or beyond? Contact Saudex Global before you book."
  },
  "dunnage": {
    "eyebrow": "Freight glossary",
    "title": "Dunnage in Shipping: Types, How to Secure Cargo in Containers and ISPM 15 Rules | Saudex Global",
    "metaDescription": "Dunnage is material used to secure and protect cargo during transport. Learn the types of dunnage, how to use it to prevent cargo damage, container loading best practice and ISPM 15 requirements for wooden dunnage.",
    "summary": "Dunnage is loose packing material, such as wood, airbags, foam or cardboard, used to secure and protect cargo during transport.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Dunnage?",
        "paragraphs": [
          "Cargo moves during transport because of vessel motion, braking, acceleration and handling. Dunnage fills empty spaces, braces cargo and protects it from impact. Good dunnage prevents shifting, crushing and damage, and it helps keep containers safe for handling."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dunnage works",
        "subsections": [
          {
            "title": "Types of dunnage",
            "bullets": [
              "Timber and wood: boards, beams and blocks for bracing and spacing.",
              "Dunnage airbags: inflatable bags that fill gaps between cargo.",
              "Foam, cardboard and paper: fill voids and protect surfaces.",
              "Straps, ropes and nets: secure cargo, usually with lashing.",
              "Anti-slip mats: increase friction between cargo and the floor.",
              "Desiccants: absorb moisture inside the container."
            ]
          },
          {
            "title": "Step by step: using dunnage in a container",
            "steps": [
              "Check the container is clean, dry and structurally sound.",
              "Plan the load, with heavy items low and weight spread evenly.",
              "Place cargo tightly, avoiding large gaps.",
              "Fill remaining voids with dunnage bags or bracing.",
              "Secure heavy or irregular cargo with lashing points.",
              "Close the doors, seal the container and record the seal number.",
              "Photograph the loaded container for records."
            ]
          },
          {
            "title": "ISPM 15 for wooden dunnage",
            "paragraphs": [
              "Wooden dunnage is wood packaging material, so it must be heat treated and marked under ISPM 15 for international shipments. Untreated wood can lead to rejection, treatment or destruction at the destination."
            ]
          },
          {
            "title": "Guidance and standards",
            "paragraphs": [
              "The industry's code of practice for packing cargo transport units gives guidance on loading and securing cargo. Following it reduces the risk of damage and accidents."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Leaving large gaps between cargo and the doors",
              "Using untreated wood",
              "Overloading one side of the container",
              "Not securing heavy items",
              "Using damaged or wet dunnage"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Importing countries such as Australia, New Zealand, the US, China, India and the Gulf enforce ISPM 15 on wooden dunnage. For cargo from Singapore, Malaysia and elsewhere, use compliant materials and keep supplier certificates."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dunnage matters",
        "paragraphs": [
          "Poor securing leads to damage claims, delays and safety risks. Insurers and carriers may deny claims where cargo was improperly packed. Dunnage is a low-cost way to reduce loss."
        ]
      },
      {
        "id": "example",
        "title": "Dunnage example",
        "paragraphs": [
          "A shipper loads machinery parts into a container. It uses heat-treated timber bracing and inflatable dunnage bags to fill voids, then secures the load with straps."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Secures and protects cargo from movement.",
          "Types include wood, airbags, foam and straps.",
          "Wooden dunnage must comply with ISPM 15.",
          "Fill voids and distribute weight evenly.",
          "Poor securing can void claims.",
          "Photograph and record the loading."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is dunnage?",
        "answer": "Packing material used to secure cargo."
      },
      {
        "question": "Does dunnage need ISPM 15 treatment?",
        "answer": "Wooden dunnage does for international shipments."
      },
      {
        "question": "Are airbags good dunnage?",
        "answer": "Yes, for filling voids between cargo."
      },
      {
        "question": "Who provides dunnage?",
        "answer": "The shipper or packer."
      },
      {
        "question": "Is dunnage the same as lashing?",
        "answer": "Lashing secures cargo with straps and chains; dunnage fills and braces."
      }
    ],
    "related": [
      "ISPM 15",
      "Lashing",
      "Stuffing and Stripping",
      "Pallet",
      "Fumigation Certificate",
      "Container Seal"
    ],
    "cta": "Need help with safe container loading and compliant packing? Contact Saudex Global."
  },
  "duty-and-tariff": {
    "eyebrow": "Freight glossary",
    "title": "Customs Duty and Tariff: Meaning, Types, How to Calculate and Reduce Import Duty | Saudex Global",
    "metaDescription": "Customs duty and tariff are taxes on imported goods. Learn the types (ad valorem, specific, compound), how duty is calculated, MFN vs preferential rates, and ways to lower your import duty legally.",
    "summary": "Duty and tariff are taxes that governments charge on imported goods, calculated from the goods' classification, value and origin.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Duty and Tariff?",
        "paragraphs": [
          "People often use the two words interchangeably. A tariff is the schedule of rates that a country sets for different goods. Duty is the amount you actually pay on a shipment when you apply that rate. Duty is collected by customs at the border. Governments use it to raise revenue, protect local industries and respond to trade policy. Customs duty is separate from other import taxes such as VAT, GST or sales tax, which are charged on top in many countries."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Duty and Tariff works",
        "subsections": [
          {
            "title": "Types of duty",
            "bullets": [
              "Ad valorem: a percentage of the customs value, such as 5% of CIF value.",
              "Specific: a fixed amount per unit, such as a set sum per kilogram or litre.",
              "Compound (mixed): a percentage plus a specific amount.",
              "Additional duties: anti-dumping, countervailing and safeguard duties, applied to specific goods from specific sources."
            ]
          },
          {
            "title": "What decides the duty",
            "steps": [
              "Classification: the HS code decides which tariff line, and therefore which rate, applies.",
              "Value: most countries apply the WTO customs valuation rules, with transaction value as the main method.",
              "Origin: goods may qualify for a lower preferential rate under a trade agreement if they meet rules of origin.",
              "Special treatment: relief schemes, bonded warehouses and drawback can change what you pay."
            ]
          },
          {
            "title": "MFN vs preferential rates",
            "paragraphs": [
              "The MFN (most favoured nation) rate is the standard rate for WTO members. The preferential rate is lower and applies when goods qualify under a free trade agreement or preference scheme. For example, goods that qualify for ASEAN preference with a valid Form D may pay a lower rate than the MFN rate."
            ]
          },
          {
            "title": "How to calculate import duty"
          },
          {
            "title": "Duty = customs value × duty rate (for ad valorem duty)",
            "paragraphs": [
              "Example: goods with a CIF value of USD 10,000 and a duty rate of 5% attract duty of USD 500. If sales tax or GST applies, it is usually calculated on the CIF value plus duty."
            ]
          },
          {
            "title": "Ways to lower duty legally",
            "bullets": [
              "Classify goods correctly, since errors can raise or lower duty.",
              "Claim preferential rates with valid proof of origin.",
              "Use duty relief schemes, bonded warehouses or free zones where appropriate.",
              "Claim drawback on goods that are re-exported.",
              "Seek advance rulings for classification or valuation.",
              "Do not undervalue or misdescribe goods, which is illegal."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Duty and Tariff matters",
        "paragraphs": [
          "Duty is a direct part of your landed cost, and it affects pricing and supplier choice. Changes in tariffs, new additional duties and trade agreements can change the economics of a route. Importers should check tariffs before ordering and monitor policy changes."
        ]
      },
      {
        "id": "example",
        "title": "Duty and Tariff example",
        "paragraphs": [
          "An importer buys goods with a CIF value of USD 20,000. The MFN duty rate is 10%, so duty would be USD 2,000. The goods qualify under a free trade agreement with a 0% preferential rate, so the importer presents the certificate of origin and pays no duty."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Tariff is the rate schedule; duty is the amount paid.",
          "Based on HS code, value and origin.",
          "Types: ad valorem, specific and compound.",
          "Preferential rates need proof of origin.",
          "Additional duties may apply on top.",
          "Correct classification and valuation are essential."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between duty and tariff?",
        "answer": "A tariff is the rate; duty is what you pay."
      },
      {
        "question": "How is import duty calculated?",
        "answer": "Usually customs value multiplied by the duty rate."
      },
      {
        "question": "Is VAT or GST the same as duty?",
        "answer": "No. They are separate taxes charged in addition."
      },
      {
        "question": "How can I reduce import duty legally?",
        "answer": "Correct classification, preferential origin, relief schemes and drawback."
      },
      {
        "question": "Where can I find the tariff rate?",
        "answer": "On the importing country's customs tariff database."
      }
    ],
    "related": [
      "Ad Valorem Duty",
      "Harmonized System Code (HS Code)",
      "Preferential Duty",
      "MFN (Most Favoured Nation) Tariff",
      "Duty Drawback",
      "Landed Cost"
    ]
  },
  "de-minimis": {
    "eyebrow": "Freight glossary",
    "title": "De Minimis in Customs: Duty-Free Thresholds, the US and EU Changes and What Sellers Need to Know | Saudex Global",
    "metaDescription": "De minimis is the value below which imports may enter duty-free. Learn how thresholds work, why the US and EU have ended duty-free de minimis for most parcels, and how Singapore and Malaysia treat low-value goods.",
    "summary": "De minimis is a customs threshold below which low-value shipments are exempt from duty or taxes, or are given simplified clearance.",
    "sections": [
      {
        "id": "definition",
        "title": "What is De Minimis?",
        "paragraphs": [
          "The term comes from the Latin phrase meaning \"about minimal things\". Countries set a value under which they do not collect duty, because the cost of collecting it would be more than the revenue. Thresholds differ widely and can apply to duty, to sales taxes, or to both. The rise of e-commerce has made low-value parcels a major issue, and many governments have been tightening or removing the exemption."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How De Minimis works",
        "subsections": [
          {
            "title": "Recent changes",
            "paragraphs": [
              "Rules are changing quickly, so check the current position for each destination.",
              "Additional handling fees and member-state charges have also been proposed or introduced."
            ],
            "bullets": [
              "United States: the US suspended duty-free de minimis treatment for imports from all countries from 29 August 2025. Shipments that used to enter duty-free under the previous US threshold are now subject to applicable duties and require more complete data, including the 10-digit tariff code.",
              "European Union: from 1 July 2026, the EU ended its customs duty exemption for low-value consignments up to €150, and applies a temporary flat customs duty of €3 per item category on eligible low-value parcels, with VAT continuing to apply. The flat duty is planned to apply until July 2028.",
              "Malaysia: a 10% sales tax applies to imported low-value goods sold online of RM500 or less, since 1 January 2024, with registration for overseas sellers above a threshold.",
              "Singapore: most goods are duty-free, but GST can apply to low-value imports, and overseas sellers meeting thresholds must register for GST on sales of low-value goods."
            ]
          },
          {
            "title": "What it means in practice",
            "steps": [
              "Do not assume low-value parcels are duty-free or tax-free.",
              "Provide accurate HS codes, descriptions and values on every parcel.",
              "Check whether the seller or the buyer will pay duties and taxes, such as through DDP.",
              "Do not split orders to stay under a threshold, which can be treated as evasion.",
              "Review pricing and shipping options for cross-border e-commerce."
            ]
          },
          {
            "title": "Documents and data",
            "bullets": [
              "Commercial invoice with accurate descriptions and values",
              "HS codes at the level required by the destination",
              "Seller and buyer details",
              "Proof of tax registration where applicable"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why De Minimis matters",
        "paragraphs": [
          "For cross-border sellers, losing duty-free treatment raises costs and compliance work. Customers may face surprise charges on delivery if prices do not include duty and tax. Marketplaces and couriers are changing processes to collect duties earlier. Sellers who prepare accurate data and offer duty-inclusive pricing can protect conversion and customer satisfaction."
        ]
      },
      {
        "id": "example",
        "title": "De Minimis example",
        "paragraphs": [
          "A seller ships a low-value item from Singapore to a customer in the EU. Before July 2026, the parcel would have entered without customs duty, though VAT applied. Now it can attract a €3 duty on top of VAT, and the seller or courier must declare it correctly."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "De minimis is a low-value threshold for duty or tax relief.",
          "The US and EU have ended duty-free treatment for most low-value parcels.",
          "Malaysia and Singapore apply taxes to many low-value imports.",
          "Rules change often, so check each destination.",
          "Accurate data and valuation are essential.",
          "Splitting shipments to avoid duty is not allowed."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the de minimis value?",
        "answer": "The threshold below which duty or tax relief applies, set by each country."
      },
      {
        "question": "Is de minimis still available in the US?",
        "answer": "Duty-free treatment was suspended in 2025."
      },
      {
        "question": "What is the EU €3 duty?",
        "answer": "A temporary flat duty per item category on low-value parcels from 1 July 2026."
      },
      {
        "question": "Do I still pay VAT or GST on low-value parcels?",
        "answer": "In many countries, yes."
      },
      {
        "question": "Can I split a shipment to stay under the threshold?",
        "answer": "No; authorities may treat it as evasion."
      }
    ],
    "related": [
      "Duty and Tariff",
      "Courier Shipping",
      "Delivered Duty Paid (DDP)",
      "GST on Imports (Singapore)",
      "Sales and Service Tax (SST)",
      "Drop Shipping"
    ]
  },
  "duty-drawback": {
    "eyebrow": "Freight glossary",
    "title": "Duty Drawback: What It Is, How to Claim a Refund of Import Duty, Eligibility and Records | Saudex Global",
    "metaDescription": "Duty drawback refunds customs duties paid on imported goods that are later exported or used in exports. Learn how it works, the main types, who qualifies, the records needed and common mistakes.",
    "summary": "Duty drawback is a refund of customs duties, and sometimes related taxes, paid on imported goods that are later exported, destroyed or used to make exported products.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Duty Drawback?",
        "paragraphs": [
          "Governments offer drawback to support exporters. If you import goods and pay duty, but then re-export them or use them to make products that you export, you may claim back some or all of the duty you paid. This avoids charging import duty on goods that never enter the domestic market. The rules, rates and time limits vary by country. For example, under US law, drawback can refund up to 99% of eligible duties, taxes and fees, if conditions and time limits are met. Other countries have different schemes, and some use duty suspension instead of refunds."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Duty Drawback works",
        "subsections": [
          {
            "title": "Common types",
            "bullets": [
              "Unused merchandise drawback: imported goods are exported or destroyed without being used.",
              "Manufacturing drawback: imported materials are used in making goods that are exported.",
              "Rejected merchandise drawback: imported goods are returned or destroyed because they do not meet specifications, or were defective or shipped in error."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Identify imports that may qualify, such as goods later exported or used in exports.",
              "Make sure you have records of the import entry, duty paid and the ownership of the goods.",
              "Track the goods or materials through to export or destruction, with documents showing it.",
              "Meet the time limits for exporting and for filing the claim.",
              "File the drawback claim with customs, with the supporting documents.",
              "Customs reviews the claim and pays the refund if it is eligible.",
              "Keep records for audit."
            ]
          },
          {
            "title": "Records you will need",
            "bullets": [
              "Import entry documents and proof of duty payment",
              "Invoices and records linking imported goods to exported goods",
              "Production or inventory records for manufacturing drawback",
              "Export declarations and proof of export",
              "Records of ownership transfers, if another party claims"
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Missing the claim deadline.",
              "Not keeping records that link imports to exports.",
              "Claiming for goods that do not qualify.",
              "Mixing duty-paid and duty-free materials without proper accounting.",
              "Not checking whether free trade agreements or other schemes already reduced the duty."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Duty Drawback matters",
        "paragraphs": [
          "For businesses that import and then re-export, drawback can recover a significant amount. It requires good records and planning from the start, so set up your systems before importing, not after. Where bonded warehouses or duty suspension schemes are available, they may avoid paying the duty in the first place, which can be simpler than claiming a refund."
        ]
      },
      {
        "id": "example",
        "title": "Duty Drawback example",
        "paragraphs": [
          "A company imports components and pays duty. It assembles products and exports them. It files a manufacturing drawback claim with its import records, production records and export documents, and receives a refund of the eligible duty."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Refund of duty on imported goods later exported or used in exports.",
          "Types: unused, manufacturing and rejected.",
          "Time limits and recordkeeping are essential.",
          "Rules and rates differ by country.",
          "Check duty suspension options as an alternative.",
          "Plan systems before importing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is duty drawback?",
        "answer": "A refund of import duty on goods that are exported."
      },
      {
        "question": "How much can I get back?",
        "answer": "It depends on the country and scheme; in the US, up to 99% of eligible duties."
      },
      {
        "question": "How long do I have to claim?",
        "answer": "Time limits apply and vary by country."
      },
      {
        "question": "Is drawback the same as a bonded warehouse?",
        "answer": "No. Drawback refunds duty already paid; a bonded warehouse defers it."
      },
      {
        "question": "Do I need a customs broker to claim?",
        "answer": "Often helpful, as claims are detailed."
      }
    ],
    "related": [
      "Duty and Tariff",
      "Re-export",
      "Export Declaration",
      "Bonded Warehouse",
      "Customs Valuation",
      "Trade Compliance"
    ]
  },
  "dry-container": {
    "eyebrow": "Freight glossary",
    "title": "Dry Container: Sizes, Dimensions, Weight Limits and What You Can Ship | Saudex Global",
    "metaDescription": "A dry container is the standard enclosed shipping container for general cargo. Learn the 20ft, 40ft and 40ft high cube sizes, approximate dimensions, weight limits and loading tips.",
    "summary": "A dry container is a standard, enclosed, non-refrigerated steel shipping container used for general cargo such as cartons, pallets, machinery and bagged goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Dry Container?",
        "paragraphs": [
          "Dry containers are also called general-purpose containers. They are weatherproof, rigid, stackable and have doors at one end. They are the most common container type and carry most manufactured goods."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Dry Container works",
        "subsections": [
          {
            "title": "Common sizes",
            "paragraphs": [
              "Dimensions are approximate and vary slightly between manufacturers."
            ],
            "bullets": [
              "20-foot (1 TEU): internal length of about 5.9 m, width 2.35 m, height 2.39 m, volume around 33 cubic metres.",
              "40-foot (2 TEU): internal length about 12 m, same width and height, volume around 67 cubic metres.",
              "40-foot high cube (2 TEU): same length as the 40-foot but taller, with an internal height of about 2.7 m and volume around 76 cubic metres."
            ]
          },
          {
            "title": "Weight limits",
            "paragraphs": [
              "Each container has a maximum gross weight and a tare weight, shown on the door. The payload is the maximum cargo weight, which for many 20-foot containers is in the range of about 28 tonnes, though road and port limits can be lower. Always check the figures on the container and local trucking rules."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Choose the size by volume and weight.",
              "Inspect the container for damage, odours, holes and cleanliness before loading.",
              "Load evenly, with heavy cargo at the bottom and weight distributed across the floor.",
              "Brace and secure the cargo with dunnage or lashing to prevent movement.",
              "Close and seal the doors, and record the seal number.",
              "Declare the verified gross mass (VGM) and deliver to the terminal before cut-off."
            ]
          },
          {
            "title": "What suits a dry container",
            "bullets": [
              "Cartons, pallets and bagged goods",
              "Furniture, machinery and consumer products",
              "Palletised goods and drums"
            ]
          },
          {
            "title": "What does not suit it",
            "bullets": [
              "Temperature-controlled goods (use a reefer)",
              "Oversize cargo (use a flat rack or open top)",
              "Loose liquids (use an ISO tank or flexitank)"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Dry Container matters",
        "paragraphs": [
          "Choosing the right size and loading properly reduces freight cost and cargo damage. Overloading creates safety risks and can lead to fines or refused loading. Condensation, called container rain, can damage goods in long voyages, so use desiccants and good packaging when needed."
        ]
      },
      {
        "id": "example",
        "title": "Dry Container example",
        "paragraphs": [
          "A shipper loads 20 pallets of canned goods into a 40-foot dry container, balancing the weight, bracing the pallets and sealing the doors. It declares the VGM and delivers the container to the terminal before cut-off."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The standard general-purpose container.",
          "20-foot, 40-foot and 40-foot high cube.",
          "Respect weight and volume limits.",
          "Inspect, load evenly, secure and seal.",
          "VGM is required before loading.",
          "Use other equipment for temperature-controlled or oversize cargo."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a dry container?",
        "answer": "A standard enclosed container for general cargo."
      },
      {
        "question": "What size dry containers are there?",
        "answer": "Mainly 20-foot, 40-foot and 40-foot high cube."
      },
      {
        "question": "How many pallets fit in a container?",
        "answer": "It depends on pallet size and stacking; confirm with your forwarder."
      },
      {
        "question": "What is the difference between a dry container and a reefer?",
        "answer": "A reefer is refrigerated; a dry container is not."
      },
      {
        "question": "Can I ship liquids in a dry container?",
        "answer": "Only in suitable packaging, or with a flexitank or ISO tank for bulk liquids."
      }
    ],
    "related": [
      "TEU (Twenty-foot Equivalent Unit)",
      "High Cube Container",
      "Reefer Container",
      "Verified Gross Mass (VGM)",
      "Stuffing and Stripping",
      "Container Seal"
    ]
  },
  "documentary-collection": {
    "eyebrow": "Freight glossary",
    "title": "Documentary Collection: D/P vs D/A, Process, Risks and Documentary Collection vs L/C | Saudex Global",
    "metaDescription": "Documentary collection is a payment method in which banks pass shipping documents to the buyer against payment or acceptance. Learn the steps, parties, risks and how it compares with L/C.",
    "summary": "Documentary collection is a trade payment method in which the seller's bank sends shipping documents to the buyer's bank, which releases them to the buyer only against payment or acceptance of a draft.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Documentary Collection?",
        "paragraphs": [
          "In a documentary collection, banks act as intermediaries. They handle the documents and follow the seller's instructions, but they do not guarantee payment. This makes it cheaper and simpler than a letter of credit, but less secure for the seller. Collections are usually governed by the ICC Uniform Rules for Collections (URC 522)."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Documentary Collection works",
        "subsections": [
          {
            "title": "The parties",
            "bullets": [
              "Principal (seller): sends documents and instructions to its bank.",
              "Remitting bank: the seller's bank.",
              "Collecting or presenting bank: the buyer's bank, which presents the documents.",
              "Drawee (buyer): pays or accepts the draft to obtain the documents."
            ]
          },
          {
            "title": "Two types",
            "bullets": [
              "Documents against payment (D/P): the buyer pays at sight, then receives the documents.",
              "Documents against acceptance (D/A): the buyer accepts a time draft, receives the documents and pays at maturity, such as 60 days later."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Seller and buyer agree to use documentary collection.",
              "The seller ships the goods and prepares the documents, including the bill of lading, invoice and packing list, plus a draft.",
              "The seller sends the documents to its bank with collection instructions.",
              "The remitting bank forwards them to the collecting bank.",
              "The collecting bank presents the documents to the buyer.",
              "Under D/P, the buyer pays; under D/A, the buyer accepts the draft.",
              "The buyer receives the documents and clears and collects the goods.",
              "The funds are passed back to the seller through the banks."
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "The buyer may refuse to pay or accept, leaving the goods at the port.",
              "Under D/A, the buyer has the goods before paying and may default.",
              "Banks do not check the documents against the contract or guarantee payment."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Documentary Collection matters",
        "paragraphs": [
          "It gives the seller more control than open account, because documents are held until payment or acceptance. It costs less than an L/C and needs less paperwork. It suits trusted relationships where the buyer is likely to pay but the seller wants some control. If the buyer does not pay, the seller must find another buyer, return the goods or negotiate, which can cost time and money."
        ]
      },
      {
        "id": "example",
        "title": "Documentary Collection example",
        "paragraphs": [
          "A Singapore exporter ships goods to a buyer in Saudi Arabia on D/P terms. The exporter sends the documents to its bank, which forwards them to the buyer's bank. The buyer pays at sight, receives the original bill of lading and clears the goods."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Banks handle documents but do not guarantee payment.",
          "D/P: pay first; D/A: accept a draft and pay later.",
          "Cheaper than L/C, but riskier for the seller.",
          "Governed by URC 522.",
          "Check storage costs and options if the buyer refuses.",
          "Consider credit insurance for D/A."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a documentary collection?",
        "answer": "A method in which banks pass shipping documents to the buyer against payment or acceptance."
      },
      {
        "question": "What is the difference between D/P and D/A?",
        "answer": "D/P requires payment at sight; D/A allows payment later after acceptance."
      },
      {
        "question": "Is documentary collection safe?",
        "answer": "More secure than open account, but less than an L/C."
      },
      {
        "question": "Do banks guarantee payment?",
        "answer": "No."
      },
      {
        "question": "What happens if the buyer refuses?",
        "answer": "The seller must deal with the goods, which may incur storage and return costs."
      }
    ],
    "related": [
      "Documents against Payment (D/P)",
      "Documents against Acceptance (D/A)",
      "Bill of Exchange (Draft)",
      "Letter of Credit (L/C)",
      "Open Account"
    ]
  },
  "documents-against-payment-dp": {
    "eyebrow": "Freight glossary",
    "title": "Documents against Payment (D/P): Meaning, Process and D/P vs L/C | Saudex Global",
    "metaDescription": "In D/P, the bank releases shipping documents to the buyer only after payment. Learn the steps, risks and how D/P compares with D/A and a letter of credit.",
    "summary": "Documents against Payment (D/P) is a documentary collection term in which the buyer's bank releases the shipping documents to the buyer only after the buyer pays the draft at sight.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Documents against Payment (D/P)?",
        "paragraphs": [
          "Under D/P, the seller ships the goods and sends the documents through its bank to the buyer's bank. The documents include the bill of lading, which the buyer needs to collect the cargo. The buyer cannot get the documents until it pays. This gives the seller more security than open account, but no bank guarantee."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Documents against Payment (D/P) works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The sales contract states D/P terms.",
              "The seller ships the goods and obtains the documents.",
              "The seller sends the documents and a sight draft to its bank (the remitting bank).",
              "The remitting bank sends them to the buyer's bank (the collecting bank).",
              "The collecting bank notifies the buyer, who must pay the draft.",
              "After payment, the collecting bank releases the documents.",
              "The buyer uses the original bill of lading to obtain the delivery order and collect the goods.",
              "The funds are remitted to the seller's bank."
            ]
          },
          {
            "title": "What can go wrong",
            "bullets": [
              "The buyer may not pay, leaving the goods at the port.",
              "Storage, demurrage and return costs accumulate while the problem is resolved.",
              "Goods can be released earlier if the buyer obtains them in another way, such as through a letter of indemnity."
            ]
          },
          {
            "title": "Tips for sellers",
            "bullets": [
              "Use it only with buyers you trust.",
              "Consider credit insurance.",
              "Make sure the documents are accurate to avoid delay.",
              "Keep the right to re-direct the goods if the buyer refuses."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Documents against Payment (D/P) matters",
        "paragraphs": [
          "D/P gives sellers more control than open account at a lower cost than a letter of credit. It is common where the buyer is established and the seller wants some protection. It is governed by the ICC's Uniform Rules for Collections (URC 522)."
        ]
      },
      {
        "id": "example",
        "title": "Documents against Payment (D/P) example",
        "paragraphs": [
          "A Singapore exporter sends documents under D/P to a buyer in Saudi Arabia. The buyer pays at sight, receives the original bill of lading and clears the goods."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Buyer pays first, then receives documents.",
          "Banks do not guarantee payment.",
          "Cheaper than L/C but riskier.",
          "If unpaid, storage and return costs may arise.",
          "Governed by URC 522.",
          "Compare with D/A, where the buyer accepts and pays later."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does D/P mean in trade?",
        "answer": "Documents against payment."
      },
      {
        "question": "What is the difference between D/P and D/A?",
        "answer": "D/P requires payment at sight; D/A allows later payment after acceptance."
      },
      {
        "question": "Is D/P safe?",
        "answer": "More secure than open account, but not as secure as an L/C."
      },
      {
        "question": "Is D/P the same as CAD?",
        "answer": "They are very similar."
      },
      {
        "question": "What if the buyer refuses to pay?",
        "answer": "The seller must arrange storage, resale or return."
      }
    ],
    "related": [
      "Documentary Collection",
      "Documents against Acceptance (D/A)",
      "Cash Against Documents (CAD)",
      "Bill of Exchange (Draft)",
      "Letter of Credit (L/C)"
    ]
  },
  "documents-against-acceptance-da": {
    "eyebrow": "Freight glossary",
    "title": "Documents against Acceptance (D/A): Meaning, Process, Risks and D/A vs D/P | Saudex Global",
    "metaDescription": "In D/A, the buyer receives shipping documents after accepting a time draft and pays at maturity. Learn the steps, risks for exporters and ways to reduce them.",
    "summary": "Documents against Acceptance (D/A) is a documentary collection term in which the buyer receives the shipping documents after accepting a time draft, and pays on the due date.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Documents against Acceptance (D/A)?",
        "paragraphs": [
          "In D/A, the buyer signs or accepts a draft promising to pay at a future date, for example 60 days after sight. The collecting bank then releases the documents so the buyer can collect the goods. The buyer pays at maturity. This gives the buyer credit time, but the seller bears the risk that the buyer will not pay."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Documents against Acceptance (D/A) works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The contract states D/A terms and the draft tenor, such as 60 days.",
              "The seller ships the goods and prepares the documents and a time (usance) draft.",
              "The seller sends them to its bank, which forwards them to the buyer's bank.",
              "The collecting bank presents the documents and the draft to the buyer.",
              "The buyer accepts the draft, and the bank releases the documents.",
              "The buyer clears the goods and sells or uses them.",
              "At maturity, the buyer pays the accepted draft.",
              "The collecting bank remits the funds to the seller."
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "The buyer gets the goods before paying and may default.",
              "An accepted draft is a legal obligation, but the bank does not guarantee it unless it adds an aval (a guarantee on the draft).",
              "Recovering money across borders can be slow and costly."
            ]
          },
          {
            "title": "Ways to reduce the risk",
            "bullets": [
              "Use D/A only with creditworthy buyers.",
              "Buy trade credit insurance.",
              "Ask for a bank aval on the accepted draft.",
              "Discount the accepted draft with a bank to get cash early, subject to its terms.",
              "Keep detailed records of the contract, draft and delivery."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Documents against Acceptance (D/A) matters",
        "paragraphs": [
          "D/A is attractive to buyers because it gives credit, but it is risky for sellers. It sits between documentary D/P and open account in risk. It is governed by URC 522."
        ]
      },
      {
        "id": "example",
        "title": "Documents against Acceptance (D/A) example",
        "paragraphs": [
          "A buyer in Malaysia accepts a 60-day draft at its bank and receives the documents. It clears and sells the goods, and pays the draft on the due date."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Buyer accepts a time draft and gets the documents.",
          "Seller bears the risk of non-payment.",
          "Consider credit insurance or an aval.",
          "Accepted drafts can sometimes be discounted for cash.",
          "Governed by URC 522.",
          "Higher risk than D/P."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does D/A mean?",
        "answer": "Documents against acceptance."
      },
      {
        "question": "What is the difference between D/A and D/P?",
        "answer": "D/A gives the buyer time to pay after accepting a draft; D/P requires payment at sight."
      },
      {
        "question": "Is D/A risky?",
        "answer": "Yes, for the seller, because the buyer has the goods before paying."
      },
      {
        "question": "What is an aval?",
        "answer": "A bank guarantee added to a draft or promissory note."
      },
      {
        "question": "Can I get paid early under D/A?",
        "answer": "Sometimes by discounting the accepted draft."
      }
    ],
    "related": [
      "Documentary Collection",
      "Documents against Payment (D/P)",
      "Bill of Exchange (Draft)",
      "Trade Credit Insurance",
      "Open Account"
    ]
  },
  "dagang-net-smk": {
    "eyebrow": "Freight glossary",
    "title": "Dagang Net (SMK): What It Is, How It Works and How It Relates to uCustoms | Saudex Global",
    "metaDescription": "Dagang Net is a Malaysian electronic data interchange service used for customs declarations and the National Single Window. Learn how it links to SMK and uCustoms.",
    "summary": "Dagang Net is Malaysia's electronic data interchange (EDI) service provider that connects traders and customs agents to the Royal Malaysian Customs system and the National Single Window.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Dagang Net (SMK)?",
        "paragraphs": [
          "Dagang Net Technologies is a service provider that has operated Malaysia's customs EDI channel for decades. SMK stands for Sistem Maklumat Kastam, or the Customs Information System, which was RMCD's older system for processing declarations. The combined \"SMK-Dagang Net\" environment let traders submit customs declarations and other trade documents electronically. Malaysia is moving to uCustoms, a newer customs information system that replaces the SMK in phases, with more than one service provider appointed to offer channels."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Dagang Net (SMK) works",
        "subsections": [
          {
            "title": "What it does",
            "bullets": [
              "Provides a secure electronic channel for submitting customs declarations such as K1 and K2",
              "Connects with other government agencies for permits and licences through the National Single Window",
              "Supports electronic messaging between traders, agents, banks and agencies"
            ]
          },
          {
            "title": "Who uses it",
            "bullets": [
              "Licensed customs agents",
              "Importers and exporters, directly or through agents",
              "Freight forwarders and shipping lines for manifest and related submissions"
            ]
          },
          {
            "title": "What traders should check",
            "steps": [
              "Confirm with your customs agent which channel is used for your declarations.",
              "Make sure your access and registrations are current.",
              "Ask whether the rollout of uCustoms has changed the process at your port.",
              "Keep copies of declarations and approvals."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Dagang Net (SMK) matters",
        "paragraphs": [
          "Many Malaysian customs submissions have gone through this channel, so it is part of everyday clearance for importers and exporters. Recent regulatory attention to competition in the National Single Window shows the ecosystem is evolving, so it is worth checking the latest position with RMCD or your agent."
        ]
      },
      {
        "id": "example",
        "title": "Dagang Net (SMK) example",
        "paragraphs": [
          "A customs agent prepares a K1 for an importer and submits it through the electronic channel to RMCD's system. The system assesses the declaration and returns the result to the agent."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A service provider, not the customs authority.",
          "SMK is RMCD's Customs Information System.",
          "uCustoms is replacing SMK in phases.",
          "Agents usually operate the channel.",
          "Check the current status at your port.",
          "Terminology differs: SMK, uCustoms, NSW and Dagang Net are related but not identical."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is Dagang Net?",
        "answer": "A Malaysian EDI service provider for trade and customs submissions."
      },
      {
        "question": "What is SMK?",
        "answer": "Sistem Maklumat Kastam, RMCD's Customs Information System."
      },
      {
        "question": "Is Dagang Net the same as customs?",
        "answer": "No. It is a service provider."
      },
      {
        "question": "Is uCustoms replacing Dagang Net?",
        "answer": "uCustoms replaces SMK; service providers offer channels to it."
      },
      {
        "question": "Do I need to register with Dagang Net?",
        "answer": "Usually your customs agent handles it."
      }
    ],
    "related": [
      "uCustoms",
      "National Single Window",
      "Royal Malaysian Customs Department (RMCD)",
      "K1 (Customs Form No. 1)"
    ]
  },
  "delivered-duty-paid-ddp": {
    "eyebrow": "Freight glossary",
    "title": "DDP Shipping (Delivered Duty Paid): Meaning, Costs, Risks and DDP vs DAP | Saudex Global",
    "metaDescription": "DDP means the seller delivers goods and pays all costs, including import duty and taxes. Learn how DDP works, who bears risk and how it differs from DAP.",
    "summary": "Delivered Duty Paid (DDP) is an Incoterms rule under which the seller delivers goods to the buyer's named place, cleared for import, and pays all costs and risks including duties and taxes.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Delivered Duty Paid (DDP)?",
        "paragraphs": [
          "DDP places the maximum responsibility on the seller. The seller arranges transport, export clearance, import clearance, pays duties and taxes and delivers the goods to the named destination. The buyer only needs to unload and receive the goods. In Incoterms 2020, DDP is available for any mode of transport."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Delivered Duty Paid (DDP) works",
        "subsections": [
          {
            "title": "Who does what",
            "bullets": [
              "Seller: pays freight and insurance (if it chooses), clears export, clears import, pays duty, VAT or GST and other charges, and delivers to the named place.",
              "Buyer: unloads the goods and receives them. The buyer is not responsible for import clearance."
            ]
          },
          {
            "title": "Where risk passes",
            "paragraphs": [
              "Risk passes when the goods are placed at the buyer's disposal at the named place, ready for unloading. Until then, the seller carries the risk, including any loss in transit."
            ]
          },
          {
            "title": "DDP vs DAP",
            "bullets": [
              "DAP (Delivered at Place): the seller delivers to the named place, but the buyer handles import clearance and pays duties and taxes.",
              "DDP: the seller handles import clearance and pays duties and taxes."
            ]
          },
          {
            "title": "Practical requirements for sellers",
            "bullets": [
              "Ability to act as importer of record or appoint a local agent",
              "Registration for import VAT or GST where needed",
              "Knowledge of local import rules, licences and restricted goods",
              "Accurate customs valuation and classification",
              "A budget for duty and tax, which the seller must pay first"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Delivered Duty Paid (DDP) matters",
        "paragraphs": [
          "DDP is attractive to buyers because it gives a fixed delivered price and no import surprises. For sellers, it can be a competitive advantage, but it brings compliance risk. If duties are higher than expected or goods are held by customs, the seller bears the cost. For e-commerce and cross-border sales, DDP can improve the customer experience because the buyer does not pay at delivery."
        ]
      },
      {
        "id": "example",
        "title": "Delivered Duty Paid (DDP) example",
        "paragraphs": [
          "A Singapore exporter sells goods to a buyer in Saudi Arabia on DDP terms. The exporter's agent in Saudi Arabia acts as importer of record, clears the goods, pays duties and VAT and delivers the cargo to the buyer's warehouse. The buyer unloads and does not pay any import charges."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Seller handles all costs, including import duty and taxes.",
          "Seller carries risk until goods are at the buyer's disposal at the destination.",
          "Buyer only unloads.",
          "Seller needs local import capability or an agent.",
          "Different from DAP, where the buyer clears import.",
          "Check VAT or GST recovery, because a seller who pays import tax may not be able to claim it back."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does DDP mean?",
        "answer": "Delivered Duty Paid: the seller delivers goods cleared for import and pays all duties and taxes."
      },
      {
        "question": "Who pays import duty under DDP?",
        "answer": "The seller."
      },
      {
        "question": "What is the difference between DDP and DAP?",
        "answer": "Under DAP, the buyer clears import and pays duties."
      },
      {
        "question": "Is DDP good for buyers?",
        "answer": "Yes, for simplicity, but check the price includes all costs."
      },
      {
        "question": "Is DDP risky for sellers?",
        "answer": "It can be, because of duty changes, delays and compliance obligations."
      }
    ],
    "related": [
      "Incoterms",
      "Delivered at Place (DAP)",
      "Importer of Record (IOR)",
      "Duty and Tariff",
      "Landed Cost",
      "Risk Transfer"
    ]
  },
  "detention": {
    "eyebrow": "Freight glossary",
    "title": "Detention in Shipping: Meaning, Charges and Detention vs Demurrage | Saudex Global",
    "metaDescription": "Detention is the charge when you keep a carrier's container outside the terminal beyond the free time. Learn how it works, how it differs from demurrage and how to avoid it.",
    "summary": "Detention is a charge by the shipping line when a container is kept outside the port terminal, for example at your warehouse, beyond the agreed free time.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Detention?",
        "paragraphs": [
          "After a container is picked up from the terminal, you get a limited number of free days to unload it and return the empty to the carrier's depot. If you keep it longer, the carrier charges detention per day. The purpose is to make sure the carrier's equipment returns to circulation."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Detention works",
        "subsections": [
          {
            "title": "Detention vs demurrage",
            "bullets": [
              "Demurrage: the container is still inside the terminal, and free time has expired.",
              "Detention: the container is outside the terminal, and free time for use has expired."
            ],
            "paragraphs": [
              "Some carriers also use \"combined\" free time, which covers both in one period. Check the terms on your carrier's tariff or contract."
            ]
          },
          {
            "title": "When the clock starts and stops",
            "paragraphs": [
              "Detention generally starts when the container leaves the terminal (gate-out) and stops when the empty is returned to the designated depot or terminal. Return is counted only when accepted, so late depot hours can cause extra days."
            ]
          },
          {
            "title": "What causes detention",
            "bullets": [
              "Warehouse delays or slow unloading",
              "Trucker delays or lack of chassis",
              "Depot closures, weekends and holidays",
              "Wrong return location or booking problems",
              "Customs or inspection delays at the consignee's premises"
            ]
          },
          {
            "title": "How to avoid it",
            "steps": [
              "Know your free days and the return location at gate-out.",
              "Schedule unloading as soon as the container arrives.",
              "Book return trucking in advance and confirm depot opening hours.",
              "Request extra free time for large or slow-to-unload shipments.",
              "Keep records of delays caused by the terminal or carrier to support a dispute."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Detention matters",
        "paragraphs": [
          "Detention accumulates daily and often rises with time. It also increases landed cost and can damage supplier or customer relationships if charges are disputed. Poor warehouse planning is the most common cause, so build receiving and unloading time into your schedule."
        ]
      },
      {
        "id": "example",
        "title": "Detention example",
        "paragraphs": [
          "A consignee collects a container with five free days. It unloads on day seven, and the empty is returned on day eight. The consignee pays detention for three days at the carrier's tariff rate."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Applies outside the terminal.",
          "Counted from gate-out until the empty is returned.",
          "Free days vary by carrier, port and contract.",
          "Weekends and holidays often count.",
          "Plan unloading and return before the container arrives.",
          "Document delays to support disputes."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is detention in shipping?",
        "answer": "A charge for keeping a carrier's container outside the terminal beyond free time."
      },
      {
        "question": "What is the difference between detention and demurrage?",
        "answer": "Demurrage is for containers in the terminal; detention is for containers held outside."
      },
      {
        "question": "How many free days do I get?",
        "answer": "It depends on the carrier and route, often a few days; check your contract."
      },
      {
        "question": "Who pays detention?",
        "answer": "Usually the consignee or the party holding the container."
      },
      {
        "question": "Can detention be waived?",
        "answer": "Sometimes, if delays were caused by the carrier or terminal."
      }
    ],
    "related": [
      "Demurrage",
      "Free Time",
      "Last Free Day (LFD)",
      "Gate-In and Gate-Out",
      "Dwell Time",
      "Drayage"
    ]
  },
  "drop-shipping": {
    "eyebrow": "Freight glossary",
    "title": "Drop Shipping: How It Works, Cross-Border Duties and Taxes, Risks, Supplier Selection and Logistics for Sellers | Saudex Global",
    "metaDescription": "Drop shipping is a model where the seller does not hold stock and the supplier ships orders directly to the customer. Learn how it works, the pros and cons, cross-border customs, duty and tax issues, delivery times, returns and how to choose reliable suppliers.",
    "summary": "Drop shipping is a retail model in which the seller does not hold stock; the supplier ships orders directly to the customer.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Drop Shipping?",
        "paragraphs": [
          "The seller markets the product and takes the customer's order and payment. It then places the order with a supplier, who packs and ships the goods straight to the buyer. The seller never handles the goods. This reduces the need for inventory and warehouse space, but it also reduces control over quality, delivery time and customer experience."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Drop Shipping works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The seller lists products from a supplier on its website or marketplace.",
              "A customer places an order and pays the seller.",
              "The seller sends the order details to the supplier and pays the supplier's price.",
              "The supplier packs the goods and ships them to the customer, often in neutral or branded packaging.",
              "The customer receives the goods, and tracking information is shared.",
              "Returns, refunds and customer service are handled by the seller, often with the supplier's help."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Low upfront investment and no inventory risk",
              "Wide product range without storing goods",
              "Easy to test products and markets",
              "Flexible location"
            ]
          },
          {
            "title": "Challenges",
            "bullets": [
              "Lower margins: competition and supplier pricing",
              "Long or inconsistent delivery times, especially cross-border",
              "Quality control: you rely on the supplier to pick, pack and ship correctly",
              "Stock availability: items may sell out without notice",
              "Returns and refunds: can be complex and costly",
              "Customer service: the seller is accountable for problems"
            ]
          },
          {
            "title": "Cross-border customs, duty and tax",
            "paragraphs": [
              "When the supplier ships internationally to the customer, customs rules apply to each parcel.",
              "Be clear on who pays duties and taxes, and say so at checkout to avoid surprises for customers."
            ],
            "bullets": [
              "Duty and tax: the buyer may have to pay import duty and VAT, GST or sales tax, or the seller may need to prepay them under delivered-duty-paid arrangements.",
              "Low-value rules: many countries have changed or ended duty-free thresholds for low-value parcels, so costs and requirements have increased in recent years.",
              "Registration: overseas sellers may need to register for tax in the destination country, depending on sales levels and local rules.",
              "Accurate declarations: invoices and descriptions must be correct, with proper HS codes where required.",
              "Restricted goods: check import restrictions and product standards."
            ]
          },
          {
            "title": "How to choose a supplier",
            "steps": [
              "Verify the supplier's business registration and track record.",
              "Order samples and test delivery times and packaging.",
              "Check stock levels, order cut-off times and shipping options.",
              "Agree on quality standards, returns handling and communication.",
              "Ask about tracking, packaging, branding and invoices.",
              "Start with a few products and review performance."
            ]
          },
          {
            "title": "Logistics options",
            "bullets": [
              "Supplier ships directly: the standard model.",
              "Pre-shipping stock to a local warehouse or fulfilment centre: faster delivery and easier duty management, but needs inventory.",
              "Using a forwarder or consolidator: combining supplier shipments to reduce cost and improve tracking."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Not understanding duty and tax implications",
              "Promising delivery times the supplier cannot meet",
              "Using unreliable suppliers",
              "Not having clear return policies",
              "Ignoring product safety and labelling rules"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Cross-border drop shipping to and from Singapore, Malaysia, the Gulf, India, Europe and the US is affected by differing parcel rules and consumer protection laws. Check each destination's customs, tax and consumer rules before you promise delivery times and prices."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Drop Shipping matters",
        "paragraphs": [
          "It lowers the barrier to starting an online business, but it requires strong supplier management and customs knowledge when selling across borders."
        ]
      },
      {
        "id": "example",
        "title": "Drop Shipping example",
        "paragraphs": [
          "A seller in Singapore sells gadgets online. When a customer in the Gulf orders, the seller sends the order to a supplier in Asia, who ships it directly to the customer with tracking."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "The supplier ships directly to the customer.",
          "Low inventory risk but less control.",
          "Cross-border duty and tax rules matter.",
          "Choose and test suppliers carefully.",
          "Be clear on delivery times and returns.",
          "Consider local stock for faster delivery."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is drop shipping?",
        "answer": "A model where the supplier ships orders directly to the customer."
      },
      {
        "question": "Who pays customs duty?",
        "answer": "The buyer or the seller, depending on the terms; state it clearly."
      },
      {
        "question": "Is drop shipping profitable?",
        "answer": "Margins can be small, so costs and returns matter."
      },
      {
        "question": "Can I drop ship across borders?",
        "answer": "Yes, but customs and tax rules apply."
      },
      {
        "question": "How do I find reliable suppliers?",
        "answer": "Verify, sample and test before scaling."
      }
    ],
    "cta": "Selling online across Asia and the Gulf and need dependable fulfilment and delivery? Contact Saudex Global.",
    "related": [
      "Fulfilment",
      "De Minimis",
      "Courier Shipping",
      "First-Mile and Last-Mile Delivery",
      "Delivered Duty Paid (DDP)",
      "Reverse Logistics"
    ]
  },
}
