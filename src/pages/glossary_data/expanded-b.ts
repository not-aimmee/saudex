import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "bill-of-lading-bl": {
    "eyebrow": "Freight glossary",
    "title": "Bill of Lading (B/L): Meaning, Types, Functions and Examples | Saudex Global",
    "metaDescription": "A bill of lading is the key ocean shipping document. Learn its three functions, the main types, how originals work and the mistakes that delay cargo release.",
    "summary": "A bill of lading (B/L) is the document a carrier issues to confirm it has received cargo, to set out the terms of carriage and, when negotiable, to give its holder the right to claim the goods.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Bill of Lading (B/L)?",
        "paragraphs": [
          "A bill of lading is issued by the shipping line, or by a freight forwarder or NVOCC acting as carrier, once cargo has been received or loaded. It is the most important document in ocean freight because it does three jobs at once."
        ],
        "subsections": [
          {
            "title": "The three functions of a bill of lading",
            "bullets": [
              "A receipt. It confirms the carrier received the goods, in the quantity and apparent condition stated.",
              "Evidence of the contract of carriage. It records the terms under which the carrier moves the cargo.",
              "A document of title. When it is negotiable (an \"order\" B/L), whoever holds the original controls the cargo and can transfer ownership by endorsing it."
            ],
            "paragraphs": [
              "You will see the B/L number on quotes, arrival notices, delivery orders and tracking pages. On a typical shipment it is the reference everyone uses."
            ]
          }
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Bill of Lading (B/L) works",
        "paragraphs": [
          "The shipper gives the carrier shipping instructions (SI) before the cut-off. The carrier prepares a draft B/L from those instructions, the shipper checks it, and the carrier issues the final B/L after loading."
        ],
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The shipper books space and receives a booking confirmation.",
              "Cargo is delivered to the terminal and loaded on the vessel.",
              "The shipper submits shipping instructions with the names, cargo description, weights and container numbers.",
              "The carrier issues a draft B/L, and the shipper corrects any errors.",
              "After loading, the carrier issues the final B/L with an \"on board\" notation and date.",
              "The originals go to the buyer or bank, or the B/L is released by telex release or sea waybill.",
              "At destination, the consignee presents an original (or a release) and pays charges to receive a delivery order."
            ]
          },
          {
            "title": "What appears on a B/L",
            "bullets": [
              "Shipper, consignee and notify party",
              "Vessel name and voyage number",
              "Port of loading and port of discharge",
              "Description, number of packages, gross weight and volume",
              "Container and seal numbers",
              "Freight terms: prepaid or collect",
              "Number of original B/Ls issued, usually a set of three"
            ]
          },
          {
            "title": "Main types",
            "bullets": [
              "Negotiable (order) B/L: transferable by endorsement; common with letters of credit.",
              "Straight B/L: names one consignee and is not negotiable.",
              "Clean B/L: no remarks about damaged cargo or packaging.",
              "On-board B/L: confirms the goods are loaded on a named vessel.",
              "Master B/L and house B/L: issued by the shipping line and by the forwarder or NVOCC respectively.",
              "Sea waybill and telex release: alternatives that avoid couriering originals."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Bill of Lading (B/L) matters",
        "paragraphs": [
          "Banks use the B/L to decide whether to pay under a letter of credit, and carriers will release cargo only against the right document. Errors cause real cost: amendment fees, missed release dates, demurrage and detention, and refused L/C payments. A single mismatch between the B/L, the invoice and the L/C can delay payment. For importers, the B/L determines who can collect the cargo. For exporters, holding the original B/L until payment is the main way to keep control of the goods. For forwarders, issuing a house B/L means taking on carrier-like responsibility to the shipper. Electronic bills of lading are increasingly accepted, and several jurisdictions, including Singapore and the UK, have updated their laws to recognise electronic trade documents. Check whether your carrier, bank and destination accept them."
        ]
      },
      {
        "id": "example",
        "title": "Bill of Lading (B/L) example",
        "paragraphs": [
          "A Singapore exporter ships 20 cartons of goods to Jeddah. The carrier issues a set of three original order B/Ls naming the buyer's bank as consignee. The exporter presents the set to its bank under an L/C. The bank forwards them to the buyer's bank. The buyer pays, receives the originals, surrenders one to the carrier's agent in Jeddah and collects a delivery order to pick up the container."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Three roles: receipt, contract evidence and document of title (if negotiable).",
          "Originals are usually issued in a set; surrendering one cancels the others.",
          "Details must match the invoice, packing list and any letter of credit exactly.",
          "Never release originals before payment is secured, unless you use an agreed alternative.",
          "Common mistakes include wrong consignee names, vague cargo descriptions, wrong freight terms and missing on-board dates.",
          "Telex release and sea waybills save time but give the seller less control."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Who issues the bill of lading?",
        "answer": "The carrier, or a forwarder or NVOCC acting as carrier."
      },
      {
        "question": "Is a bill of lading the same as an air waybill?",
        "answer": "No. An AWB is for air cargo and is not a document of title."
      },
      {
        "question": "What happens if I lose the original bill of lading?",
        "answer": "Contact the carrier. You may need an indemnity, often backed by a bank guarantee, before the cargo is released."
      },
      {
        "question": "Can a B/L be amended?",
        "answer": "Yes, but usually for a fee, and after sailing it may require carrier approval and fresh L/C amendments."
      },
      {
        "question": "What is a \"switch\" B/L?",
        "answer": "A replacement set issued to change details such as the shipper or ports; carriers accept it only under strict conditions."
      }
    ],
    "related": [
      "House Bill of Lading (HBL)",
      "Master Bill of Lading (MBL)",
      "Telex Release",
      "Sea Waybill (SWB)",
      "Letter of Credit (L/C)",
      "Original Bill of Lading"
    ]
  },
  "buyers-agent": {
    "eyebrow": "Freight glossary",
    "title": "Buyer's Agent in International Trade: Role, Fees, Benefits, Risks and How to Work with a Buying Agent | Saudex Global",
    "metaDescription": "A buyer's agent represents an importer or retailer to find suppliers, negotiate prices, check quality and manage orders. Learn the services, fee models, how to avoid conflicts of interest, how a buying agent differs from a sourcing agent and how to manage one.",
    "summary": "A buyer's agent is a person or company that represents a buyer in sourcing goods, negotiating with suppliers and managing purchases.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Buyer's Agent?",
        "paragraphs": [
          "A buyer's agent works for the buyer, not the supplier. Importers, retailers, e-commerce sellers and distributors use buying agents, especially in markets where they have no local presence. Larger buyers may have their own buying offices. Buyer's agents are closely related to sourcing agents, and the terms are often used interchangeably, though some use \"sourcing\" for supplier search and \"buying\" for order management."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Buyer's Agent works",
        "subsections": [
          {
            "title": "Common services",
            "bullets": [
              "Supplier search, shortlisting and qualification",
              "Requesting quotations and comparing offers",
              "Negotiating price, MOQ, lead time and terms",
              "Managing samples, development and approvals",
              "Placing and following up purchase orders",
              "Quality control, inspection and audits",
              "Consolidating orders from several suppliers",
              "Coordinating shipping, documents and payment"
            ]
          },
          {
            "title": "Fee models",
            "bullets": [
              "Commission: a percentage of the order value, often paid by the buyer.",
              "Fixed fee: per project, order or period.",
              "Margin: the agent buys and resells, which makes it more like a trader.",
              "Supplier commission: paid by suppliers, which can create conflicts of interest."
            ]
          },
          {
            "title": "Step by step: working with a buyer's agent",
            "steps": [
              "Define your needs: products, volumes, quality and budget.",
              "Select an agent with relevant experience, references and registration.",
              "Agree a written contract covering scope, fees, confidentiality and conflict-of-interest rules.",
              "Share specifications and approval requirements.",
              "Review suppliers proposed, and ask for evidence and direct contact where appropriate.",
              "Approve samples, then place orders.",
              "Monitor production and inspections.",
              "Review performance and costs regularly."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Local market, language and supplier knowledge",
              "Faster supplier search and negotiation",
              "On-site quality control",
              "Easier consolidation and logistics"
            ]
          },
          {
            "title": "Risks and how to manage them",
            "bullets": [
              "Hidden commissions: require disclosure and prohibit undisclosed payments from suppliers.",
              "Quality or compliance gaps: specify requirements and use independent inspection.",
              "Dependence: keep copies of supplier information and relationships under your control.",
              "Payment risk: control payment to suppliers where possible, and avoid large prepayments to the agent.",
              "Confidentiality: use NDAs and limit access to sensitive designs."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Buyer's agents are common in manufacturing hubs across Asia and are used by buyers in the Gulf, India, Europe and the Americas. For regulated products, ensure the agent understands the destination market's requirements."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Buyer's Agent matters",
        "paragraphs": [
          "A good agent reduces risk and effort, particularly for smaller buyers. A poor one can add cost and risk. Transparency and clear contracts are the key."
        ]
      },
      {
        "id": "example",
        "title": "Buyer's Agent example",
        "paragraphs": [
          "An importer in the Gulf hires a buying agent in Asia to shortlist factories, arrange samples and inspections and consolidate several suppliers' goods into one shipment."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Represents the buyer in sourcing and purchasing.",
          "Often used interchangeably with sourcing agent.",
          "Fee models vary; watch for conflicts of interest.",
          "Use contracts, NDAs and independent inspection.",
          "Keep control of supplier relationships and payments.",
          "Choose agents with relevant experience."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a buyer's agent?",
        "answer": "An agent who represents a buyer in purchasing."
      },
      {
        "question": "Is a buyer's agent the same as a sourcing agent?",
        "answer": "They are very similar."
      },
      {
        "question": "How are buyer's agents paid?",
        "answer": "By commission, fixed fee or margin."
      },
      {
        "question": "How do I avoid hidden commissions?",
        "answer": "Require disclosure and write it in the contract."
      },
      {
        "question": "Should I deal directly with suppliers?",
        "answer": "Ideally, with the agent's help, and keep records."
      }
    ],
    "related": [
      "Sourcing Agent",
      "Agent",
      "Global Sourcing",
      "Supplier Qualification",
      "Pre-Shipment Inspection (PSI)",
      "Consolidation"
    ],
    "cta": "Importing from multiple suppliers and need consolidated freight and documents? Contact Saudex Global."
  },
  "bill-of-exchange-draft": {
    "eyebrow": "Freight glossary",
    "title": "Bill of Exchange (Draft): Meaning, Parties, Sight vs Time Draft, Acceptance and Use in Trade | Saudex Global",
    "metaDescription": "A bill of exchange is a written order to pay a fixed sum on demand or at a set date. Learn the parties, sight vs usance drafts, how acceptance, aval and discounting work and how drafts are used in L/Cs and collections.",
    "summary": "A bill of exchange, also called a draft, is a written, unconditional order from one party to another to pay a fixed sum on demand or at a set future date.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Bill of Exchange?",
        "paragraphs": [
          "Bills of exchange are one of the oldest instruments in trade. They are used with letters of credit and documentary collections to set the payment amount and time. A draft can be negotiated or discounted, which gives sellers a way to turn a future payment into cash."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Bill of Exchange works",
        "subsections": [
          {
            "title": "The parties",
            "bullets": [
              "Drawer: the party that issues the draft, usually the exporter.",
              "Drawee: the party ordered to pay, such as the buyer or a bank.",
              "Payee: the party to be paid, often the drawer or its bank."
            ]
          },
          {
            "title": "Types",
            "bullets": [
              "Sight draft: payable on presentation.",
              "Time (usance) draft: payable at a stated date, for example 60 days after sight or 90 days after the bill of lading date.",
              "Clean draft: not accompanied by documents.",
              "Documentary draft: accompanied by shipping documents, as in a documentary collection or L/C."
            ]
          },
          {
            "title": "Key features",
            "bullets": [
              "Written and unconditional: it must not depend on conditions.",
              "Fixed sum: the amount and currency are stated.",
              "Signed by the drawer.",
              "Specific date or \"at sight\": it must be clear when payment is due."
            ]
          },
          {
            "title": "Acceptance",
            "paragraphs": [
              "When the drawee signs the draft as \"accepted\", it becomes legally bound to pay at maturity. A bank's acceptance is a strong promise. The accepted draft is called an acceptance."
            ]
          },
          {
            "title": "Aval",
            "paragraphs": [
              "An aval is a guarantee, often by a bank, written on the draft or attached to it, which guarantees payment by the drawee. It increases the security of a draft in a documentary collection."
            ]
          },
          {
            "title": "Discounting",
            "paragraphs": [
              "The holder can sell an accepted draft to a bank before maturity for less than its face value. The difference is the discount."
            ]
          },
          {
            "title": "Step by step in a documentary collection",
            "steps": [
              "The exporter draws a draft on the buyer.",
              "It sends the draft and shipping documents to its bank.",
              "The collecting bank presents them to the buyer.",
              "The buyer pays (sight draft) or accepts (time draft).",
              "At maturity, the buyer pays the accepted draft."
            ]
          },
          {
            "title": "Governing law",
            "paragraphs": [
              "Bills of exchange are governed by national laws, such as bills of exchange legislation in Singapore, Malaysia, India and many other countries, and by international conventions in some places. Requirements for form and endorsement can differ."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Drafts are used in trade across Asia, the Gulf, India, Europe and the Americas. Banks handle presentation, acceptance and collection under ICC rules for collections or under L/C terms."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Bill of Exchange matters",
        "paragraphs": [
          "It sets a clear, enforceable payment promise and can support trade financing. Errors in form or wording can make a draft unenforceable or cause disputes."
        ]
      },
      {
        "id": "example",
        "title": "Bill of Exchange example",
        "paragraphs": [
          "An exporter draws a 60-day draft on a buyer's bank under an L/C. The bank accepts it, and the exporter discounts the draft to receive cash before maturity."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A written order to pay a fixed sum.",
          "Parties: drawer, drawee and payee.",
          "Sight drafts pay immediately; time drafts pay later.",
          "Acceptance creates a binding promise to pay.",
          "An aval adds a guarantee.",
          "Drafts can be discounted for early cash."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a draft in trade?",
        "answer": "A written order to pay a sum on demand or at a future date."
      },
      {
        "question": "What is the difference between sight and time draft?",
        "answer": "Sight is payable on presentation; time is payable later."
      },
      {
        "question": "What does acceptance mean?",
        "answer": "The drawee agrees to pay at maturity."
      },
      {
        "question": "What is an aval?",
        "answer": "A bank guarantee on a draft."
      },
      {
        "question": "Can a draft be discounted?",
        "answer": "Yes, often with a bank."
      }
    ],
    "related": [
      "Documentary Collection",
      "Documents against Acceptance (D/A)",
      "Usance Letter of Credit",
      "Letter of Credit (L/C)",
      "Trade Finance",
      "Beneficiary"
    ],
    "cta": "Need help with drafts, collections or L/C documents for exports? Contact Saudex Global."
  },
  "beneficiary": {
    "eyebrow": "Freight glossary",
    "title": "Beneficiary in Trade Finance: Meaning in Letters of Credit, Guarantees and Payments | Saudex Global",
    "metaDescription": "A beneficiary is the party that receives payment or benefit under a letter of credit, guarantee or payment instruction. Learn the beneficiary's rights and duties, why names must match, transferable credits and assignment of proceeds.",
    "summary": "A beneficiary is the party that receives payment or benefit under a financial instrument such as a letter of credit, a bank guarantee or a payment instruction.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Beneficiary?",
        "paragraphs": [
          "In trade finance, the term is most often used for the seller or exporter named in a letter of credit. In a guarantee, it is the party protected by the guarantee. In a bank transfer, it is the person or company receiving the funds. The beneficiary's rights depend on complying with the terms of the instrument."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Beneficiary works",
        "subsections": [
          {
            "title": "In a letter of credit",
            "bullets": [
              "The beneficiary is named in the credit and has the right to present documents and be paid if they comply.",
              "The beneficiary must check the credit on receipt and ask for amendments if terms are unworkable.",
              "The name and address on documents, such as the invoice and bill of lading, must match the credit."
            ]
          },
          {
            "title": "Duties of the beneficiary",
            "steps": [
              "Review the credit and confirm that it matches the sales contract.",
              "Request amendments before shipment, if needed.",
              "Ship within the shipment period and meet the other terms.",
              "Prepare compliant documents and present them on time.",
              "Respond to discrepancy notices quickly."
            ]
          },
          {
            "title": "Transferable credits and assignment",
            "bullets": [
              "Transferable L/C: the first beneficiary can ask the bank to transfer all or part of the credit to a second beneficiary, such as a supplier, where the credit says it is transferable. This is often used by middlemen.",
              "Assignment of proceeds: the beneficiary can assign the right to receive proceeds to another party, such as a financier, even if the credit is not transferable. The right to present documents remains with the beneficiary."
            ]
          },
          {
            "title": "Beneficiary in other contexts",
            "bullets": [
              "Bank guarantee or standby: the beneficiary is the party that can make a demand.",
              "Bank transfer (T/T): the beneficiary is the account holder receiving funds, and the beneficiary's bank details must be accurate.",
              "Insurance: the beneficiary is the party entitled to claim."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Differences in the beneficiary's name, such as abbreviations or spelling",
              "Wrong address or country",
              "Shipping or presenting documents after the deadline",
              "Not checking the credit terms before production"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Exporters in Singapore, Malaysia, India and elsewhere should make sure their company name on the L/C matches their registration, and that the details match the invoice. Gulf banks pay close attention to exact names."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Beneficiary matters",
        "paragraphs": [
          "The beneficiary carries the burden of compliance. Small differences can lead to refusal of documents and delayed payment."
        ]
      },
      {
        "id": "example",
        "title": "Beneficiary example",
        "paragraphs": [
          "An exporter is named as the beneficiary in a letter of credit. It checks the terms, ships, prepares documents with the exact company name and presents them within the required time to receive payment."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Receives payment or benefit under an instrument.",
          "In an L/C, usually the seller.",
          "Must comply exactly with the credit.",
          "Names and addresses must match on all documents.",
          "Credits can be transferable or assigned.",
          "Check bank details in payment instructions."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Who is the beneficiary in an L/C?",
        "answer": "The seller or exporter."
      },
      {
        "question": "Can the beneficiary be changed?",
        "answer": "Only through transfer, if the credit is transferable, or by amendment."
      },
      {
        "question": "What is assignment of proceeds?",
        "answer": "Giving another party the right to receive the L/C payment."
      },
      {
        "question": "What if the beneficiary name is wrong?",
        "answer": "Request an amendment before shipping."
      },
      {
        "question": "Is the beneficiary the same as the applicant?",
        "answer": "No. The applicant is the buyer."
      }
    ],
    "related": [
      "Letter of Credit (L/C)",
      "Irrevocable Letter of Credit",
      "UCP 600",
      "Standby Letter of Credit",
      "Bank Guarantee",
      "Telegraphic Transfer (T/T)"
    ],
    "cta": "Want expert help reviewing L/Cs and presenting compliant documents? Contact Saudex Global."
  },
  "booking-confirmation": {
    "eyebrow": "Freight glossary",
    "title": "Booking Confirmation in Shipping: What It Includes, Cut-Offs, Free Time and What to Check | Saudex Global",
    "metaDescription": "A booking confirmation is the carrier's confirmation of space on a vessel or flight. Learn what it contains, how to check it, key cut-offs, free time and why a confirmed booking is not always a guarantee of loading.",
    "summary": "A booking confirmation is the carrier's or forwarder's confirmation that space has been reserved for your cargo on a specific vessel or flight.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Booking Confirmation?",
        "paragraphs": [
          "When you book a shipment, the carrier or forwarder replies with a booking confirmation, also called a booking note or booking advice. It states the terms of the reservation and gives a booking number used throughout the shipment, including for shipping instructions, VGM, tracking and release."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Booking Confirmation works",
        "subsections": [
          {
            "title": "What it includes",
            "bullets": [
              "Booking number and carrier",
              "Vessel name, voyage number and expected departure and arrival",
              "Port of loading and port of discharge",
              "Container type, size and quantity",
              "Cargo description and weight, as booked",
              "Cut-off dates and times: cargo, VGM, shipping instructions and documents",
              "Terminal and depot information, including where to collect or return containers",
              "Free time at origin and destination, where stated",
              "Special instructions, for example for dangerous goods or reefer settings"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The shipper requests space with cargo details and a preferred sailing.",
              "The carrier or forwarder confirms space and issues the booking confirmation.",
              "The shipper checks all details and requests corrections if needed.",
              "Empty containers are released, or cargo is arranged for delivery.",
              "The shipper meets all cut-offs and submits required data.",
              "The booking number is used on shipping instructions and the B/L."
            ]
          },
          {
            "title": "What to check carefully",
            "bullets": [
              "Vessel, voyage and dates against your delivery needs",
              "Ports and routing, including transhipment",
              "Container type and quantity",
              "Cut-off times at the terminal",
              "Free time and charges",
              "Names of shipper, consignee and notify party if shown",
              "Any dangerous goods or special cargo details"
            ]
          },
          {
            "title": "A booking is not always a guarantee",
            "paragraphs": [
              "Space can still be rolled if the vessel is full or if cut-offs are missed. Blank sailings and schedule changes can also affect your booking. Keep in touch with your forwarder, especially in busy seasons."
            ]
          },
          {
            "title": "Amendments and cancellations",
            "paragraphs": [
              "Changes to bookings, such as vessel, container size or destination, may involve fees. Cancellations close to the cut-off may lead to penalties or dead freight."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Booking practices are similar worldwide, but terminal cut-offs and documentation rules differ by port. In busy ports such as Singapore, Port Klang, Jebel Ali, Jeddah and Nhava Sheva, confirm the cut-offs for your terminal."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Booking Confirmation matters",
        "paragraphs": [
          "It sets the plan for the shipment. Errors in the booking can cause errors in the bill of lading, delays and extra cost."
        ]
      },
      {
        "id": "example",
        "title": "Booking Confirmation example",
        "paragraphs": [
          "A shipper receives a booking confirmation for a 40-foot container from Singapore to Jebel Ali. It shows the vessel, ETD, cargo cut-off, VGM cut-off and the depot for empty pick-up. The shipper delivers the container before cut-off and submits instructions using the booking number."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Confirms reserved space and key details.",
          "Provides the booking number used throughout.",
          "Check dates, ports, equipment and cut-offs.",
          "A booking can still be rolled.",
          "Amendments and cancellations may cost money.",
          "Keep it with your shipping documents."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a booking confirmation?",
        "answer": "A carrier's confirmation of reserved space."
      },
      {
        "question": "What is a booking number?",
        "answer": "A reference used for the shipment."
      },
      {
        "question": "Is a booking confirmation a guarantee?",
        "answer": "Not always; space can be rolled."
      },
      {
        "question": "What cut-offs appear on it?",
        "answer": "Cargo, VGM, documents and sometimes customs."
      },
      {
        "question": "Can I change a booking?",
        "answer": "Usually, but fees may apply."
      }
    ],
    "related": [
      "Cargo Cut-Off",
      "Shipping Instructions (SI)",
      "Verified Gross Mass (VGM)",
      "Rollover",
      "Shut Out",
      "Bill of Lading (B/L)"
    ],
    "cta": "Want clear booking confirmations and proactive schedule updates? Contact Saudex Global."
  },
  "bonded-warehouse": {
    "eyebrow": "Freight glossary",
    "title": "Bonded Warehouse: Meaning, How It Works, Benefits, Costs and Examples by Country | Saudex Global",
    "metaDescription": "A bonded warehouse is a customs-approved facility where imported goods can be stored without paying duty until release. Learn how it works, the benefits, the rules, who pays what and when to use one.",
    "summary": "A bonded warehouse is a customs-approved facility where imported goods can be stored without paying duty until they are released for local use or re-exported.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Bonded Warehouse?",
        "paragraphs": [
          "In a bonded warehouse, goods stay under customs control. Duties and taxes are suspended while the goods remain there. The warehouse operator holds a licence, keeps detailed records and may provide a bond or guarantee to customs. The importer pays duty only on the goods released into the domestic market."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Bonded Warehouse works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "Goods arrive and are declared for warehousing.",
              "They are moved to the bonded warehouse under customs control.",
              "The operator records stock in and out.",
              "Goods may be stored, repacked or handled within the permitted rules.",
              "When goods are needed locally, they are declared for release, and duty and taxes are paid.",
              "When goods are exported, they leave without local duty."
            ]
          },
          {
            "title": "Benefits",
            "bullets": [
              "Cash flow: duty is deferred until release.",
              "Flexibility: you can decide later whether goods go to the local market or are exported.",
              "Inventory buffer: useful for slow-moving or seasonal goods.",
              "Re-export support: goods can be shipped on to other countries without local duty."
            ]
          },
          {
            "title": "Costs and rules",
            "bullets": [
              "Storage and handling fees",
              "Licence conditions, security and record keeping",
              "Time limits on how long goods may stay",
              "Restrictions on what activities are allowed"
            ]
          },
          {
            "title": "Variations by country",
            "bullets": [
              "Malaysia: uses licensed warehouses and licensed manufacturing warehouses under customs rules.",
              "Singapore: supports licensed warehouses for dutiable goods and schemes such as the Zero-GST Warehouse Scheme for GST.",
              "UAE and Saudi Arabia: bonded areas and free zones near ports and airports provide similar benefits, with local rules.",
              "India: bonded warehouses allow storage under a warehousing bill of entry.",
              "United States: bonded warehouses and foreign-trade zones allow duty deferral."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Not following the time limits and conditions.",
              "Poor stock records, leading to audits and penalties.",
              "Misunderstanding GST or VAT treatment.",
              "Using the wrong customs procedure when releasing goods."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Bonded Warehouse matters",
        "paragraphs": [
          "For importers with high duty or long sales cycles, bonded storage can free up cash and reduce risk. It is a useful tool for regional distribution strategies."
        ]
      },
      {
        "id": "example",
        "title": "Bonded Warehouse example",
        "paragraphs": [
          "An importer stores goods in a bonded warehouse and pays duty only as stock is released to customers. Goods for customers in other countries are re-exported without local duty."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Customs-approved storage with duty deferred.",
          "Duty is paid on release to the local market.",
          "Records and conditions are strict.",
          "Rules vary by country.",
          "Useful for cash flow and re-export.",
          "Different from duty drawback, which refunds duty already paid."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a bonded warehouse?",
        "answer": "A customs-approved warehouse where duty is deferred."
      },
      {
        "question": "Who pays duty?",
        "answer": "The importer, when goods are released into the local market."
      },
      {
        "question": "Is a bonded warehouse the same as a free zone?",
        "answer": "Similar, but free zones are wider areas with broader activities."
      },
      {
        "question": "How long can goods stay?",
        "answer": "It depends on the country and licence conditions."
      },
      {
        "question": "Can I process goods in a bonded warehouse?",
        "answer": "Some limited activities are allowed."
      }
    ],
    "related": [
      "Licensed Warehouse (Malaysia)",
      "Licensed Manufacturing Warehouse (LMW)",
      "Foreign-Trade Zone (Free Trade Zone, FTZ)",
      "In-Bond",
      "Duty Drawback",
      "Warehousing"
    ],
    "cta": "Want bonded storage and re-export options in Southeast Asia or the Gulf? Contact Saudex Global."
  },
  "bill-of-entry": {
    "eyebrow": "Freight glossary",
    "title": "Bill of Entry (India): Meaning, Types, Filing on ICEGATE, Documents and Duties | Saudex Global",
    "metaDescription": "A bill of entry is the import declaration filed with customs, notably in India. Learn the types (home consumption, warehouse, ex-bond), advance filing, duties such as BCD and IGST, documents and common errors.",
    "summary": "A bill of entry is the import declaration that an importer or customs broker files with customs to clear imported goods, notably in India and some other countries.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Bill of Entry?",
        "paragraphs": [
          "In India, the bill of entry is the main customs document for imports. It records the goods, value, classification, origin and duties, and it is used for assessment and clearance. It is filed electronically through the customs system, often via ICEGATE."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Bill of Entry works",
        "subsections": [
          {
            "title": "Types",
            "bullets": [
              "Bill of entry for home consumption: for goods cleared for use in India, with duty paid.",
              "Bill of entry for warehousing: for goods stored in a bonded warehouse without paying duty at once.",
              "Ex-bond bill of entry: to clear goods from a warehouse into the domestic market."
            ]
          },
          {
            "title": "When it is filed",
            "paragraphs": [
              "It can be filed in advance of the arrival of the goods, within a set period before expected arrival, which helps speed up clearance. After arrival, it is processed for assessment and release."
            ]
          },
          {
            "title": "Documents usually needed",
            "bullets": [
              "Commercial invoice and packing list",
              "Bill of lading or air waybill",
              "Importer Exporter Code (IEC) and GST details",
              "Certificates of origin for preferential claims",
              "Licences, permits and certificates for regulated goods",
              "Insurance details if applicable"
            ]
          },
          {
            "title": "Duties and taxes"
          },
          {
            "title": "Common components include:",
            "bullets": [
              "Basic customs duty (BCD) and a social welfare surcharge",
              "Integrated GST (IGST), calculated on the assessable value plus duty",
              "Other duties, such as anti-dumping or safeguard duties for specific goods Rates depend on classification and may change, so check the current tariff."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The importer or customs broker prepares the bill of entry using the documents.",
              "It is submitted electronically with the HS code, value and origin.",
              "Customs assesses it, and may select it for examination or document checks.",
              "Duty and tax are paid.",
              "Customs issues the \"out of charge\" order, and goods are released.",
              "The importer collects the goods from the port or ICD."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "India is a large and growing market for imports. Exporters from Singapore, Malaysia, the Gulf and elsewhere should make sure invoices, descriptions and certificates match what the Indian importer files, and that the importer holds a valid IEC."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Bill of Entry matters",
        "paragraphs": [
          "Goods cannot be cleared without it. Errors in classification, valuation or documents can lead to delay, penalties or demands for extra duty."
        ]
      },
      {
        "id": "example",
        "title": "Bill of Entry example",
        "paragraphs": [
          "An Indian importer's customs broker files a bill of entry for goods arriving at Nhava Sheva. After assessment and payment of duty and IGST, customs releases the cargo."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "India's import declaration, filed electronically.",
          "Types: home consumption, warehouse and ex-bond.",
          "Advance filing is possible before arrival.",
          "Duty includes BCD and IGST, with other duties where relevant.",
          "Importer needs a valid IEC.",
          "Accurate documents and classification are essential."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a bill of entry?",
        "answer": "The import declaration filed with customs."
      },
      {
        "question": "Is a bill of entry the same as a bill of lading?",
        "answer": "No. A bill of entry is a customs document; a bill of lading is a transport document."
      },
      {
        "question": "Who files it?",
        "answer": "The importer or its customs broker."
      },
      {
        "question": "Can I file before the goods arrive?",
        "answer": "In India, yes, within the permitted period."
      },
      {
        "question": "What is IEC?",
        "answer": "The Importer Exporter Code needed for imports into India."
      }
    ],
    "related": [
      "Importer Exporter Code (IEC)",
      "Shipping Bill",
      "Customs Declaration",
      "Customs Clearance",
      "Preferential Duty",
      "Bonded Warehouse"
    ],
    "cta": "Exporting to India or sourcing from India? Contact Saudex Global for documentation and routing support."
  },
  "bunker-adjustment-factor-baf": {
    "eyebrow": "Freight glossary",
    "title": "Bunker Adjustment Factor (BAF): Fuel Surcharge Explained, How It Is Calculated and Other Ocean Surcharges | Saudex Global",
    "metaDescription": "BAF is a fuel surcharge that carriers add to ocean freight to cover changes in bunker prices. Learn how BAF works, how it appears on quotes, related surcharges such as LSS and emissions charges, and how to compare quotes.",
    "summary": "The Bunker Adjustment Factor (BAF) is a surcharge added to ocean freight rates to cover changes in the cost of fuel (bunkers) for the vessel.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Bunker Adjustment Factor (BAF)?",
        "paragraphs": [
          "Fuel is one of the largest costs for shipping lines, and fuel prices change often. Instead of changing the base rate each time, carriers add a BAF that reflects fuel price movements. It is usually quoted per container or per tonne, and updated periodically, for example monthly or quarterly, according to the carrier's formula."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Bunker Adjustment Factor (BAF) works",
        "subsections": [
          {
            "title": "How it appears",
            "bullets": [
              "A separate line on the quote or invoice, such as \"BAF\" or \"fuel surcharge\".",
              "Sometimes included in an all-in rate.",
              "May be shown per 20-foot and 40-foot container."
            ]
          },
          {
            "title": "What affects it",
            "bullets": [
              "Market bunker fuel prices",
              "Fuel consumption of vessels on the route",
              "Route length and speed",
              "The carrier's formula and review period"
            ]
          },
          {
            "title": "Related environmental and fuel surcharges",
            "bullets": [
              "Low sulphur surcharge (LSS): introduced after the IMO 2020 sulphur limit, to cover the cost of low-sulphur fuel. Many carriers have since merged it into BAF or base rates.",
              "Emissions-related surcharges: on routes touching the EU, carriers have introduced surcharges linked to the EU emissions trading system. Other regulatory or environmental charges may appear as rules change.",
              "Other surcharges: such as currency adjustment factor (CAF), peak season surcharge (PSS) and congestion surcharge."
            ]
          },
          {
            "title": "How to compare quotes",
            "steps": [
              "Check whether BAF and other surcharges are included or extra.",
              "Ask for an all-in rate, or a full list of surcharges.",
              "Note the validity period, because BAF can change.",
              "Compare total cost to the port or door.",
              "For contracts, check how BAF is adjusted and whether there is a cap or fixed amount."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "BAF levels differ by trade lane, vessel type and carrier. Rates for Asia to Gulf, Asia to Europe and transpacific services may have different surcharge structures. Confirm the current surcharges for your route."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Bunker Adjustment Factor (BAF) matters",
        "paragraphs": [
          "It can add a large share to the base freight and change between quote and shipment. Understanding it avoids confusion when comparing offers and budgeting landed cost."
        ]
      },
      {
        "id": "example",
        "title": "Bunker Adjustment Factor (BAF) example",
        "paragraphs": [
          "A quote shows base ocean freight of USD 1,000 per container plus BAF of USD 150 and other surcharges. The shipper compares the total with another quote that is all-in."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Surcharge for fuel cost changes.",
          "Quoted per container or tonne and updated periodically.",
          "May be separate or included in an all-in rate.",
          "Other surcharges include LSS, CAF, PSS and emissions-related charges.",
          "Check validity and what is included.",
          "Compare total cost, not only base freight."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is BAF in shipping?",
        "answer": "A fuel surcharge added to ocean freight."
      },
      {
        "question": "Is BAF negotiable?",
        "answer": "It often follows the carrier's tariff, but total cost can be negotiated."
      },
      {
        "question": "Is BAF included in the freight rate?",
        "answer": "Sometimes; check the quote."
      },
      {
        "question": "What is LSS?",
        "answer": "A low sulphur surcharge, often now merged into BAF."
      },
      {
        "question": "Why does BAF change?",
        "answer": "Because fuel prices and regulations change."
      }
    ],
    "related": [
      "Surcharge",
      "Currency Adjustment Factor (CAF)",
      "Peak Season Surcharge (PSS)",
      "Freight Rate",
      "Congestion Surcharge",
      "Landed Cost"
    ],
    "cta": "Need all-in, transparent ocean freight quotes? Contact Saudex Global."
  },
  "berth": {
    "eyebrow": "Freight glossary",
    "title": "Berth in Shipping: Meaning, Berth Window, Waiting Time and How Berth Delays Affect Cargo | Saudex Global",
    "metaDescription": "A berth is the place at a port where a vessel moors to load or unload. Learn what a berth window is, why vessels wait for a berth, and how berth delays affect free time, demurrage and delivery.",
    "summary": "A berth is the designated location at a port or terminal where a vessel moors to load and discharge cargo.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Berth?",
        "paragraphs": [
          "A berth is a section of the quay or jetty. Terminals assign berths based on vessel size, draft, cargo type and schedule. Each berth has equipment such as cranes, and a maximum vessel length and depth."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Berth works",
        "subsections": [
          {
            "title": "Berth window",
            "paragraphs": [
              "Terminals and carriers agree a berth window, which is the time slot when a vessel can use the berth. Liner services often have fixed windows. If the vessel arrives late or the terminal is busy, it may lose its window and wait for the next available berth."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The carrier or agent informs the terminal of the vessel's ETA and cargo plan.",
              "The terminal allocates a berth and a time window.",
              "The vessel arrives, and tugs and pilots guide it alongside.",
              "Cargo operations start, with cranes discharging and loading containers.",
              "The vessel completes operations and departs, freeing the berth."
            ]
          },
          {
            "title": "Waiting for a berth",
            "paragraphs": [
              "When berths are full, vessels wait at anchor. This is called waiting time or berth delay. It can cause:"
            ],
            "bullets": [
              "Late discharge and later availability of cargo",
              "Schedule disruption and possible blank sailings",
              "Shorter effective free time for importers",
              "Extra costs for carriers, which may result in congestion surcharges"
            ]
          },
          {
            "title": "Country notes",
            "bullets": [
              "Singapore: operates multiple terminals with high berth productivity and is developing Tuas Port as its next-generation port.",
              "Gulf ports: large terminals at Jebel Ali, Khalifa Port, Jeddah and Dammam manage berth windows for big mother vessels.",
              "India and Southeast Asia: berth availability can vary with volume, weather and equipment, so check carrier updates."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Berth matters",
        "paragraphs": [
          "Berth availability determines when cargo can be discharged and delivered. Importers should watch vessel updates and not assume the original ETA is guaranteed. Exporters should keep to cut-offs, because a vessel that loses its berth window may close or reopen cut-offs."
        ]
      },
      {
        "id": "example",
        "title": "Berth example",
        "paragraphs": [
          "A container ship arrives in Port Klang but its berth is occupied. It waits at anchor for two days, discharges late, and the consignee's free time starts from discharge, not from the original ETA."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A berth is the mooring space for a vessel at a port.",
          "Berth windows set when a vessel can use it.",
          "Waiting for a berth causes delays and extra cost.",
          "Track ETA and terminal updates.",
          "Free time normally runs from discharge.",
          "Congestion can lead to surcharges and rollovers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a berth in shipping?",
        "answer": "The place where a vessel moors to load or unload."
      },
      {
        "question": "What is a berth window?",
        "answer": "The scheduled time slot for a vessel at a berth."
      },
      {
        "question": "Why do ships wait for a berth?",
        "answer": "Because berths are occupied or equipment is not available."
      },
      {
        "question": "Who pays for berth delays?",
        "answer": "Usually the carrier bears vessel costs, but surcharges may pass some on."
      },
      {
        "question": "Does berth waiting affect my free time?",
        "answer": "Free time usually starts at discharge."
      }
    ],
    "related": [
      "Port",
      "Quay",
      "Port Congestion",
      "Estimated Time of Arrival (ETA)",
      "Free Time",
      "Congestion Surcharge"
    ],
    "cta": "Planning an import or export and worried about port delays? Talk to Saudex Global about routing and timing."
  },
  "blank-sailing": {
    "eyebrow": "Freight glossary",
    "title": "Blank Sailing: Meaning, Why Carriers Cancel Sailings and How to Protect Your Shipment | Saudex Global",
    "metaDescription": "A blank sailing is a cancelled scheduled sailing or port call. Learn why carriers blank sailings, how it differs from a rollover, how it affects delivery dates and letters of credit, and how to protect your cargo.",
    "summary": "A blank sailing is a scheduled vessel voyage or port call that a shipping line cancels.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Blank Sailing?",
        "paragraphs": [
          "Carriers publish schedules for their services, but they may cancel a sailing or skip a port to manage capacity, respond to weak demand or recover from delays. Cargo booked on that sailing is moved to another vessel."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Blank Sailing works",
        "subsections": [
          {
            "title": "Common reasons",
            "bullets": [
              "Lower demand, such as after peak seasons or holidays",
              "Capacity adjustments across a network or alliance",
              "Schedule recovery after delays or congestion",
              "Vessel repairs or operational problems",
              "Port restrictions or disruptions"
            ]
          },
          {
            "title": "What happens to your booking",
            "steps": [
              "The carrier announces the blank sailing, usually in advance, though sometimes at short notice.",
              "Your booking is moved to the next available sailing, or you are offered alternatives.",
              "Your ETD and ETA change, and cut-offs may change.",
              "You may need to update documents, delivery plans and customers."
            ]
          },
          {
            "title": "Effects",
            "bullets": [
              "Delays in delivery",
              "Problems with letters of credit if shipment dates are missed",
              "Extra storage or inventory costs",
              "Higher rates if capacity tightens"
            ]
          },
          {
            "title": "How to protect your shipment",
            "bullets": [
              "Book early and confirm the schedule with your forwarder.",
              "Ask for notifications of schedule changes.",
              "Check the L/C latest shipment date and ask the buyer for extensions if needed.",
              "Consider alternative carriers, ports or modes for urgent cargo.",
              "Keep safety stock for critical items.",
              "Avoid planning production and delivery with no time buffer."
            ]
          },
          {
            "title": "Blank sailing vs rollover",
            "paragraphs": [
              "A blank sailing cancels a voyage. A rollover moves cargo from a planned vessel to a later one because the vessel is full or the cargo missed the cut-off."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Blank sailings occur on routes worldwide, including Asia to Europe, Asia to the Middle East and transpacific. They are often more frequent when demand is weak or networks are being adjusted."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Blank Sailing matters",
        "paragraphs": [
          "It can disrupt supply plans even if you did everything right. Knowing how to react quickly reduces the impact."
        ]
      },
      {
        "id": "example",
        "title": "Blank Sailing example",
        "paragraphs": [
          "A carrier cancels a weekly service from Singapore to Jebel Ali for one week. The shipper's container moves to the following week's sailing, and the shipper informs the buyer of the new date."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A cancelled scheduled sailing or port call.",
          "Cargo is moved to a later sailing.",
          "Can affect L/C deadlines and delivery plans.",
          "Different from a rollover.",
          "Track schedule changes closely.",
          "Plan buffers for critical shipments."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a blank sailing?",
        "answer": "A cancelled scheduled sailing."
      },
      {
        "question": "Why do carriers blank sailings?",
        "answer": "To manage capacity or respond to operational issues."
      },
      {
        "question": "Will I be compensated?",
        "answer": "Usually not, unless the contract provides for it."
      },
      {
        "question": "How do I know about blank sailings?",
        "answer": "Your forwarder or carrier should notify you."
      },
      {
        "question": "Is it the same as a rollover?",
        "answer": "No. A rollover moves cargo; a blank sailing cancels a voyage."
      }
    ],
    "related": [
      "Rollover",
      "Shut Out",
      "Liner Shipping",
      "Transit Time",
      "Cargo Cut-Off",
      "Letter of Credit (L/C)"
    ],
    "cta": "Need dependable schedules and early alerts on your shipments? Talk to Saudex Global."
  },
  "break-bulk-cargo": {
    "eyebrow": "Freight glossary",
    "title": "Break Bulk Cargo: Meaning, Examples, How It Is Shipped and Break Bulk vs Container | Saudex Global",
    "metaDescription": "Break bulk cargo is shipped piece by piece, not in containers. Learn what qualifies, how it is loaded and priced, the risks and when to choose break bulk over containers.",
    "summary": "Break bulk cargo is general cargo shipped in individual pieces, such as bags, drums, crates, steel pipes and machinery, rather than in containers or loose in bulk.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Break Bulk Cargo?",
        "paragraphs": [
          "The term comes from \"breaking bulk\", the process of unloading a ship piece by piece. Break bulk cargo is loaded and unloaded item by item, usually with ship's gear or shore cranes, and stowed in the vessel's holds or on deck. It is used for cargo that is too large, heavy or awkward for containers, or when containers are not available. Typical examples include steel coils, pipes, timber, heavy machinery, generators, vehicles and large industrial parts."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Break Bulk Cargo works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "The shipper provides cargo details: dimensions, weight, packing, lifting points and handling needs.",
              "The forwarder or carrier plans the stowage and chooses the vessel and port.",
              "Cargo is delivered to the port, and cargo is marked, tallied and inspected.",
              "Stevedores load the cargo using cranes, then lash and secure it.",
              "The vessel sails, and the carrier issues a bill of lading.",
              "At destination, the cargo is discharged piece by piece, checked and delivered."
            ]
          },
          {
            "title": "How it is priced",
            "paragraphs": [
              "Break bulk is often priced per revenue ton, which is whichever is greater of weight in tonnes or volume in cubic metres. Charges also include stevedoring, lashing, dunnage, wharfage, storage and any special equipment. Costs are usually higher per unit than containerised freight."
            ]
          },
          {
            "title": "Risks and handling",
            "bullets": [
              "More handling means higher risk of damage.",
              "Weather exposure for cargo stowed on deck.",
              "Slower loading and discharge.",
              "Need for correct lashing, dunnage and lifting plans.",
              "Cargo may need protection against rust and moisture."
            ]
          },
          {
            "title": "Break bulk vs containers vs bulk",
            "bullets": [
              "Break bulk: individual pieces handled separately.",
              "Container cargo: goods inside a sealed container handled as one unit.",
              "Bulk cargo: loose commodity such as grain or coal loaded without packaging."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Break Bulk Cargo matters",
        "paragraphs": [
          "For oversize, heavy or unusual cargo, break bulk may be the only practical option, or the cheapest. But it needs more planning than containers. Early discussion with the forwarder about dimensions, lifting and stowage avoids surprises. Cargo insurance is particularly important."
        ]
      },
      {
        "id": "example",
        "title": "Break Bulk Cargo example",
        "paragraphs": [
          "A project company ships steel pipes from Singapore to Jubail. The pipes are loaded individually onto a general cargo vessel, secured with lashing and shored with dunnage. At destination, they are discharged by crane and delivered to the project site."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Shipped piece by piece, not in containers.",
          "Suited to heavy, large or awkward cargo.",
          "Priced by revenue ton plus handling charges.",
          "Needs careful lashing, dunnage and planning.",
          "Higher damage and delay risk than containers.",
          "Insure and document condition at loading."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is break bulk cargo?",
        "answer": "Cargo shipped as individual pieces, not in containers."
      },
      {
        "question": "What is the difference between break bulk and bulk cargo?",
        "answer": "Break bulk is packaged pieces; bulk cargo is loose commodity."
      },
      {
        "question": "Why use break bulk?",
        "answer": "For cargo that does not fit in containers or is too heavy."
      },
      {
        "question": "How is break bulk priced?",
        "answer": "Usually per revenue ton plus handling charges."
      },
      {
        "question": "Is break bulk more risky?",
        "answer": "More handling can raise damage risk, so good packing and insurance matter."
      }
    ],
    "related": [
      "Bulk Cargo",
      "Project Cargo and Heavy Lift",
      "Lashing",
      "Dunnage",
      "OOG (Out of Gauge)",
      "Revenue Ton"
    ]
  },
  "bulk-cargo": {
    "eyebrow": "Freight glossary",
    "title": "Bulk Cargo: Dry and Liquid Bulk Explained, Vessels, Documents and Bulk vs Break Bulk | Saudex Global",
    "metaDescription": "Bulk cargo is loose, unpackaged commodity cargo like grain, coal, ore and oil carried in vessel holds or tanks. Learn the types, vessels, charter terms and documents.",
    "summary": "Bulk cargo is loose, unpackaged commodity cargo, such as grain, coal, iron ore and oil, loaded directly into a vessel's hold or tank.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Bulk Cargo?",
        "paragraphs": [
          "Bulk cargo is shipped in large volumes of uniform material. It is poured, pumped or loaded by conveyor, grab or pipeline rather than packed in boxes or containers. It forms a large share of the world's seaborne trade by tonnage."
        ],
        "subsections": [
          {
            "title": "Main types",
            "bullets": [
              "Dry bulk: grain, sugar, coal, iron ore, bauxite, cement and fertiliser.",
              "Liquid bulk: crude oil, refined products, chemicals, vegetable oils and liquefied gases, carried in tankers."
            ]
          }
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Bulk Cargo works",
        "subsections": [
          {
            "title": "Vessels",
            "bullets": [
              "Bulk carriers: ships with large holds for dry bulk. They come in size classes such as Handysize, Supramax, Panamax and Capesize.",
              "Tankers: ships for liquid bulk."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The buyer and seller agree the sale contract, with quality and quantity specifications and Incoterms.",
              "A vessel is chartered, voyage or time charter, under a charter party.",
              "The cargo is loaded at the port using conveyors, grabs or pipelines.",
              "Surveyors check quantity (draft survey), quality (sampling) and cleanliness of holds.",
              "The vessel sails, and the master issues a bill of lading.",
              "At the discharge port, the cargo is unloaded and checked again.",
              "Laytime and demurrage or despatch are calculated under the charter party."
            ]
          },
          {
            "title": "Key documents",
            "bullets": [
              "Sales contract and charter party",
              "Bill of lading",
              "Certificate of quality and quantity (such as certificate of analysis or weight certificate)",
              "Phytosanitary or fumigation certificate, for agricultural cargo",
              "Customs declarations"
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "Quality or quantity disputes.",
              "Contamination from previous cargoes.",
              "Moisture damage or cargo shift.",
              "Delays leading to demurrage.",
              "Price volatility in commodity markets."
            ]
          },
          {
            "title": "Bulk in containers",
            "paragraphs": [
              "Some dry bulk can be shipped in containers using liners or bags, and liquids in flexitanks or ISO tanks. This suits smaller quantities."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Bulk Cargo matters",
        "paragraphs": [
          "Bulk shipping is the cheapest way to move large volumes of raw materials. It is a specialised area with its own contracts and terms, so experienced advisers and surveyors are important. Small differences in quantity or quality can have large financial effects."
        ]
      },
      {
        "id": "example",
        "title": "Bulk Cargo example",
        "paragraphs": [
          "A trader buys 30,000 tonnes of wheat for delivery to a Gulf port. A bulk carrier is chartered, the cargo is loaded and surveyed, and a bill of lading and quality certificate are issued. At discharge, quantity is verified, and laytime is calculated."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Loose commodity cargo, dry or liquid.",
          "Carried by bulk carriers or tankers.",
          "Governed by sales contracts and charter parties.",
          "Surveys and certificates are critical.",
          "Laytime and demurrage affect cost.",
          "Different from break bulk and containers."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is bulk cargo?",
        "answer": "Loose, unpackaged commodity cargo."
      },
      {
        "question": "What is dry bulk?",
        "answer": "Solid commodities such as grain, coal and ore."
      },
      {
        "question": "What is the difference between bulk and break bulk?",
        "answer": "Break bulk is packaged pieces; bulk is loose."
      },
      {
        "question": "What is a charter party?",
        "answer": "The contract for hiring a vessel."
      },
      {
        "question": "Can bulk go in containers?",
        "answer": "Smaller quantities can, with liners or flexitanks."
      }
    ],
    "related": [
      "Break Bulk Cargo",
      "Laytime",
      "Notice of Readiness (NOR)",
      "Demurrage",
      "Commodity Trading",
      "ISO Tank and Flexitank"
    ]
  },
  "bank-guarantee": {
    "eyebrow": "Freight glossary",
    "title": "Bank Guarantee: Meaning, Types, How It Works and Bank Guarantee vs Letter of Credit | Saudex Global",
    "metaDescription": "A bank guarantee is a bank's promise to pay a beneficiary if the applicant fails to meet its obligations. Learn the types, process, costs and differences from an L/C.",
    "summary": "A bank guarantee is a written undertaking by a bank to pay a beneficiary a stated amount if the bank's customer, the applicant, fails to meet a contractual obligation.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Bank Guarantee?",
        "paragraphs": [
          "A bank guarantee gives the beneficiary comfort that it will be compensated if the applicant defaults. It is common in trade, tenders, construction and customs bonding. The bank is the guarantor. If the beneficiary makes a valid claim, the bank pays and then recovers the amount from the applicant."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Bank Guarantee works",
        "subsections": [
          {
            "title": "The parties",
            "bullets": [
              "Applicant: the customer who asks the bank to issue the guarantee.",
              "Issuing bank (guarantor): promises to pay if the applicant defaults.",
              "Beneficiary: receives the guarantee and can claim under it."
            ]
          },
          {
            "title": "Common types",
            "bullets": [
              "Bid or tender guarantee: shows the bidder will sign the contract if it wins.",
              "Performance guarantee: covers failure to perform the contract.",
              "Advance payment guarantee: protects a buyer who pays upfront if the seller fails to deliver.",
              "Payment guarantee: assures the seller of payment.",
              "Customs guarantee: covers duties and taxes owed to customs."
            ]
          },
          {
            "title": "Conditional vs on-demand",
            "bullets": [
              "Conditional guarantee: the beneficiary must prove default before the bank pays.",
              "On-demand (first demand) guarantee: the bank pays on a compliant written demand, often without proof of default. Many international guarantees follow the ICC's Uniform Rules for Demand Guarantees (URDG 758)."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The parties agree to use a guarantee and its terms.",
              "The applicant asks its bank to issue it and may provide collateral or use a credit line.",
              "The bank issues the guarantee and sends it to the beneficiary, directly or through an advising bank.",
              "The beneficiary holds the guarantee until expiry or release.",
              "If there is default, the beneficiary submits a claim that complies with the guarantee's wording.",
              "The bank pays, and the applicant reimburses the bank."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Bank Guarantee matters",
        "paragraphs": [
          "It lowers counterparty risk and may be a requirement of a contract, tender or customs authority. For the applicant, it uses up credit lines or ties up cash, and it incurs fees. Careful wording matters, because the claim conditions, amount and expiry date decide whether the beneficiary can recover. A bank guarantee differs from a documentary L/C, which pays against compliant shipping documents in the normal course of the deal. A guarantee is usually a back-up that pays only if something goes wrong."
        ]
      },
      {
        "id": "example",
        "title": "Bank Guarantee example",
        "paragraphs": [
          "A buyer pays a supplier a 30% advance. The supplier provides an advance payment guarantee from its bank. If the supplier fails to deliver, the buyer can claim the advance back from the bank."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A bank's promise to pay if the applicant defaults.",
          "Many types: bid, performance, advance payment, payment and customs.",
          "Check whether it is conditional or on demand.",
          "Note the amount, expiry date and claim process.",
          "Costs include fees and collateral.",
          "Different from an L/C, which pays against documents."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a bank guarantee?",
        "answer": "A bank's promise to pay if a customer fails to meet an obligation."
      },
      {
        "question": "What is the difference between a bank guarantee and a letter of credit?",
        "answer": "A guarantee pays on default; an L/C pays against compliant documents."
      },
      {
        "question": "What is an on-demand guarantee?",
        "answer": "One that the bank pays on a compliant demand, usually without proof of default."
      },
      {
        "question": "How long is a bank guarantee valid?",
        "answer": "Until its expiry date or release."
      },
      {
        "question": "Who pays the fee?",
        "answer": "The applicant, usually."
      }
    ],
    "related": [
      "Standby Letter of Credit",
      "Performance Bond",
      "Customs Bond",
      "Letter of Credit (L/C)",
      "Advance Payment"
    ]
  },
  "back-to-back-letter-of-credit": {
    "eyebrow": "Freight glossary",
    "title": "Back-to-Back Letter of Credit: How It Works for Traders, Risks and vs Transferable L/C | Saudex Global",
    "metaDescription": "A back-to-back L/C lets a trader pay a supplier using the buyer's L/C as security. Learn the steps, alignment rules, risks and how it differs from a transferable L/C.",
    "summary": "A back-to-back letter of credit is a second L/C that a trader's bank issues to its supplier, based on and supported by the first L/C that the trader received from the end buyer.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Back-to-Back Letter of Credit?",
        "paragraphs": [
          "Trading companies buy from suppliers and sell to buyers, often without enough capital to pay the supplier upfront. In a back-to-back structure, the buyer's bank issues a master L/C to the trader. The trader then asks its own bank to issue a second L/C to the supplier, using the master L/C as security. The two credits are separate contracts, even though they are linked in practice."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Back-to-Back Letter of Credit works",
        "subsections": [
          {
            "title": "The two credits",
            "bullets": [
              "Master (first) L/C: from the end buyer's bank to the trader. It is not transferable.",
              "Back-to-back (second) L/C: from the trader's bank to the supplier."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The buyer's bank issues a master L/C in favour of the trader.",
              "The trader's bank reviews it and agrees to issue a back-to-back L/C.",
              "The trader's bank issues the second L/C to the supplier, with an amount, shipment date and expiry earlier than the master.",
              "The supplier ships the goods and presents documents under the second L/C.",
              "The trader substitutes its own invoice and draft for the supplier's, and keeps the margin.",
              "The trader presents the documents under the master L/C.",
              "The buyer's bank pays the trader, and the trader repays its bank."
            ]
          },
          {
            "title": "Alignment rules"
          },
          {
            "title": "The second L/C must fit inside the master L/C. Typically:",
            "bullets": [
              "The amount is lower, leaving the trader's margin.",
              "The shipment and expiry dates are earlier, to leave time to present under the master.",
              "The goods, shipping terms and documents are consistent.",
              "The documents that the supplier provides must satisfy the master L/C."
            ]
          },
          {
            "title": "Risks",
            "bullets": [
              "Discrepancies in the supplier's documents can cause the master L/C to be refused, leaving the trader exposed.",
              "Timing gaps if the supplier ships late or presents late.",
              "The trader's bank may require collateral or have strict conditions.",
              "The buyer's bank or country risk affects whether the master L/C is paid."
            ]
          },
          {
            "title": "Back-to-back vs transferable L/C",
            "bullets": [
              "Back-to-back: a new, separate L/C issued by the trader's bank. The supplier does not see the buyer's identity unless the documents show it.",
              "Transferable L/C: the original L/C is transferred, in whole or in part, to the second beneficiary under the same credit."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Back-to-Back Letter of Credit matters",
        "paragraphs": [
          "It lets traders fund purchases and protect their margin without their own capital. But it needs careful alignment and strong document checking. Banks treat it as higher risk and charge fees accordingly."
        ]
      },
      {
        "id": "example",
        "title": "Back-to-Back Letter of Credit example",
        "paragraphs": [
          "A trader receives a USD 100,000 L/C from a buyer. Its bank issues a USD 80,000 L/C to the supplier, with an earlier expiry. The supplier ships and presents compliant documents. The trader replaces the invoice with its own, presents the documents under the master L/C and is paid, keeping the margin."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Two separate L/Cs linked in practice.",
          "The master L/C must allow the structure and not be restricted.",
          "The second L/C needs earlier dates and a lower amount.",
          "Document discrepancies are the main risk.",
          "Different from a transferable L/C.",
          "Banks may require collateral or approval."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a back-to-back L/C?",
        "answer": "A second L/C issued to a supplier using the first L/C as security."
      },
      {
        "question": "Who uses it?",
        "answer": "Trading companies and intermediaries."
      },
      {
        "question": "What is the difference between back-to-back and transferable L/C?",
        "answer": "Back-to-back creates a new credit; transferable passes rights under the original credit."
      },
      {
        "question": "What is the main risk?",
        "answer": "Discrepancies that cause the master L/C to be refused."
      },
      {
        "question": "Does the supplier know the buyer?",
        "answer": "Not necessarily; the trader may substitute documents."
      }
    ],
    "related": [
      "Letter of Credit (L/C)",
      "Beneficiary",
      "Irrevocable Letter of Credit",
      "Trade Finance",
      "Commercial Invoice"
    ]
  },
}
