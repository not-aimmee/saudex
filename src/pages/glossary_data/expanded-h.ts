import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "harmonized-system-code-hs-code": {
    "eyebrow": "Freight glossary",
    "title": "HS Code (Harmonized System): Meaning, Structure and How to Classify Goods | Saudex Global",
    "metaDescription": "An HS code is the international code customs uses to classify goods and set duty. Learn the structure, how to find your code and the mistakes that cost importers money.",
    "summary": "The Harmonized System (HS) code is an internationally standardised number used by customs to classify traded goods, determine duty rates and apply regulations and statistics.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Harmonized System Code (HS Code)?",
        "paragraphs": [
          "The HS is maintained by the World Customs Organization (WCO) and used by more than 200 countries. Every product, from live animals to machinery, has a place in the system. The first six digits are the same worldwide. Countries add further digits for their own tariffs, so you may see 8-digit codes in ASEAN (AHTN), 10-digit codes in the US (HTS) and other national lengths. You will see HS codes on commercial invoices, customs declarations, certificates of origin and freight quotes."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Harmonized System Code (HS Code) works",
        "subsections": [
          {
            "title": "The structure",
            "bullets": [
              "Chapter (2 digits): the broad product group, such as chapter 85 for electrical machinery.",
              "Heading (4 digits): a more specific group within the chapter.",
              "Subheading (6 digits): the international level that all countries share.",
              "National digits (7 onwards): added by each country for tariff and statistical lines."
            ]
          },
          {
            "title": "How classification is decided",
            "paragraphs": [
              "Customs applies the General Rules of Interpretation (GRI) in order. In practice this means looking at the heading text and section or chapter notes first, then how to treat mixtures, sets and incomplete or unassembled goods, and finally which heading fits best if there is still doubt. The product's material, function, use and form all matter."
            ]
          },
          {
            "title": "Steps to find your HS code",
            "steps": [
              "Describe the product precisely: what it is made of, what it does, how it is used.",
              "Search the national tariff schedule of the importing country.",
              "Read the notes at section and chapter level.",
              "Compare with similar goods and any published rulings.",
              "Confirm with your customs broker or request an advance ruling if the stakes are high."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Harmonized System Code (HS Code) matters",
        "paragraphs": [
          "The HS code decides your duty rate, whether an import permit or licence is needed, whether you qualify for preferential rates under trade agreements, and whether anti-dumping duties apply. An incorrect code can lead to underpaid or overpaid duty, penalties, shipment holds and rejected certificates of origin. The WCO amends the HS every few years. A new edition (HS 2027) is scheduled to take effect on 1 January 2027, so classification of some goods may change. Check with your customs authority before shipping. Under free trade agreements such as ATIGA and RCEP, the HS code must also match on the invoice and origin document, otherwise the preference claim may be refused."
        ]
      },
      {
        "id": "example",
        "title": "Harmonized System Code (HS Code) example",
        "paragraphs": [
          "An importer brings in plastic storage boxes. The goods are classified by material and form rather than by their intended use in the kitchen. The broker finds the matching heading, confirms the national tariff line and uses the code on the invoice and declaration. The duty rate under that code is applied to the customs value."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Six digits are global; the rest are national.",
          "Classification depends on what the product is, not just what the supplier calls it.",
          "The same code must appear consistently across documents.",
          "Wrong classification causes duty errors and penalties.",
          "Seek a binding ruling for complex or high-value goods.",
          "Check for HS updates when a new edition takes effect."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Who decides the HS code?",
        "answer": "The importer or exporter declares it; customs can review and change it."
      },
      {
        "question": "Can the same product have different HS codes in different countries?",
        "answer": "The first six digits should match, but national digits can differ."
      },
      {
        "question": "Is an HS code the same as a tariff code?",
        "answer": "The HS code is the base; the tariff code is the national extension."
      },
      {
        "question": "How often does the HS change?",
        "answer": "Roughly every five years."
      },
      {
        "question": "What if my supplier gives me an HS code?",
        "answer": "Use it as a reference only; the importing country's classification is what counts."
      }
    ],
    "related": [
      "ASEAN Harmonised Tariff Nomenclature (AHTN)",
      "Harmonized Tariff Schedule (HTS)",
      "Duty and Tariff",
      "WCO (World Customs Organization)",
      "Rules of Origin"
    ]
  },
  "handling-charges": {
    "eyebrow": "Freight glossary",
    "title": "Handling Charges in Freight: What They Cover, Forwarder Handling Fee vs THC, LCL and Air Handling and How to Compare | Saudex Global",
    "metaDescription": "Handling charges are fees for moving and processing cargo at origin or destination. Learn what they cover, how forwarder handling fees differ from terminal handling charges, how LCL and air freight handling are charged and how to read them on quotes.",
    "summary": "Handling charges are fees for loading, unloading, moving and processing cargo at origin or destination.",
    "sections": [
      {
        "id": "definition",
        "title": "What are Handling Charges?",
        "paragraphs": [
          "\"Handling charges\" is a broad term that appears in several forms on freight quotes and invoices. It can refer to charges at terminals, warehouses and airports, or to a forwarder's fee for administrative and handling services. Because the term is used loosely, always check what a particular handling charge covers."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Handling Charges work",
        "subsections": [
          {
            "title": "Types of handling charges",
            "bullets": [
              "Terminal handling charge (THC): charged by carriers for container handling at the port terminal, at origin and destination.",
              "Forwarder handling fee: a fee charged by a forwarder or its agent for services such as arranging release, handling documents and coordination at origin or destination.",
              "Origin handling and destination handling (LCL): charges for consolidation, devanning, CFS handling and release for LCL shipments.",
              "Airport handling charges: charges by airlines or ground handlers for handling cargo at airports, including screening, build-up and release.",
              "Warehouse handling: charges for receiving, storing, picking and dispatching."
            ]
          },
          {
            "title": "Handling charges vs THC",
            "paragraphs": [
              "THC is a specific carrier or terminal charge for containers. A handling charge from a forwarder is a service fee that may be separate from THC. Do not assume they are the same, and check that you are not charged twice for the same service."
            ]
          },
          {
            "title": "How handling is charged",
            "bullets": [
              "Per container, per shipment or per bill of lading",
              "Per cubic metre, tonne or kilogram for LCL and air freight",
              "Per pallet or per carton in warehouses",
              "A fixed fee or a minimum charge"
            ]
          },
          {
            "title": "Step by step: reading handling charges",
            "steps": [
              "List all charges at origin and destination on the quote.",
              "Identify which are THC, which are forwarder fees and which are other handling charges.",
              "Ask for descriptions of any unclear charges.",
              "Check whether the quote includes handling at both ends.",
              "Compare with other quotes on the same basis.",
              "Review the final invoice for duplicates or additions."
            ]
          },
          {
            "title": "Common issues",
            "bullets": [
              "Vague descriptions such as \"handling\" with no explanation",
              "Duplicate charges for similar services",
              "Differences between origin and destination charges",
              "Handling fees that increase with delays or special cargo",
              "Missing destination handling in quotes for the shipper"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Handling charges vary widely between ports and airports in Singapore, Malaysia, the Gulf, India and elsewhere. LCL destination handling can be significant, so ask for the full breakdown before you agree to a rate."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Handling Charges matter",
        "paragraphs": [
          "They form a large part of local costs and can make a low base rate more expensive in total. Transparent quotes help you compare accurately."
        ]
      },
      {
        "id": "example",
        "title": "Handling Charges example",
        "paragraphs": [
          "A forwarder's LCL quote shows ocean freight, origin handling, destination handling and a documentation fee. The shipper compares these with another quote that bundles them into one rate."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Fees for cargo handling and processing.",
          "Can mean THC, forwarder fees, LCL handling or airport handling.",
          "Different from THC, but sometimes confused.",
          "Charged per container, shipment, weight or volume.",
          "Check for duplicates and vague descriptions.",
          "Compare total local charges."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What are handling charges?",
        "answer": "Fees for handling cargo at origin or destination."
      },
      {
        "question": "Are handling charges the same as THC?",
        "answer": "No. THC is a specific terminal charge for containers."
      },
      {
        "question": "Who pays handling charges?",
        "answer": "The shipper or consignee, depending on terms."
      },
      {
        "question": "Why do LCL shipments have handling charges?",
        "answer": "Because cargo is consolidated and deconsolidated."
      },
      {
        "question": "Can I negotiate handling charges?",
        "answer": "Sometimes, especially with a forwarder."
      }
    ],
    "related": [
      "Terminal Handling Charge (THC)",
      "Documentation Fee",
      "Deconsolidation",
      "Container Freight Station (CFS)",
      "Surcharge",
      "Freight Quote"
    ],
    "cta": "Want a clear breakdown of handling and local charges at both ends? Contact Saudex Global."
  },
  "haulage": {
    "eyebrow": "Freight glossary",
    "title": "Haulage: Meaning, Carrier Haulage vs Merchant Haulage, Costs and How to Choose | Saudex Global",
    "metaDescription": "Haulage is the transport of goods by road or rail. Learn the difference between carrier haulage and merchant haulage, how haulage charges are built up, the documents involved and how to choose the right arrangement.",
    "summary": "Haulage is the transport of goods by road or rail, usually over land.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Haulage?",
        "paragraphs": [
          "In freight, haulage often means moving containers between ports, depots, warehouses and customers. It also covers general road freight. The word is most common in the UK, Asia and the Middle East. The company that performs it is called a haulier or haulage company."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Haulage works",
        "subsections": [
          {
            "title": "Carrier haulage vs merchant haulage",
            "bullets": [
              "Carrier haulage: the shipping line arranges and pays for the inland leg as part of the transport contract. The price is often included in the freight or shown as inland haulage charges. The carrier is responsible for the container during the inland leg.",
              "Merchant haulage: the cargo owner or its forwarder arranges the inland leg with its own haulier. The shipper or consignee has more control over the timing and cost, and takes responsibility for the leg."
            ]
          },
          {
            "title": "Step by step: import merchant haulage",
            "steps": [
              "The consignee clears the container and obtains the delivery order.",
              "It books a haulier and informs it of the terminal appointment.",
              "The haulier collects the container and delivers it.",
              "The consignee unloads and returns the empty to the carrier's depot."
            ]
          },
          {
            "title": "What affects haulage cost",
            "bullets": [
              "Distance and route",
              "Container size and weight",
              "Waiting time and loading or unloading time",
              "Fuel surcharges and road tolls",
              "Special equipment, such as tipping chassis or tail lifts",
              "Cross-border formalities and permits",
              "Peak periods and driver availability"
            ]
          },
          {
            "title": "Documents",
            "bullets": [
              "Delivery order or release",
              "Consignment note or waybill",
              "Customs documents for cross-border moves",
              "Proof of delivery"
            ]
          },
          {
            "title": "Choosing between carrier and merchant haulage",
            "bullets": [
              "Carrier haulage: simpler, one contact; may be less flexible on timing.",
              "Merchant haulage: more control and sometimes lower cost; requires coordination and responsibility for delays and damage."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Haulage between Singapore and Malaysia crosses the causeway and Second Link and involves customs and immigration processes. In the Gulf, road haulage across borders, such as between Saudi Arabia, the UAE, Bahrain and Oman, needs attention to permits, truck rules and customs transit procedures. In India, haulage links ports to inland depots and factories, sometimes using dedicated rail corridors."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Haulage matters",
        "paragraphs": [
          "It affects total door-to-door cost and delivery time. Clear terms on who arranges and pays for haulage avoid disputes."
        ]
      },
      {
        "id": "example",
        "title": "Haulage example",
        "paragraphs": [
          "A shipper arranges merchant haulage to collect an export container from the depot, deliver it to its factory and then take the loaded container to the port."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Road or rail transport of goods and containers.",
          "Carrier haulage is arranged by the shipping line; merchant haulage by the cargo owner.",
          "Costs depend on distance, time and special requirements.",
          "Cross-border haulage needs customs and permits.",
          "Include haulage in landed cost.",
          "Related terms include drayage and inland haulage."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is haulage?",
        "answer": "Transport of goods by road or rail."
      },
      {
        "question": "What is merchant haulage?",
        "answer": "Inland transport arranged by the cargo owner."
      },
      {
        "question": "What is carrier haulage?",
        "answer": "Inland transport arranged by the shipping line."
      },
      {
        "question": "Which is cheaper?",
        "answer": "It depends on the route and contract; compare quotes."
      },
      {
        "question": "Is haulage included in ocean freight?",
        "answer": "Only if the quote says so."
      }
    ],
    "related": [
      "Inland Haulage",
      "Drayage",
      "Land Freight",
      "Pickup and Delivery (P&D)",
      "Pre-Carriage",
      "Full Truckload (FTL) and Less than Truckload (LTL)"
    ],
    "cta": "Need trucking and haulage across Singapore, Malaysia, the Gulf or India? Contact Saudex Global."
  },
  "house-air-waybill-hawb": {
    "eyebrow": "Freight glossary",
    "title": "House Air Waybill (HAWB): Meaning, HAWB vs MAWB, What It Contains and Common Errors | Saudex Global",
    "metaDescription": "A house air waybill is issued by a freight forwarder to the shipper for an air shipment. Learn how it works under a master air waybill, what it contains, why customs and airlines need it and the errors to avoid.",
    "summary": "A house air waybill (HAWB) is the transport document issued by a freight forwarder to the shipper for an air shipment, covering that shipper's cargo within a larger consolidation.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a House Air Waybill?",
        "paragraphs": [
          "When a forwarder consolidates cargo from several shippers into one air shipment, the airline issues a master air waybill to the forwarder. The forwarder then issues a house air waybill to each shipper. The HAWB is the contract between the forwarder and its customer. It names the real shipper and consignee, and it identifies the specific cargo."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a House Air Waybill works",
        "subsections": [
          {
            "title": "What it contains",
            "bullets": [
              "HAWB number and the related MAWB number",
              "Shipper and consignee names and addresses",
              "Airports of departure and destination",
              "Number of pieces, gross and chargeable weight",
              "Description of goods and any special handling codes",
              "Rates and charges, if shown, and prepaid or collect status",
              "Declared values for carriage and customs, where required"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "The shipper gives the forwarder cargo details and documents.",
              "The forwarder prepares the HAWB and issues it to the shipper.",
              "The forwarder consolidates cargo and receives the MAWB from the airline.",
              "Airline, customs and handling agents use the house data in manifests and screening messages.",
              "At destination, the forwarder's agent breaks down the consolidation and releases each shipment against its HAWB.",
              "The consignee collects the cargo and pays any destination charges."
            ]
          },
          {
            "title": "Why customs and airlines need HAWB data",
            "paragraphs": [
              "Many customs authorities require house-level data before arrival, in addition to the master data. Missing or inaccurate house data can cause holds. Accurate shipper and consignee details, descriptions and weights are important."
            ]
          },
          {
            "title": "HAWB vs MAWB",
            "bullets": [
              "HAWB: forwarder to shipper; identifies individual cargo.",
              "MAWB: airline to forwarder; covers the whole consolidation."
            ],
            "paragraphs": [
              "The two numbers are linked in the manifest and in tracking."
            ]
          },
          {
            "title": "Common errors",
            "bullets": [
              "Wrong or incomplete consignee details",
              "Vague cargo descriptions",
              "Weights or piece counts that do not match the cargo",
              "HAWB details that differ from the commercial invoice",
              "Not including dangerous goods information where needed"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "HAWBs are used on air freight to and from Singapore, Malaysia, the Gulf, India and other markets. Pre-arrival data requirements are strict in several countries, so provide accurate information early."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a House Air Waybill matters",
        "paragraphs": [
          "It lets small shippers use consolidated air freight and still have their own transport document. Errors at house level can delay the whole consolidation if customs hold the cargo."
        ]
      },
      {
        "id": "example",
        "title": "House Air Waybill example",
        "paragraphs": [
          "A forwarder issues three HAWBs to three exporters shipping to the same destination. The airline carries all three on one MAWB, and each consignee collects its cargo against its HAWB."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Forwarder's air waybill to the shipper.",
          "Sits under the airline's MAWB.",
          "Used for consolidation and customs data.",
          "Non-negotiable.",
          "Details must match the invoice and packing list.",
          "Accurate house data prevents holds."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a HAWB?",
        "answer": "The forwarder's air waybill issued to the shipper."
      },
      {
        "question": "What is the difference between HAWB and MAWB?",
        "answer": "The HAWB covers one shipper's cargo; the MAWB covers the consolidation."
      },
      {
        "question": "Who receives the HAWB?",
        "answer": "The shipper, and a copy goes to the consignee."
      },
      {
        "question": "Is a HAWB negotiable?",
        "answer": "No."
      },
      {
        "question": "Can an airline issue a HAWB?",
        "answer": "No; HAWBs are issued by forwarders."
      }
    ],
    "related": [
      "Master Air Waybill (MAWB)",
      "Air Waybill (AWB)",
      "Air Freight",
      "Consolidation",
      "Freight Forwarder",
      "Air Cargo Advance Screening (ACAS)"
    ],
    "cta": "Want consolidated air freight with accurate HAWB documentation? Contact Saudex Global."
  },
  "hazardous-materials-hazmat": {
    "eyebrow": "Freight glossary",
    "title": "Hazardous Materials (HAZMAT): Meaning, HAZMAT vs Dangerous Goods and US Shipping Requirements | Saudex Global",
    "metaDescription": "HAZMAT is the term used mainly in the US for dangerous goods. Learn the definition, HAZMAT classes, shipping papers, placards, training requirements and how HAZMAT relates to IMDG and IATA rules.",
    "summary": "Hazardous materials (HAZMAT) are substances that can harm people, property or the environment and are regulated for transport, a term used mainly in the United States.",
    "sections": [
      {
        "id": "definition",
        "title": "What is HAZMAT?",
        "paragraphs": [
          "In the US, the Department of Transportation regulates hazardous materials in transport, and its rules cover road, rail, air and sea movements within and to or from the United States. HAZMAT is largely equivalent to \"dangerous goods\", which is the term used in international rules."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How HAZMAT works",
        "subsections": [
          {
            "title": "Classes",
            "paragraphs": [
              "US rules use the same nine hazard classes as international rules, such as explosives, gases, flammable liquids, oxidisers, toxic substances, radioactive materials, corrosives and miscellaneous goods."
            ]
          },
          {
            "title": "Key requirements",
            "bullets": [
              "Classification and packaging: goods must be classified and packed in approved packaging.",
              "Marking and labelling: packages must show proper shipping name, UN identification number and hazard labels.",
              "Shipping papers: documents describing the HAZMAT, with emergency contact details.",
              "Placarding: vehicles and containers must display placards for certain quantities.",
              "Training: employees who handle or prepare HAZMAT must be trained.",
              "Emergency response information: available during transport."
            ]
          },
          {
            "title": "HAZMAT vs dangerous goods",
            "bullets": [
              "HAZMAT: US term and framework.",
              "Dangerous goods: international term used by IMDG and IATA."
            ],
            "paragraphs": [
              "For international shipments, you usually follow both the international code and the national rules of the countries involved."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Classify the product, using the SDS.",
              "Choose compliant packaging and mark and label packages.",
              "Prepare shipping papers and declarations.",
              "Make sure the driver, forwarder and carrier receive the information.",
              "Placard the vehicle or container if required.",
              "Keep training and records."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Exporters shipping to the US need to make sure documents and marks meet US requirements as well as IMDG or IATA rules. Importers in Singapore, Malaysia, the Gulf and India should check local rules for storage and transport of hazardous materials."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why HAZMAT matters",
        "paragraphs": [
          "Violations can lead to large fines, accidents and loss of carrier acceptance. Proper training and documentation are essential."
        ]
      },
      {
        "id": "example",
        "title": "HAZMAT example",
        "paragraphs": [
          "A shipper sends paint products by truck. The shipping papers list the proper shipping name, UN number, class and packing group, and the driver has the emergency contact information."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "US term for dangerous goods.",
          "Requires classification, packaging, marks, papers and training.",
          "Placards may be required on vehicles and containers.",
          "International shipments follow IMDG or IATA plus national rules.",
          "Penalties can be severe.",
          "Use trained staff and current documents."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is HAZMAT?",
        "answer": "Hazardous materials regulated in transport, mostly a US term."
      },
      {
        "question": "Is HAZMAT the same as dangerous goods?",
        "answer": "Largely, though terminology differs."
      },
      {
        "question": "Do I need training?",
        "answer": "Yes, for people who prepare or handle HAZMAT shipments."
      },
      {
        "question": "What are placards?",
        "answer": "Signs displayed on vehicles and containers showing the hazard class."
      },
      {
        "question": "Does HAZMAT apply to air and sea?",
        "answer": "Yes, in addition to international rules."
      }
    ],
    "related": [
      "Dangerous Goods (DG)",
      "IMDG Code",
      "UN Number",
      "Safety Data Sheet (SDS)",
      "IATA (International Air Transport Association)"
    ],
    "cta": "Exporting hazardous products to the US or other markets? Contact Saudex Global for compliance support."
  },
  "harmonized-tariff-schedule-hts": {
    "eyebrow": "Freight glossary",
    "title": "Harmonized Tariff Schedule (HTS): How to Find Your US HTS Code, Duty Rates and Additional Tariffs | Saudex Global",
    "metaDescription": "The HTS is the US schedule of duty rates and classifications, built on the HS. Learn how the 10-digit HTS code works, how to find your code, how duty rates and additional tariffs appear and common classification mistakes.",
    "summary": "The Harmonized Tariff Schedule (HTS) is the US schedule of duty rates and product classifications, based on the international Harmonized System.",
    "sections": [
      {
        "id": "definition",
        "title": "What is the Harmonized Tariff Schedule (HTS)?",
        "paragraphs": [
          "The HTS starts with the 6-digit international HS code and extends it to 8 digits for US duty rates and 10 digits for statistical reporting. It is maintained by the US International Trade Commission and used by CBP to assess duties on imports."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Harmonized Tariff Schedule (HTS) works",
        "subsections": [
          {
            "title": "Structure",
            "bullets": [
              "Chapters and headings: based on the HS.",
              "First six digits: international HS subheading.",
              "Digits seven and eight: US tariff rate lines.",
              "Digits nine and ten: statistical suffixes."
            ]
          },
          {
            "title": "Duty columns",
            "bullets": [
              "General: the normal (MFN) rate.",
              "Special: preferential rates for countries under trade agreements and programmes.",
              "Column 2: higher rates for a small number of countries without normal trade relations."
            ]
          },
          {
            "title": "Additional duties",
            "paragraphs": [
              "Additional tariffs, such as those imposed for trade remedies or national security, are listed in a special chapter of the HTS and may apply on top of the base rate depending on the country of origin and product. These measures have changed frequently in recent years, so check the current position before ordering."
            ]
          },
          {
            "title": "How to find the HTS code",
            "steps": [
              "Describe the product precisely: material, function and use.",
              "Search the HTS using keywords and check the heading and subheading text.",
              "Read the section and chapter notes.",
              "Compare with similar goods and CBP rulings.",
              "Ask your customs broker or request a binding ruling for high-value or uncertain goods."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Using the supplier's code without checking the HTS.",
              "Ignoring additional duties that depend on origin.",
              "Using an old edition of the schedule.",
              "Describing goods too vaguely."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Exporters in Singapore, Malaysia, India, China and the Gulf can reduce problems by giving US importers accurate product descriptions, materials and HS codes. The US importer is responsible for the final classification."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Harmonized Tariff Schedule (HTS) matters",
        "paragraphs": [
          "The code decides the base duty rate, whether additional duties apply, which agencies regulate the goods and whether preferences are available. Misclassification can lead to penalties."
        ]
      },
      {
        "id": "example",
        "title": "Harmonized Tariff Schedule (HTS) example",
        "paragraphs": [
          "A broker finds the 10-digit HTS number for a product, checks the base rate and additional duties for its country of origin, and uses the code on the entry."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "US tariff schedule based on the HS.",
          "8-digit duty lines and 10-digit statistical lines.",
          "Check additional duties for the origin country.",
          "Classification is the importer's responsibility.",
          "Use accurate descriptions and current editions.",
          "Seek rulings for uncertain cases."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is the HTS?",
        "answer": "The US tariff schedule based on the HS."
      },
      {
        "question": "How many digits is an HTS code?",
        "answer": "Ten."
      },
      {
        "question": "Is HTS the same as HS?",
        "answer": "The HTS extends the HS with US-specific digits."
      },
      {
        "question": "Where can I look up the HTS?",
        "answer": "On the US International Trade Commission website."
      },
      {
        "question": "Do additional tariffs appear in the HTS?",
        "answer": "Yes, in a special chapter."
      }
    ],
    "related": [
      "Harmonized System Code (HS Code)",
      "Entry Summary (CBP Form 7501)",
      "Antidumping and Countervailing Duties (AD/CVD)",
      "Duty and Tariff"
    ],
    "cta": "Need support with HS classification and duty estimates for the US and other markets? Contact Saudex Global."
  },
  "hague-visby-rules": {
    "eyebrow": "Freight glossary",
    "title": "Hague-Visby Rules: Carrier Liability Limits for Sea Cargo, Time Bar and How They Apply | Saudex Global",
    "metaDescription": "The Hague-Visby Rules set the carrier's liability for cargo loss or damage under a bill of lading. Learn the per-package and per-kilogram limits, the one-year time bar, which countries apply them and why insurance matters.",
    "summary": "The Hague-Visby Rules are an international set of rules that define the rights and liabilities of carriers under a bill of lading for sea carriage.",
    "sections": [
      {
        "id": "definition",
        "title": "What are the Hague-Visby Rules?",
        "paragraphs": [
          "They are an updated version of the Hague Rules of 1924, amended by the Visby Protocol of 1968 and the SDR Protocol of 1979. Many countries apply them, directly or through national laws. They apply to shipments covered by a bill of lading, and they set what a carrier must do and how much it may have to pay."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How the Hague-Visby Rules work",
        "subsections": [
          {
            "title": "The carrier's duties",
            "bullets": [
              "To exercise due diligence to make the ship seaworthy before and at the beginning of the voyage.",
              "To properly and carefully load, handle, stow, carry, keep, care for and discharge the cargo."
            ]
          },
          {
            "title": "Defences and exceptions",
            "paragraphs": [
              "The carrier is not liable for loss or damage from certain causes listed in the Rules, such as perils of the sea, fire (not caused by the carrier's actual fault), acts of war, and others, when it has met its duties."
            ]
          },
          {
            "title": "Liability limit",
            "paragraphs": [
              "Under the Hague-Visby Rules, the carrier's liability is generally limited to 666.67 SDR per package or unit, or 2 SDR per kilogram of gross weight, whichever is higher, unless the shipper declared the nature and value of the goods before shipment and the declaration was inserted in the bill of lading. SDR is the International Monetary Fund's unit of account, and its value in currency changes."
            ]
          },
          {
            "title": "Time bar",
            "paragraphs": [
              "The carrier is discharged from liability unless suit is brought within one year of delivery or the date when the goods should have been delivered, though parties can agree an extension."
            ]
          },
          {
            "title": "Notice of loss or damage",
            "paragraphs": [
              "Written notice should be given at delivery or within three days if the damage is not apparent. Failing to give notice creates a presumption that the goods were delivered as described. Which law applies?"
            ]
          },
          {
            "title": "Different countries use different regimes:",
            "bullets": [
              "Many countries apply the Hague-Visby Rules, including Singapore through its Carriage of Goods by Sea Act, and many European countries.",
              "The United States uses COGSA, which is based on the Hague Rules.",
              "Some countries apply the Hamburg Rules.",
              "The Rotterdam Rules have not come into force."
            ],
            "paragraphs": [
              "The applicable law is usually set by the bill of lading's terms, the place of shipment or discharge and national law. Check the governing regime for your route."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why the Hague-Visby Rules matter",
        "paragraphs": [
          "The limit is often lower than the value of the cargo, especially for high-value goods. The one-year time bar is short, so claims must be started on time. Cargo insurance covers the gap and is more flexible than relying on carrier liability."
        ]
      },
      {
        "id": "example",
        "title": "Hague-Visby Rules example",
        "paragraphs": [
          "A container of electronics is damaged at sea. The cargo owner claims against the carrier, but the carrier's liability is limited by weight, so the claim recovers only part of the loss. The cargo insurer pays the balance."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Define carrier duties and liability under a bill of lading.",
          "Limit per package or per kilogram, whichever is higher.",
          "One-year time bar for suing.",
          "Declare value on the B/L to avoid limits.",
          "Different countries use different regimes.",
          "Insure cargo for full value."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What are the Hague-Visby Rules?",
        "answer": "Rules governing carrier liability in sea carriage under a B/L."
      },
      {
        "question": "What is the Hague-Visby liability limit?",
        "answer": "666.67 SDR per package or 2 SDR per kilogram, whichever is higher."
      },
      {
        "question": "How long do I have to sue the carrier?",
        "answer": "Generally one year."
      },
      {
        "question": "What is the difference between Hague and Hague-Visby?",
        "answer": "Hague-Visby adds changes including liability limits updates and containerisation rules."
      },
      {
        "question": "Do I still need insurance?",
        "answer": "Yes, because carrier liability is limited."
      }
    ],
    "related": [
      "Carriage of Goods by Sea Act (COGSA)",
      "Bill of Lading (B/L)",
      "Marine Insurance",
      "Cargo Insurance",
      "General Average",
      "Montreal Convention"
    ],
    "cta": "Need cargo insurance or advice on carrier liability for your sea shipments? Contact Saudex Global."
  },
  "house-bill-of-lading-hbl": {
    "eyebrow": "Freight glossary",
    "title": "House Bill of Lading (HBL): Meaning, HBL vs MBL, When You Need One and How It Works | Saudex Global",
    "metaDescription": "A house bill of lading is issued by a freight forwarder or NVOCC to the shipper. Learn how HBL differs from the master B/L, how consolidation works, what banks accept and common mistakes.",
    "summary": "A house bill of lading (HBL) is a bill of lading issued by a freight forwarder or NVOCC to the shipper, covering that shipper's cargo within a larger shipment.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a House Bill of Lading (HBL)?",
        "paragraphs": [
          "When a forwarder or NVOCC books space with a shipping line, it receives a master bill of lading (MBL) from the carrier. It then issues house bills of lading to its own customers. The HBL is the contract between the forwarder and the shipper, and each HBL has its own shipper, consignee and cargo description. HBLs are essential in LCL and consolidated shipments, where many shippers share one container."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a House Bill of Lading (HBL) works",
        "subsections": [
          {
            "title": "How HBL and MBL relate",
            "steps": [
              "A forwarder consolidates cargo from several shippers into one container.",
              "The shipping line issues one MBL naming the forwarder (or its agent) as shipper and consignee.",
              "The forwarder issues an HBL to each shipper, naming each actual shipper and consignee.",
              "At destination, the forwarder's agent surrenders the MBL to the carrier and releases cargo to each consignee against the HBL, according to its terms."
            ]
          },
          {
            "title": "HBL vs MBL",
            "bullets": [
              "HBL: issued by the forwarder or NVOCC to the shipper.",
              "MBL: issued by the shipping line to the forwarder.",
              "Cargo release: the MBL controls the container; the HBL controls the individual consignee's cargo."
            ]
          },
          {
            "title": "What appears on an HBL",
            "bullets": [
              "Shipper, consignee and notify party",
              "Vessel, voyage and ports",
              "Description, packages, weight and volume",
              "Freight terms",
              "Number of originals"
            ]
          },
          {
            "title": "Practical points",
            "bullets": [
              "Letters of credit: banks may accept an HBL only if the L/C allows it, and often when issued by an NVOCC or forwarder acting as carrier. Check the wording.",
              "Telex release: HBLs can also be released electronically.",
              "Liability: the forwarder or NVOCC is responsible to the shipper under the HBL's terms.",
              "Accuracy: details must match the commercial invoice and any L/C."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "HBLs are used worldwide in LCL and consolidated services, including between Singapore, Malaysia, the Gulf, India and Europe. Some countries require HBL data to be filed with customs, so accurate information is essential."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a House Bill of Lading (HBL) matters",
        "paragraphs": [
          "It lets shippers of small volumes use container services and still have their own document. Mistakes between the HBL and MBL can delay release or cause confusion at destination."
        ]
      },
      {
        "id": "example",
        "title": "House Bill of Lading (HBL) example",
        "paragraphs": [
          "A forwarder consolidates cargo from three shippers in one container. It issues three HBLs, one per shipper. At destination, the forwarder's agent releases each consignee's cargo against its HBL."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Issued by a forwarder or NVOCC to the shipper.",
          "Sits under the carrier's master B/L.",
          "Needed for LCL and consolidations.",
          "Check whether the L/C accepts an HBL.",
          "Data must match invoice and customs documents.",
          "Liability follows the HBL terms."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is an HBL?",
        "answer": "A bill of lading issued by a forwarder or NVOCC to a shipper."
      },
      {
        "question": "What is the difference between HBL and MBL?",
        "answer": "The HBL is from the forwarder to the shipper; the MBL is from the carrier to the forwarder."
      },
      {
        "question": "Can I use an HBL with a letter of credit?",
        "answer": "Only if the L/C allows it."
      },
      {
        "question": "Do I get the MBL?",
        "answer": "Usually not; the shipper receives the HBL."
      },
      {
        "question": "Is an HBL negotiable?",
        "answer": "It can be, depending on the type of HBL issued."
      }
    ],
    "related": [
      "Master Bill of Lading (MBL)",
      "Bill of Lading (B/L)",
      "Non-Vessel Operating Common Carrier (NVOCC)",
      "LCL (Less than Container Load)",
      "Consolidation",
      "Telex Release"
    ],
    "cta": "Shipping LCL or consolidated cargo? Contact Saudex Global for house bill of lading and consolidation services."
  },
  "hub": {
    "eyebrow": "Freight glossary",
    "title": "Hub Port and Transhipment Hub: Meaning, Examples and Why Singapore, Jebel Ali and Port Klang Matter | Saudex Global",
    "metaDescription": "A hub is a central point where cargo is collected, transhipped and redistributed. Learn how hubs work, why shippers use them, and the main hubs in Asia, the Gulf and the Indian Ocean.",
    "summary": "A hub is a central location, such as a port, airport or warehouse, where cargo is collected, transferred and redistributed to other destinations.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Hub?",
        "paragraphs": [
          "Hubs use a \"hub and spoke\" model. Instead of running direct services between every pair of ports, carriers send cargo to a hub and then onward through feeder or connecting services. This allows large ships and aircraft to serve major routes efficiently and smaller vessels to reach regional ports."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Hub works",
        "subsections": [
          {
            "title": "In ocean freight",
            "steps": [
              "Cargo travels from the origin port to the hub, often on a feeder.",
              "At the hub, containers are discharged and stored briefly.",
              "They are loaded onto the next vessel, a mother vessel or another feeder.",
              "The carrier handles the transfer under a single bill of lading or a through service."
            ]
          },
          {
            "title": "In air freight",
            "paragraphs": [
              "Cargo flies to a hub airport, is sorted and transferred to connecting flights. Gulf and Asian hubs are important for cargo between Asia, the Middle East, Africa and Europe."
            ]
          },
          {
            "title": "Country notes",
            "bullets": [
              "Singapore: a major global transhipment hub linking Asia, the Middle East, Europe and Oceania.",
              "Malaysia: Port Klang and Tanjung Pelepas are major regional hubs.",
              "UAE: Jebel Ali is the main hub for the Gulf and a gateway to Iraq, Iran, East Africa and the Indian subcontinent through feeders.",
              "Oman and the wider region: ports such as Salalah serve transhipment and the Indian Ocean routes.",
              "Sri Lanka: Colombo is a hub for the Indian subcontinent."
            ],
            "paragraphs": [
              "Services and carrier networks change, so confirm the routing when you book."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Hub matters",
        "paragraphs": [
          "Hubs give small and mid-size ports global connections, and they reduce the number of services carriers need to run. For shippers, hubs offer more frequent sailings and wider coverage, but transhipment adds handling and the risk of missed connections."
        ]
      },
      {
        "id": "example",
        "title": "Hub example",
        "paragraphs": [
          "A container from a smaller Indonesian port moves on a feeder to Singapore, transfers to a mother vessel and continues to the Gulf. The shipper has one booking and one bill of lading."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A central transfer point in a hub and spoke network.",
          "Singapore, Port Klang, Jebel Ali and Colombo are key Asian and Gulf hubs.",
          "Transhipment adds time but widens options.",
          "Missed connections can delay cargo.",
          "Ask for the routing and transhipment port.",
          "Customs rules may apply for transhipped goods."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a hub in logistics?",
        "answer": "A central point where cargo is transferred and redistributed."
      },
      {
        "question": "Why does cargo go through Singapore?",
        "answer": "It is a major transhipment hub with many connections."
      },
      {
        "question": "Does transhipment cost more?",
        "answer": "Charges are usually included in the through rate, but check the quote."
      },
      {
        "question": "Can I avoid transhipment?",
        "answer": "Sometimes, with direct services, but they may cost more or run less often."
      },
      {
        "question": "What is a hub and spoke model?",
        "answer": "A network where traffic flows through central hubs to smaller points."
      }
    ],
    "related": [
      "Transshipment",
      "Feeder Vessel",
      "Mother Vessel",
      "Port",
      "Through Bill of Lading",
      "Liner Shipping"
    ],
    "cta": "Need cargo moved between Singapore, Malaysia, the Gulf and beyond? Send Saudex Global your shipment details."
  },
  "halal-certification": {
    "eyebrow": "Freight glossary",
    "title": "Halal Certification for Export and Import: Process, Requirements and Gulf, Malaysia and Singapore Rules | Saudex Global",
    "metaDescription": "Halal certification confirms that products and processes meet Islamic requirements. Learn how certification works, what is audited, why recognised certifying bodies matter and how halal affects logistics to the Gulf and Southeast Asia.",
    "summary": "Halal certification is formal confirmation, issued by a recognised certifying body, that a product, process or facility meets halal requirements.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Halal Certification?",
        "paragraphs": [
          "\"Halal\" means permissible in Islam. For food and drink, halal covers ingredients, how animals are slaughtered, processing, storage, transport and handling. Cosmetics, pharmaceuticals and other products may also need halal assurance. A certificate gives importers, retailers and consumers confidence that the product meets the standard. Halal certification matters in Muslim-majority markets such as the Gulf countries, Malaysia and Indonesia, and in other markets serving Muslim consumers, including Singapore."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Halal Certification works",
        "subsections": [
          {
            "title": "Who certifies",
            "paragraphs": [
              "Certification is carried out by halal certifying bodies. Importing countries decide which bodies they recognise. For example, Malaysia's certification is run under JAKIM, Singapore's under MUIS, and Gulf countries have their own authorities and lists of approved foreign certifiers. A certificate from an unrecognised body may not be accepted."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Identify the target market and which certifying bodies it recognises.",
              "Apply to a recognised body, with product and ingredient information, supplier details and process descriptions.",
              "The body audits the facility, ingredients, processes and records.",
              "Fix any issues, and the body issues the certificate with a defined validity period.",
              "Use the certificate and logo according to the rules, and renew before expiry.",
              "Maintain the halal system, and expect surveillance audits."
            ]
          },
          {
            "title": "What is checked",
            "bullets": [
              "Ingredients, additives and processing aids",
              "Slaughter practices for meat and poultry",
              "Cleaning and cross-contamination controls",
              "Storage, packaging and labelling",
              "Traceability and supplier management",
              "Staff training and internal controls"
            ]
          },
          {
            "title": "Halal in logistics",
            "paragraphs": [
              "Halal integrity must be maintained in transport and storage. Halal goods should not be mixed with non-halal products in a way that risks contamination. Many importers request dedicated or segregated containers, clean equipment and documentation showing the cargo handling."
            ]
          },
          {
            "title": "Documents you may need",
            "bullets": [
              "Halal certificate from a recognised body",
              "Health certificate for meat and animal products",
              "Commercial invoice and packing list",
              "Product labels showing halal marks where required"
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Halal Certification matters",
        "paragraphs": [
          "Without valid halal certification, goods can be refused at the border or rejected by buyers. Requirements change, and importing countries may update their lists of recognised bodies, so check before shipping. For exporters, halal certification can open large markets and increase trust."
        ]
      },
      {
        "id": "example",
        "title": "Halal Certification example",
        "paragraphs": [
          "A food manufacturer in Malaysia wants to export to a Gulf country. It checks the destination's approved certifiers, obtains certification from a recognised body, and ships with a halal certificate and health documents. The importer clears the goods and sells them in retail."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Covers ingredients, processing, storage and transport.",
          "Importing countries recognise specific certifying bodies.",
          "Certificates expire and must be renewed.",
          "Logistics must prevent cross-contamination.",
          "Separate from health and veterinary certificates.",
          "Check requirements before production and shipping."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is halal certification?",
        "answer": "Official confirmation that a product meets halal requirements."
      },
      {
        "question": "Is any halal certificate accepted?",
        "answer": "No. Each country recognises certain bodies."
      },
      {
        "question": "Does halal apply to logistics?",
        "answer": "Yes, especially storage and transport."
      },
      {
        "question": "Is halal the same as a health certificate?",
        "answer": "No. They cover different requirements."
      },
      {
        "question": "How long is a halal certificate valid?",
        "answer": "It varies by certifier, so check the certificate."
      }
    ],
    "related": [
      "Halal Malaysia Certification (JAKIM)",
      "Health Certificate",
      "Singapore Food Agency (SFA) Requirements",
      "FMCG (Fast-Moving Consumer Goods)",
      "HoReCa",
      "Cold Chain"
    ]
  },
  "health-certificate": {
    "eyebrow": "Freight glossary",
    "title": "Health Certificate for Exporting Food and Animal Products: Who Issues It, When You Need One and Mistakes | Saudex Global",
    "metaDescription": "A health certificate is an official document confirming that food, animal products or live animals meet the importing country's health requirements. Learn who issues it, how to get one and the mistakes that cause rejection.",
    "summary": "A health certificate is an official document that confirms food, animal products or live animals meet the health and safety requirements of the importing country.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Health Certificate?",
        "paragraphs": [
          "Importing countries want assurance that food and animal products are safe and free from disease. A health certificate is issued by a competent authority in the exporting country, such as a veterinary or food authority, after inspection or verification. The importing country decides the wording and format. Some countries have agreed certificate templates with exporting countries. Common products that need health certificates include meat, poultry, dairy, eggs, fish and seafood, and some processed foods, as well as live animals and animal by-products."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Health Certificate works",
        "subsections": [
          {
            "title": "Step by step",
            "steps": [
              "Check the importing country's requirements for the product, including the certificate model, approved establishments and any import permit.",
              "Make sure the producer is registered or approved by the exporting country's authority.",
              "Apply to the competent authority before shipment, with details such as consignment, product and production facility.",
              "The authority inspects or reviews documents, and issues the certificate if requirements are met.",
              "The original or electronic certificate accompanies the consignment or is sent to the importer.",
              "The importing authority checks it at the border, and may also inspect the goods."
            ]
          },
          {
            "title": "What it usually includes",
            "bullets": [
              "Exporter, consignee and product details",
              "Production establishment and batch or lot information",
              "Statements on disease freedom, hygiene or processing",
              "Date of issue, inspection and signature of the authority",
              "Transport details and seal numbers"
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "Using the wrong certificate format or wording.",
              "Mismatched details between the certificate, invoice and packing list.",
              "Expired validity, since many certificates are valid for a limited time.",
              "Goods from an establishment that is not approved for that market.",
              "Missing import permit that the importing country requires alongside the certificate."
            ]
          },
          {
            "title": "Related certificates",
            "bullets": [
              "Phytosanitary certificate: for plants and plant products.",
              "Halal certificate: for halal status, not health.",
              "Certificate of analysis: shows laboratory test results.",
              "Certificate of free sale: shows that a product is legally sold in the exporting country."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Health Certificate matters",
        "paragraphs": [
          "Without the right certificate, goods can be rejected, held, destroyed or returned at the exporter's cost. Cold chain goods are especially sensitive to delay. Check requirements before production and confirm the details with the importer."
        ]
      },
      {
        "id": "example",
        "title": "Health Certificate example",
        "paragraphs": [
          "An exporter of frozen chicken applies for a veterinary health certificate from the competent authority, using the certificate model required by the importing country. The authority inspects the consignment and issues the certificate, which is sent with the shipping documents."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Issued by the exporting country's competent authority.",
          "Format and wording depend on the importing country.",
          "Details must match other documents.",
          "Validity is limited.",
          "Establishment approval may be required.",
          "Different from halal and phytosanitary certificates."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a health certificate?",
        "answer": "An official certificate that food or animal products meet health requirements."
      },
      {
        "question": "Who issues it?",
        "answer": "The exporting country's competent authority."
      },
      {
        "question": "Do all food exports need one?",
        "answer": "No, but many animal-based products do."
      },
      {
        "question": "How long is it valid?",
        "answer": "It varies by country and certificate."
      },
      {
        "question": "What is the difference between a health certificate and a phytosanitary certificate?",
        "answer": "Health certificates cover food and animal products; phytosanitary certificates cover plants and plant products."
      }
    ],
    "related": [
      "Phytosanitary Certificate",
      "Halal Certification",
      "Certificate of Free Sale",
      "Singapore Food Agency (SFA) Requirements",
      "Quarantine",
      "Cold Chain"
    ]
  },
  "high-cube-container": {
    "eyebrow": "Freight glossary",
    "title": "High Cube Container: Dimensions, Capacity, 40ft HC vs Standard and When to Use | Saudex Global",
    "metaDescription": "A high cube container is about one foot taller than a standard container. Learn the 40ft HC dimensions, capacity, TEU count, cost, height limits and when it is the better choice.",
    "summary": "A high cube container is a shipping container that is one foot taller than a standard container, typically 9 feet 6 inches high instead of 8 feet 6 inches.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a High Cube Container?",
        "paragraphs": [
          "The extra height gives more cubic capacity, which suits light, bulky cargo that fills space before it reaches the weight limit. The most common is the 40-foot high cube, often written 40HC or 40'HQ. 20-foot and 45-foot high cubes also exist, though the 40-foot is the most widely available."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a High Cube Container works",
        "subsections": [
          {
            "title": "Typical dimensions",
            "paragraphs": [
              "Dimensions are approximate and vary by manufacturer.",
              "A 40-foot high cube counts as 2 TEU, or 1 FEU, the same as a standard 40-foot."
            ],
            "bullets": [
              "40-foot standard: internal height about 2.39 m and volume around 67 cubic metres.",
              "40-foot high cube: internal height about 2.69 m and volume around 76 cubic metres."
            ]
          },
          {
            "title": "When it is a good choice",
            "bullets": [
              "Light, bulky cargo such as furniture, textiles and plastic goods",
              "Tall pallets or stacked cartons",
              "When one extra layer of cartons fits and reduces the number of containers needed",
              "When the freight rate is similar to a standard 40-foot container"
            ]
          },
          {
            "title": "When it may not suit",
            "bullets": [
              "Dense, heavy cargo, because weight limit rather than height is the constraint",
              "Routes with height restrictions on roads, bridges, tunnels or rail",
              "Shippers who need standard containers because of equipment or terminal limits"
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Compare cargo volume with standard and high cube capacity.",
              "Ask your forwarder for rates on both container types.",
              "Check route and trucking height restrictions.",
              "Load evenly and secure cargo.",
              "Declare the VGM and deliver to the terminal."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a High Cube Container matters",
        "paragraphs": [
          "A high cube can lower cost per cubic metre, because you get about 10% more space, often for a small difference in rate. But rates, availability and height restrictions differ by route, so compare quotes. It does not increase the weight limit."
        ]
      },
      {
        "id": "example",
        "title": "High Cube Container example",
        "paragraphs": [
          "A shipper of lightweight cartons finds that its goods need around 70 cubic metres. A standard 40-foot is too small, so it books a 40-foot high cube instead of a second container, saving cost."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "About one foot taller than a standard container.",
          "40-foot high cube counts as 2 TEU.",
          "Adds roughly 9 to 10 cubic metres of capacity over a standard 40-foot.",
          "Good for light, bulky cargo.",
          "Check height restrictions on the route.",
          "The weight limit is not higher."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a high cube container?",
        "answer": "A taller container, usually 9 feet 6 inches high."
      },
      {
        "question": "How big is a 40ft high cube?",
        "answer": "About 76 cubic metres of internal volume."
      },
      {
        "question": "Is a 40ft high cube the same as a 40ft container?",
        "answer": "It has the same length and width but is taller."
      },
      {
        "question": "How many TEU is a high cube?",
        "answer": "A 40-foot high cube is 2 TEU."
      },
      {
        "question": "Does it cost more?",
        "answer": "Usually only slightly more than a standard 40-foot, but quotes vary."
      }
    ],
    "related": [
      "Dry Container",
      "TEU (Twenty-foot Equivalent Unit)",
      "FEU (Forty-foot Equivalent Unit)",
      "Full Container Load (FCL)",
      "Container",
      "Verified Gross Mass (VGM)"
    ]
  },
  "horeca": {
    "eyebrow": "Freight glossary",
    "title": "HoReCa (Hotels, Restaurants, Catering): Supply Chain, Requirements, Cold Chain and How to Supply the Hospitality Sector | Saudex Global",
    "metaDescription": "HoReCa is the hotel, restaurant and catering sector, a major channel for food, beverage and supplies. Learn how the HoReCa supply chain works, what buyers need, cold chain, halal and certifications, pack sizes, distribution and how to supply HoReCa in the Gulf and Asia.",
    "summary": "HoReCa stands for Hotels, Restaurants and Catering (or Cafés), the food service industry that buys goods in bulk from suppliers and distributors.",
    "sections": [
      {
        "id": "definition",
        "title": "What is HoReCa?",
        "paragraphs": [
          "HoReCa is a distribution channel separate from retail. It covers hotels, restaurants, cafés, caterers, airlines, canteens, cruise lines and similar businesses. These buyers use large quantities of food, beverages, packaging, cleaning products and equipment. They need consistent quality, frequent deliveries and products packed for professional kitchens."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How HoReCa works",
        "subsections": [
          {
            "title": "What HoReCa buyers need",
            "bullets": [
              "Consistent quality and supply: menus depend on reliable ingredients.",
              "Pack sizes: larger or portion-controlled packs suited to commercial kitchens.",
              "Short lead times and frequent deliveries: with fast response to orders.",
              "Cold chain and fresh produce: reliable temperature control.",
              "Certifications: halal, HACCP, food safety and quality standards.",
              "Documentation: clear labelling, certificates and traceability.",
              "Competitive pricing and credit terms.",
              "Technical support: menu ideas, product training and after-sales service."
            ],
            "paragraphs": [
              "The HoReCa supply chain"
            ],
            "steps": [
              "Producers and manufacturers make products suited to food service.",
              "Importers and distributors import, store and distribute goods, often with refrigerated warehouses.",
              "Delivery is made by trucks and vans to hotels, restaurants and caterers.",
              "Direct supply may be used by large chains and hotel groups through central purchasing and tenders."
            ]
          },
          {
            "title": "Logistics requirements",
            "bullets": [
              "Reefer and chilled transport for dairy, meat, seafood, fruit and vegetables",
              "Frozen storage and tight temperature monitoring",
              "Dry storage for packaged goods",
              "Fast, flexible delivery schedules with small and frequent drops",
              "Strong inventory management to manage shelf life and avoid waste"
            ]
          },
          {
            "title": "Compliance",
            "bullets": [
              "Food import registration and labelling rules",
              "Halal certification for relevant products in Gulf and Southeast Asian markets",
              "Allergen and ingredient information",
              "Traceability and recall readiness",
              "Hygiene and cold chain records"
            ]
          },
          {
            "title": "Market notes",
            "paragraphs": [
              "Tourism, events and hospitality investment in the Gulf, Southeast Asia and India create strong demand for HoReCa supply. Buyers range from independent restaurants to international hotel groups and large catering companies. Success depends on reliability and relationships."
            ]
          },
          {
            "title": "Step by step: entering the HoReCa market",
            "steps": [
              "Research demand and competitors in your target market.",
              "Check import rules, registration and certification requirements.",
              "Choose products and pack sizes that suit food service.",
              "Find distributors with HoReCa customers and cold chain capability.",
              "Agree pricing, terms and delivery schedules.",
              "Provide samples, specifications and certificates.",
              "Support with marketing, training and service."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why HoReCa matters",
        "paragraphs": [
          "It is a large, steady buyer of food and beverage products. Meeting its standards for quality, consistency and logistics can open long-term contracts."
        ]
      },
      {
        "id": "example",
        "title": "HoReCa example",
        "paragraphs": [
          "An exporter of frozen foods ships reefer containers to a Gulf distributor with refrigerated warehouses. The distributor delivers small orders to hotels and restaurants several times a week."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Hotels, restaurants and catering as a distribution channel.",
          "Needs consistent supply, pack sizes and cold chain.",
          "Certifications such as halal and HACCP are often required.",
          "Distributors play a key role.",
          "Reliability wins contracts.",
          "Plan shelf life and delivery frequency."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What does HoReCa mean?",
        "answer": "Hotels, restaurants and catering (or cafés)."
      },
      {
        "question": "Is HoReCa the same as foodservice?",
        "answer": "The terms overlap."
      },
      {
        "question": "What do HoReCa buyers want?",
        "answer": "Quality, consistency, reliability, the right pack sizes and good service."
      },
      {
        "question": "Do I need a distributor?",
        "answer": "Often yes, for storage and frequent delivery."
      },
      {
        "question": "Is halal certification needed?",
        "answer": "For many food products in Gulf and some Asian markets, yes."
      }
    ],
    "cta": "Supplying hotels, restaurants and caterers across the Gulf and Asia? Contact Saudex Global for reefer and distribution logistics.",
    "related": [
      "FMCG (Fast-Moving Consumer Goods)",
      "Cold Chain",
      "Reefer Container",
      "Halal Certification",
      "Wholesale and Distribution",
      "Shelf Life"
    ]
  },
}
