import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "xml": {
    "eyebrow": "Freight glossary",
    "title": "XML in Logistics and Customs: What It Is, XML vs EDI vs JSON, Customs Declarations, e-Invoicing and Why Data Format Matters | Saudex Global",
    "metaDescription": "XML is a flexible format for structured data used in customs declarations, e-invoicing, shipping messages and payments. Learn what XML is, how it differs from EDI and JSON, where it appears in trade, validation with schemas and how to avoid data errors.",
    "summary": "XML (Extensible Markup Language) is a flexible text format for describing structured data so that different computer systems can exchange and read it.",
    "sections": [
      {
        "id": "definition",
        "title": "What is XML?",
        "paragraphs": [
          "XML uses tags to label each piece of data, for example `<Consignee>` or `<Weight>`, so software can read it reliably. It is used across trade and logistics for customs declarations, cargo manifests, electronic invoices, payment messages and system integration. It is easier for people to read than older EDI formats, and it is more rigid than many modern web formats."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How XML works",
        "subsections": [
          {
            "title": "Basic structure",
            "paragraphs": [
              "An XML document has a root element, nested elements and attributes. Each message follows a defined structure, often described by a schema (XSD) that sets which fields are required, their order and their types. A system can check a message against the schema before accepting it."
            ]
          },
          {
            "title": "Where XML is used in trade",
            "bullets": [
              "Customs systems: many customs and port systems exchange declarations and manifests in XML-based formats, often aligned with the WCO Data Model.",
              "E-invoicing: formats such as UBL are XML-based and used in national e-invoicing networks, including Peppol-based systems in several countries.",
              "Payments: the ISO 20022 standard for financial messages is XML-based.",
              "Carrier and terminal integrations: some booking, tracking and gate messages use XML.",
              "Product and catalogue data: supplier and retail systems exchange product information."
            ]
          },
          {
            "title": "XML vs EDI vs JSON",
            "bullets": [
              "EDI (EDIFACT or X12): compact, older standards with strict message definitions.",
              "XML: readable, flexible and self-describing, but verbose.",
              "JSON: lighter weight and common in modern APIs."
            ],
            "paragraphs": [
              "Many companies use all three, depending on partners and systems."
            ]
          },
          {
            "title": "Step by step: working with XML data",
            "steps": [
              "Agree the message format, version and schema with your partner.",
              "Map your internal data fields to the XML elements.",
              "Generate the message from your system.",
              "Validate it against the schema.",
              "Send it through the agreed channel, such as a secure connection or API.",
              "Process acknowledgements and fix errors."
            ]
          },
          {
            "title": "Common problems",
            "bullets": [
              "Version mismatches between sender and receiver",
              "Missing required fields or wrong data types",
              "Character encoding errors, especially with non-English names",
              "Data that does not match across documents, such as weights and descriptions",
              "Poor testing before go-live"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Customs, port and tax authorities in Singapore, Malaysia, the Gulf and India increasingly require electronic data in structured formats, and smaller businesses often access XML-based services through forwarders, brokers or software providers."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why XML matters",
        "paragraphs": [
          "Clean, structured data makes customs clearance, invoicing and payment faster. Data errors travel with the message, so accuracy at the source is essential."
        ]
      },
      {
        "id": "example",
        "title": "XML example",
        "paragraphs": [
          "A forwarder's system creates an XML cargo report listing consignee, weights and descriptions and sends it to a customs platform, which validates it against the required schema."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A tag-based format for structured data.",
          "Used in customs, e-invoicing, payments and integrations.",
          "Often validated against a schema.",
          "Different from EDI and JSON, though they can coexist.",
          "Version control and testing prevent errors.",
          "Accurate source data is critical."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is XML in logistics?",
        "answer": "A structured data format used to exchange shipping, customs and invoice information."
      },
      {
        "question": "Is XML the same as EDI?",
        "answer": "No. EDI uses older standard message formats; XML is a different, more flexible format."
      },
      {
        "question": "What is an XML schema?",
        "answer": "A set of rules for what a valid XML message must contain."
      },
      {
        "question": "Do small businesses need XML?",
        "answer": "Usually through software or a forwarder rather than directly."
      },
      {
        "question": "What is the difference between XML and JSON?",
        "answer": "JSON is lighter and common in web APIs; XML is more verbose and strict."
      }
    ],
    "cta": "Want a forwarder that handles electronic customs and cargo data accurately? Contact Saudex Global.",
    "related": [
      "Electronic Data Interchange (EDI)",
      "National Single Window",
      "Manifest",
      "Customs Declaration",
      "Supply Chain Visibility",
      "WCO (World Customs Organization)"
    ]
  },
  "x-ray-screening": {
    "eyebrow": "Freight glossary",
    "title": "X-Ray Screening of Cargo and Containers: Customs Scanning, Air Cargo Screening, Why Cargo Is Selected and What Happens Next | Saudex Global",
    "metaDescription": "X-ray screening is the non-intrusive scanning of cargo, containers and parcels by customs and security authorities. Learn how container scanners and air cargo screening work, why your shipment may be selected, how long it can take, costs, and how to reduce delays.",
    "summary": "X-ray screening is the use of scanning equipment by customs and security authorities to look inside cargo, containers and parcels without opening them.",
    "sections": [
      {
        "id": "definition",
        "title": "What is X-Ray Screening?",
        "paragraphs": [
          "Authorities use X-ray and gamma-ray scanners, often called non-intrusive inspection, to check for prohibited goods, undeclared items, security threats and misdeclared cargo. Screening helps customs inspect large volumes of trade without physically opening every container."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How X-Ray Screening works",
        "subsections": [
          {
            "title": "Where it is used",
            "bullets": [
              "Sea ports: large fixed or mobile scanners examine containers, sometimes as trucks drive through.",
              "Airports: air cargo, parcels and baggage are screened to meet aviation security rules.",
              "Land borders: trucks and trailers pass through scanning portals.",
              "Postal and courier hubs: parcels are scanned in bulk."
            ]
          },
          {
            "title": "Why a shipment may be selected",
            "bullets": [
              "Risk profile based on data such as shipper, consignee, route and commodity",
              "Inconsistent or vague cargo descriptions",
              "Mismatch between declared weight and scanned image",
              "Random selection",
              "Intelligence or alerts",
              "High-risk goods such as electronics, batteries or goods with high duties"
            ]
          },
          {
            "title": "What happens during screening",
            "steps": [
              "The container or cargo is moved to the scanning area.",
              "It is scanned, and an operator reviews the image.",
              "If it appears normal, it is released for the next step.",
              "If anything looks unusual, customs may order a physical examination, document check or further tests.",
              "Any findings can lead to holds, penalties or seizure."
            ]
          },
          {
            "title": "Delays and costs",
            "paragraphs": [
              "Scanning usually adds time, and a physical exam adds more. Costs can include scanning fees, handling and storage charges, and demurrage or detention if the cargo is delayed. Fees and who pays them depend on local rules and the Incoterms."
            ]
          },
          {
            "title": "Air cargo screening",
            "paragraphs": [
              "Airlines and regulators require cargo to be screened before loading. Known shipper and secure supply chain programmes can reduce the need for repeated screening, but screening still applies. Some cargo, such as lithium batteries or items with dense materials, can be harder to screen."
            ]
          },
          {
            "title": "How to reduce problems",
            "steps": [
              "Declare goods accurately with specific descriptions and correct weights.",
              "Pack cargo so it can be screened clearly, avoiding unnecessary metal wrapping or dense packing of mixed items.",
              "Provide accurate packing lists and marks.",
              "Use trusted supply chain programmes where available.",
              "Keep documents ready for quick inspection.",
              "Allow extra time in your schedule for possible screening."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Ports and airports in Singapore, Malaysia, the Gulf, India, Europe and the Americas use scanning widely, with different procedures, fees and rules. Your forwarder or customs broker can advise on local practice."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why X-Ray Screening matters",
        "paragraphs": [
          "It is a routine part of modern trade control. Accurate documents and realistic timelines reduce its impact on your shipments."
        ]
      },
      {
        "id": "example",
        "title": "X-Ray Screening example",
        "paragraphs": [
          "A container is selected for scanning at a port. The image shows goods consistent with the declaration, and the container is released the same day."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "Non-intrusive scanning of cargo.",
          "Used at ports, airports, borders and postal hubs.",
          "Selection is risk-based or random.",
          "Can add time and cost.",
          "Accurate declarations help.",
          "A physical exam may follow if anything looks unusual."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is X-ray screening?",
        "answer": "Scanning cargo to see inside without opening it."
      },
      {
        "question": "Why was my container scanned?",
        "answer": "It may have been selected by risk profile or at random."
      },
      {
        "question": "Does scanning mean something is wrong?",
        "answer": "Not necessarily; it is routine."
      },
      {
        "question": "Who pays for scanning?",
        "answer": "It depends on local rules and the terms."
      },
      {
        "question": "How long does it take?",
        "answer": "Usually hours to days, longer if a physical exam is needed."
      }
    ],
    "cta": "Want help preparing documents and packing to avoid inspection delays? Contact Saudex Global.",
    "related": [
      "Customs Examination",
      "Known Shipper",
      "Air Cargo Advance Screening (ACAS)",
      "Customs Clearance",
      "Dwell Time",
      "Trade Compliance"
    ]
  }
};
