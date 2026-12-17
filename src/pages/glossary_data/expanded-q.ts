import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  "quota": {
    "eyebrow": "Freight glossary",
    "title": "Trade Quota: Meaning, Absolute vs Tariff-Rate Quota, How Quotas Are Allocated and Effects on Importers | Saudex Global",
    "metaDescription": "A quota limits the quantity or value of goods that can be imported or exported in a period. Learn the types, absolute vs tariff-rate quotas, how quotas are allocated, licences, how to check status and what happens when a quota is filled.",
    "summary": "A quota is a limit on the quantity or value of a product that can be imported or exported in a given period.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Quota?",
        "paragraphs": [
          "Governments use quotas to protect domestic industries, manage supply and respond to trade policy, or to meet international agreements. A quota is a quantity limit rather than a tax, so it differs from a tariff, but it can have a similar effect on prices and trade flows."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Quota works",
        "subsections": [
          {
            "title": "Types",
            "bullets": [
              "Absolute quota: a hard limit. Once it is filled, no more goods can be imported in that period.",
              "Tariff-rate quota (TRQ): a quantity of goods can enter at a lower in-quota rate. Imports above the quota pay a higher out-of-quota rate.",
              "Export quota: a limit on how much of a product can be exported.",
              "Country-specific quota: a limit on goods from specified countries.",
              "Global quota: applies to imports from all sources."
            ]
          },
          {
            "title": "How quotas are allocated",
            "bullets": [
              "First come, first served: based on the date of customs clearance or declaration.",
              "Licences: importers need a licence or permit to use a portion of the quota.",
              "Historical allocation: based on past trade.",
              "Auctions: licences are sold to the highest bidders.",
              "Allocations to countries: under trade agreements or arrangements."
            ]
          },
          {
            "title": "Step by step: importing under a quota",
            "steps": [
              "Check whether your product is subject to a quota, using the HS code and country of origin.",
              "Identify the quota period, quantity and allocation method.",
              "Apply for a quota licence or permit, if required.",
              "Plan shipments and customs clearance within the quota period.",
              "Check the quota fill status before shipping, if the quota is first come, first served.",
              "Make sure documents, such as certificates of origin, are correct."
            ]
          },
          {
            "title": "What happens when a quota is full",
            "bullets": [
              "Absolute quota: imports are refused or held until the next period.",
              "Tariff-rate quota: goods can still enter, but at the higher out-of-quota duty."
            ]
          },
          {
            "title": "Related measures",
            "bullets": [
              "Safeguard measures: temporary quotas or duties in response to import surges.",
              "Import licensing: requiring approval for imports without a fixed quantity limit.",
              "Non-tariff barriers: other measures that restrict trade, such as standards or technical rules."
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Quotas appear in many countries and sectors, particularly agriculture, textiles and steel, and in many trade agreements. Check the rules for your destination and product, as they can change with trade negotiations and policy decisions."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Quota matters",
        "paragraphs": [
          "It can limit supply, raise prices and change sourcing decisions. Planning around quota periods and allocation rules protects your shipments."
        ]
      },
      {
        "id": "example",
        "title": "Quota example",
        "paragraphs": [
          "A country sets a tariff-rate quota for a product. Imports within the quota pay a low duty, but once the quota is filled, imports pay a much higher rate. An importer rushes shipments to clear within the quota."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A limit on quantity or value of trade.",
          "Types include absolute and tariff-rate quotas.",
          "Allocation can be by licence, first come first served or auction.",
          "Check fill status and periods.",
          "Plan shipments and licences ahead.",
          "Related to safeguards and import licensing."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a trade quota?",
        "answer": "A limit on how much of a product can be imported or exported."
      },
      {
        "question": "What is a tariff-rate quota?",
        "answer": "A quota with a low rate in quota and a higher rate above it."
      },
      {
        "question": "Is a quota a tariff?",
        "answer": "No. A quota limits quantity; a tariff is a tax."
      },
      {
        "question": "How do I know if my product has a quota?",
        "answer": "Check the importing country's rules by HS code and origin."
      },
      {
        "question": "What happens when the quota is full?",
        "answer": "Imports may be refused, or pay a higher rate."
      }
    ],
    "related": [
      "Non-Tariff Barrier",
      "Import Permit (Import License)",
      "Duty and Tariff",
      "Prohibited and Restricted Goods"
    ],
    "cta": "Importing or exporting products that may be subject to quotas? Contact Saudex Global to check before you ship."
  },
  "quotation": {
    "eyebrow": "Freight glossary",
    "title": "Quotation in Trade: What to Include, Validity, Incoterms and Quotation vs Proforma Invoice | Saudex Global",
    "metaDescription": "A quotation is a seller's offer stating price and terms. Learn what to include in an export quotation, validity periods, Incoterms, freight quotations vs sales quotations and how a quotation differs from a proforma invoice.",
    "summary": "A quotation is a formal offer from a seller stating the price and terms at which goods or services can be supplied.",
    "sections": [
      {
        "id": "definition",
        "title": "What is a Quotation?",
        "paragraphs": [
          "A quotation responds to a request for quotation (RFQ) or an enquiry. It tells the buyer what the seller will charge and under what conditions. If the buyer accepts it within its validity period, it can form the basis of a contract, subject to the terms."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How a Quotation works",
        "subsections": [
          {
            "title": "What an export quotation should include",
            "bullets": [
              "Seller and buyer details",
              "Quotation number, date and validity period",
              "Product description, specifications and quantity",
              "Unit price, total price and currency",
              "Incoterms and named place",
              "Payment terms",
              "Lead time and delivery schedule",
              "Packing and labelling details",
              "Minimum order quantity, where relevant",
              "Validity of prices and any conditions",
              "Bank details, if payment details are included",
              "Warranty and special conditions"
            ]
          },
          {
            "title": "Quotation vs proforma invoice vs purchase order",
            "bullets": [
              "Quotation: the seller's offer.",
              "Purchase order: the buyer's order accepting the offer.",
              "Proforma invoice: the seller's preliminary invoice, used for payment, permits or L/Cs.",
              "Commercial invoice: the final invoice after shipment."
            ]
          },
          {
            "title": "Freight quotations",
            "paragraphs": [
              "A freight quotation from a forwarder or carrier lists rates and charges for transport. It should show base freight, surcharges, origin and destination charges, transit time, validity and conditions. Compare freight quotes on the same basis, including Incoterms and what is included."
            ]
          },
          {
            "title": "Step by step",
            "steps": [
              "Receive an enquiry or RFQ.",
              "Confirm the specifications, quantity and Incoterms.",
              "Calculate cost, including freight, packing and margin.",
              "Issue the quotation with clear terms and validity.",
              "Follow up and answer questions.",
              "When the buyer accepts, issue a proforma invoice or order confirmation."
            ]
          },
          {
            "title": "Common mistakes",
            "bullets": [
              "No validity period",
              "Missing Incoterms or named place",
              "Prices that exclude important costs without saying so",
              "Ambiguous specifications",
              "Terms that conflict with later documents"
            ]
          },
          {
            "title": "Country notes",
            "paragraphs": [
              "Quotations in international trade should consider currency, local taxes and any import restrictions in the buyer's country. In Gulf, Indian and Southeast Asian markets, buyers often ask for detailed quotations with Incoterms and delivery times."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why a Quotation matters",
        "paragraphs": [
          "A clear quotation reduces misunderstandings and speeds up decisions. It also protects you if prices or costs change after the validity period."
        ]
      },
      {
        "id": "example",
        "title": "Quotation example",
        "paragraphs": [
          "A supplier quotes USD 5,000 for a batch of goods, FOB Singapore, valid for 30 days, with payment 30% deposit and 70% before shipment."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "A seller's offer with price and terms.",
          "State validity, Incoterms and payment terms.",
          "Different from a proforma invoice.",
          "Freight quotations list transport charges.",
          "Compare quotes on the same basis.",
          "Keep documents consistent."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is a quotation?",
        "answer": "A seller's offer of price and terms."
      },
      {
        "question": "Is a quotation binding?",
        "answer": "Often until expiry, if accepted, depending on terms."
      },
      {
        "question": "What is the difference between quotation and proforma invoice?",
        "answer": "A quotation is an offer; a proforma invoice is used for payment and permits."
      },
      {
        "question": "How long should a quotation be valid?",
        "answer": "Long enough for decision-making, but short enough to protect against price changes."
      },
      {
        "question": "Should I include Incoterms?",
        "answer": "Yes, with the named place."
      }
    ],
    "related": [
      "Request for Quotation (RFQ)",
      "Proforma Invoice",
      "Purchase Order (PO)",
      "Freight Quote",
      "Incoterms",
      "Terms of Sale"
    ],
    "cta": "Need an itemised freight quotation for your lane? Send Saudex Global your shipment details."
  },
  "quality-control-qc": {
    "eyebrow": "Freight glossary",
    "title": "Quality Control (QC) in Sourcing: Stages, Methods, AQL and QC vs QA | Saudex Global",
    "metaDescription": "Quality control checks that products meet specifications. Learn QC stages (incoming, in-process, final), common methods, AQL, defect classifications, QC vs QA and how importers can control quality overseas.",
    "summary": "Quality control (QC) is the set of activities used to check that products meet defined quality standards and specifications.",
    "sections": [
      {
        "id": "definition",
        "title": "What is Quality Control (QC)?",
        "paragraphs": [
          "QC focuses on the product. It involves inspecting and testing materials, components and finished goods, and correcting problems before the goods reach the customer. In global sourcing, buyers use QC to make sure overseas suppliers deliver what they agreed. Quality control is different from quality assurance (QA). QA focuses on the processes and systems that prevent defects. QC detects defects in the product."
        ]
      },
      {
        "id": "how-it-works",
        "title": "How Quality Control (QC) works",
        "subsections": [
          {
            "title": "QC stages",
            "bullets": [
              "Incoming quality control (IQC): checks raw materials and components before production.",
              "In-process quality control (IPQC): checks during production to catch problems early.",
              "Final quality control (FQC): checks finished goods before packing and shipment.",
              "Outgoing quality control (OQC) or pre-shipment inspection: a final check of the packed goods."
            ]
          },
          {
            "title": "Common methods",
            "bullets": [
              "Visual inspection for appearance and workmanship",
              "Dimensional and measurement checks",
              "Functional and performance tests",
              "Laboratory testing for safety, materials or compliance",
              "Packaging and labelling checks",
              "Sampling inspection, such as AQL"
            ]
          },
          {
            "title": "Defect classification",
            "bullets": [
              "Critical defects: unsafe or non-compliant, with zero tolerance.",
              "Major defects: affect function or saleability.",
              "Minor defects: small cosmetic or non-functional issues."
            ]
          },
          {
            "title": "Step by step: setting up QC for overseas orders",
            "steps": [
              "Write a clear product specification, with measurements, materials and tolerances.",
              "Create an approved sample, and keep a reference copy.",
              "Define the quality standard, such as AQL limits, and what defects mean.",
              "Agree the inspection plan: which stages and who inspects.",
              "Include quality terms in the purchase order or contract, with remedies for non-conformance.",
              "Use independent inspectors for key stages, such as pre-shipment inspection.",
              "Record findings, and send corrective action requests to the supplier.",
              "Track defect rates and supplier performance over time."
            ]
          },
          {
            "title": "Tips for importers",
            "bullets": [
              "Do not rely only on supplier QC reports.",
              "Use clear, measurable standards.",
              "Inspect early on large orders, not only at the end.",
              "Keep records and photos as evidence.",
              "Work with suppliers on root causes, not only rejects."
            ]
          }
        ]
      },
      {
        "id": "why-it-matters",
        "title": "Why Quality Control (QC) matters",
        "paragraphs": [
          "Poor quality leads to returns, complaints, lost customers and brand damage. Finding problems at the factory is much cheaper than after shipment. QC also gives a basis for claims, rework or renegotiation. It works best when combined with supplier audits and development."
        ]
      },
      {
        "id": "example",
        "title": "Quality Control (QC) example",
        "paragraphs": [
          "A buyer sources furniture from an overseas factory. It checks incoming materials, inspects production early, and arranges pre-shipment inspection. The inspector finds loose fittings, and the factory fixes them before shipment."
        ]
      },
      {
        "id": "key-points",
        "title": "Key points to remember",
        "bullets": [
          "QC checks the product; QA improves the process.",
          "Check at several stages, not only the end.",
          "Use specifications, samples and AQL limits.",
          "Classify defects as critical, major and minor.",
          "Use independent inspectors for important orders.",
          "Keep records and follow up on corrective actions."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What is quality control?",
        "answer": "Checking that products meet specified standards."
      },
      {
        "question": "What is the difference between QC and QA?",
        "answer": "QC checks products; QA manages processes to prevent defects."
      },
      {
        "question": "What is AQL?",
        "answer": "A sampling standard for deciding whether to accept a batch."
      },
      {
        "question": "Who should do QC?",
        "answer": "The supplier and the buyer or an independent inspector."
      },
      {
        "question": "When should QC happen?",
        "answer": "Throughout production and before shipment."
      }
    ],
    "related": [
      "Pre-Shipment Inspection (PSI)",
      "Supplier Audit",
      "Inspection Certificate",
      "Sample Approval",
      "Supplier Development"
    ]
  },
}
