import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'cabotage': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cabotage reserves transport between two points in the same country for national carriers. Learn how it works, the risks and a real example.",
    summary: "Cabotage is the rule that reserves domestic transport of cargo between two points in one country for that country's own vessels, aircraft or trucks.",
    sections: [
      { id: 'definition', title: "What is Cabotage?", paragraphs: ["Cabotage is a law that stops foreign carriers from moving cargo or passengers between two points inside the same country. It is most common in shipping, where it limits coastal and inter-island trade to ships that are registered, owned or crewed nationally. You will meet the term when a shipment moves port-to-port within one country, or when a foreign-flag vessel is asked to carry domestic cargo."] },
      { id: 'how-it-works', title: "How Cabotage works", paragraphs: ["The rule is checked when the origin and destination of a cargo leg are both in the same country."], bullets: [
        "Who is responsible: the carrier or vessel operator must hold the right national flag or licence. The maritime or transport authority enforces it.",
        "When it applies: on any domestic leg, such as a foreign-flag ship carrying a container between two ports of the same country.",
        "Documents or data required: bill of lading showing both ports, vessel registration, and any cabotage licence or waiver.",
        "Delays, costs or risks: fines, cargo being refused or seized, and costly rerouting through a licensed carrier.",
      ] },
      { id: 'why-it-matters', title: "Why Cabotage matters", paragraphs: ["Cabotage can raise domestic freight costs because fewer carriers are allowed to compete. Freight forwarders must pick a compliant carrier for domestic legs. Carriers and shippers who ignore it risk penalties and delays."] },
      { id: 'example', title: "Cabotage example", paragraphs: ["An exporter has a 20 ft container of garments in Jakarta (Tanjung Priok) that must reach Surabaya before an ocean sailing. A foreign-flag feeder ship offers a low price, but Indonesian cabotage rules require a licensed Indonesian-flag vessel for the domestic leg. The forwarder books the compliant carrier and shows the domestic leg clearly on the bill of lading."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Cabotage applies only when both the pickup and the delivery are inside one country.",
        "The carrier is responsible for holding the right flag or licence, but shippers can be affected by delays.",
        "It appears on the bill of lading, vessel registry papers and licence documents.",
        "Common mistake: assuming an international carrier can also carry domestic cargo on the same voyage.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cabotage?", answer: "assuming an international carrier can also carry domestic cargo on the same voyage." },
    ],
  },
  'cargo': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cargo is goods carried by ship, aircraft, truck or train. Learn the main cargo types, how cargo is documented and a simple shipping example.",
    summary: "Cargo is any goods carried by sea, air, road or rail from one place to another for payment.",
    sections: [
      { id: 'definition', title: "What is Cargo?", paragraphs: ["Cargo means the goods being transported by a carrier, as opposed to the vessel, truck or aircraft carrying them. It can be packed in containers, loaded on pallets, shipped loose as break-bulk or poured in bulk as grain or oil. On shipping documents, cargo is described by its type, quantity, weight and volume."] },
      { id: 'how-it-works', title: "How Cargo works", paragraphs: ["Cargo moves from the shipper to the carrier and then to the consignee under a transport contract."], bullets: [
        "Who is responsible: the shipper declares the cargo; the carrier is responsible for it while it is in the carrier's custody.",
        "When it applies: from pickup or gate-in until delivery to the consignee.",
        "Documents or data required: packing list, commercial invoice, bill of lading or air waybill, plus dangerous goods declarations if relevant.",
        "Delays, costs or risks: wrong descriptions, misdeclared weight, damage, theft and customs holds.",
      ] },
      { id: 'why-it-matters', title: "Why Cargo matters", paragraphs: ["The cargo's type, value and weight decide the freight rate, the equipment needed, the insurance and the customs duties. Incorrect cargo details can cause fines, rejected bookings and denied insurance claims."] },
      { id: 'example', title: "Cargo example", paragraphs: ["A Saudi exporter ships 18 pallets of dates from Jeddah to Rotterdam. The cargo is described on the bill of lading as \"dates, packed in cartons, 12,000 kg, one 40 ft container.\" The forwarder confirms that the description matches the commercial invoice before the carrier's cut-off."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Cargo is the goods; the vessel or truck is the carrier's equipment.",
        "The shipper is responsible for accurate cargo descriptions.",
        "The description appears on the bill of lading, air waybill and commercial invoice.",
        "Common mistake: describing cargo vaguely (for example, \"general goods\"), which causes customs queries.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cargo?", answer: "describing cargo vaguely (for example, \"general goods\"), which causes customs queries." },
    ],
  },
  'cargo-cut-off': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cargo cut-off is the last time to deliver a container to the port or terminal for a sailing. Learn how it works and how to avoid rolled cargo.",
    summary: "Cargo cut-off is the deadline by which a shipper must deliver cargo to the port terminal to be loaded on a specific vessel.",
    sections: [
      { id: 'definition', title: "What is Cargo Cut-Off?", paragraphs: ["Cargo cut-off, also called the closing time, is the last date and time the terminal accepts export containers for a particular sailing. After this deadline the container is usually not loaded and is \"rolled\" to the next vessel. The cut-off is shown on the booking confirmation and the vessel schedule."] },
      { id: 'how-it-works', title: "How Cargo Cut-Off works", paragraphs: ["The carrier sets cut-offs for each voyage based on the vessel's loading plan."], bullets: [
        "Who is responsible: the shipper or forwarder must deliver the cargo on time; the carrier and terminal publish the deadline.",
        "When it applies: usually 1 to 3 days before the vessel's departure, depending on the port and carrier.",
        "Documents or data required: booking confirmation, export customs clearance and, in many ports, the verified gross mass (VGM) declaration.",
        "Delays, costs or risks: rolled cargo, storage charges and missed delivery dates. Separate cut-offs often exist for documents (shipping instructions) and for VGM.",
      ] },
      { id: 'why-it-matters', title: "Why Cargo Cut-Off matters", paragraphs: ["Missing the cut-off delays the shipment by at least a week, and sometimes more on busy trade lanes. It can breach sales contracts, letters of credit and delivery deadlines. Forwarders monitor cut-offs closely because late documents can also cause cost for the exporter."] },
      { id: 'example', title: "Cargo Cut-Off example", paragraphs: ["A vessel sails from Dammam on Friday, and the booking confirmation shows a cargo cut off of Wednesday 14:00. The exporter's truck arrives Wednesday at 15:30, and the terminal refuses the container. The cargo is rolled to the following week's vessel, and the exporter pays extra storage."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "There are usually separate cut-offs for cargo, documents and VGM.",
        "The shipper or forwarder is responsible for meeting them.",
        "The cut-off is printed on the booking confirmation or sailing schedule.",
        "Common mistake: using the vessel departure time instead of the earlier cargo cut-off.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cargo Cut-Off?", answer: "using the vessel departure time instead of the earlier cargo cut-off." },
    ],
  },
  'cargo-insurance': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cargo insurance protects goods against loss or damage in transit. Learn what it covers, how it works and why carrier liability is not enough.",
    summary: "Cargo insurance is a policy that pays the owner of goods if they are lost, damaged or stolen during transport.",
    sections: [
      { id: 'definition', title: "What is Cargo Insurance?", paragraphs: ["Cargo insurance, also called marine cargo insurance, is a contract between the cargo owner and an insurer. It compensates the owner for loss or damage to goods in transit by sea, air, road or rail. It is separate from the carrier's limited liability, which often covers only a small fraction of the real value."] },
      { id: 'how-it-works', title: "How Cargo Insurance works", paragraphs: ["The policy is arranged before the cargo moves, usually for the full invoice value plus a margin."], bullets: [
        "Who is responsible: the buyer or seller, depending on the Incoterm. Under CIF and CIP, the seller must insure; under FOB or EXW, the buyer normally does.",
        "When it applies: from the start of the covered journey until delivery, as set by the policy.",
        "Documents or data required: commercial invoice, packing list, bill of lading or air waybill, and the insurance certificate.",
        "Delays, costs or risks: exclusions (poor packing, delay, inherent vice), deductibles and late claims. Damage should be noted at delivery and claimed within the time limit.",
      ] },
      { id: 'why-it-matters', title: "Why Cargo Insurance matters", paragraphs: ["Carrier liability is usually limited by weight or per package, so uninsured high-value goods can leave the owner with a large loss. Insurance also supports letter of credit requirements, which often require an insurance certificate."] },
      { id: 'example', title: "Cargo Insurance example", paragraphs: ["A company imports electronics worth USD 80,000 from Shenzhen to Dammam. The cargo is insured at 110% of invoice value. When a container is damaged during discharge, the importer files a claim with the survey report, the photos, the bill of lading and the invoice."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "A common basis is 110% of the invoice value, and required for CIF and CIP sales.",
        "The party who bears the risk under the Incoterm should make sure it is insured.",
        "The certificate appears with the invoice, bill of lading and letter of credit documents.",
        "Common mistake: assuming the carrier's liability replaces insurance.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cargo Insurance?", answer: "assuming the carrier's liability replaces insurance." },
    ],
  },
  'carriage-and-insurance-paid-to-cip': {
    eyebrow: 'Freight glossary',
    metaDescription: "CIP is an Incoterm where the seller pays freight and insurance to a named place. Learn how risk transfers and who pays what, with an example.",
    summary: "Carriage and Insurance Paid To (CIP) is an Incoterms rule where the seller pays for transport and insurance to a named destination, but risk passes to the buyer at the first handover.",
    sections: [
      { id: 'definition', title: "What is Carriage and Insurance Paid To (CIP)?", paragraphs: ["CIP is one of the Incoterms rules published by the International Chamber of Commerce and works for any mode of transport. The seller contracts and pays for carriage to the named place of destination and also buys cargo insurance for the buyer's benefit. Risk, however, passes to the buyer when the goods are handed to the first carrier at origin."] },
      { id: 'how-it-works', title: "How Carriage and Insurance Paid To (CIP) works", bullets: [
        "Who is responsible: the seller arranges export clearance, main carriage and insurance; the buyer handles import clearance and duties.",
        "When it applies: costs to the named destination are the seller's; risk transfers at the first carrier.",
        "Documents or data required: commercial invoice, transport document, insurance certificate and export documents. In Incoterms 2020 the insurance should be at least 110% of the contract value with broad (Institute Cargo Clauses A) cover.",
        "Delays, costs or risks: the buyer bears the risk during main carriage, so claims go through the seller's policy. Always name the destination place precisely.",
      ] },
      { id: 'why-it-matters', title: "Why Carriage and Insurance Paid To (CIP) matters", paragraphs: ["CIP gives buyers a ready insurance policy and gives sellers control of the freight. The risk and cost points differ, so unclear contracts cause disputes after damage."] },
      { id: 'example', title: "Carriage and Insurance Paid To (CIP) example", paragraphs: ["A German machine builder sells equipment \"CIP Jeddah Islamic Port.\" The seller books the shipping, buys insurance and passes the certificate to the Saudi buyer. The buyer clears customs in Jeddah and pays import duties and VAT."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Insurance cover under Incoterms 2020 CIP is at least 110% with broad coverage.",
        "The seller pays freight and insurance; the buyer takes the risk from first handover.",
        "The term appears in the sales contract, invoice and letter of credit.",
        "Common mistake: believing the seller bears the risk until the destination.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Carriage and Insurance Paid To (CIP)?", answer: "believing the seller bears the risk until the destination." },
    ],
  },
  'carriage-of-goods-by-sea-act-cogsa': {
    eyebrow: 'Freight glossary',
    metaDescription: "COGSA is the US law governing carrier liability for ocean cargo. Learn the per-package limit, claim deadlines and what shippers should know.",
    summary: "The Carriage of Goods by Sea Act (COGSA) is a US law that sets the rights and liabilities of ocean carriers and cargo owners on shipments to and from the United States.",
    sections: [
      { id: 'definition', title: "What is the Carriage of Goods by Sea Act (COGSA)?", paragraphs: ["COGSA is a United States federal law from 1936 based on the Hague Rules. It applies to ocean shipments moving to or from US ports under a bill of lading. It sets out the carrier's duties, defences and a limit on liability for cargo loss or damage."] },
      { id: 'how-it-works', title: "How COGSA works", bullets: [
        "Who is responsible: the carrier must provide a seaworthy vessel and care for the cargo; the shipper must describe the cargo accurately.",
        "When it applies: from loading to discharge, and through clauses in the bill of lading.",
        "Documents or data required: the bill of lading, including a declared value if you want more than the standard limit.",
        "Delays, costs or risks: the default carrier liability is limited to USD 500 per package or customary freight unit, unless a higher value is declared. Notice of loss and a suit deadline of one year apply.",
      ] },
      { id: 'why-it-matters', title: "Why COGSA matters", paragraphs: ["The liability limit is far below the value of many cargoes, so shippers should buy cargo insurance. Missing the claim deadlines can end the right to recover."] },
      { id: 'example', title: "COGSA example", paragraphs: ["A container of machinery is damaged on a voyage from Houston to Dammam. The bill of lading incorporates COGSA, so the carrier's liability is limited per package unless a higher value was declared. The shipper's cargo insurer pays the claim and then pursues the carrier within the time limit."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Limit: USD 500 per package or customary freight unit unless a higher value is declared.",
        "Suit must generally be brought within one year of delivery.",
        "It is referenced in the bill of lading terms.",
        "Common mistake: assuming the carrier will pay the full cargo value.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Carriage of Goods by Sea Act (COGSA)?", answer: "assuming the carrier will pay the full cargo value." },
    ],
  },
  'carriage-paid-to-cpt': {
    eyebrow: 'Freight glossary',
    metaDescription: "CPT is an Incoterm where the seller pays freight to a named place, but risk passes at first handover. See how it works with an example.",
    summary: "Carriage Paid To (CPT) is an Incoterms rule where the seller pays freight to a named destination, while risk moves to the buyer once the goods are handed to the first carrier.",
    sections: [
      { id: 'definition', title: "What is Carriage Paid To (CPT)?", paragraphs: ["CPT is an Incoterms rule for any mode of transport. The seller arranges and pays for carriage to an agreed place, and clears the goods for export. The seller has no duty to buy insurance, and the buyer takes the risk of loss or damage after the goods are given to the first carrier."] },
      { id: 'how-it-works', title: "How Carriage Paid To (CPT) works", bullets: [
        "Who is responsible: the seller pays freight and export clearance; the buyer pays import duties and takes the transit risk.",
        "When it applies: freight is the seller's cost up to the named place; risk transfers at first handover.",
        "Documents or data required: commercial invoice, transport document and export clearance. The buyer should arrange insurance.",
        "Delays, costs or risks: buyer exposure during transit and unclear destination names, which lead to disputes about terminal charges.",
      ] },
      { id: 'why-it-matters', title: "Why Carriage Paid To (CPT) matters", paragraphs: ["CPT looks like the seller covers everything to destination, but the buyer carries the transit risk. Buyers who forget insurance may have no cover if goods are damaged."] },
      { id: 'example', title: "Carriage Paid To (CPT) example", paragraphs: ["An Indian textile exporter sells \"CPT Riyadh Dry Port.\" The seller books the shipping and trucking to Riyadh. Once the cargo is handed to the first carrier in India, the Saudi buyer bears the risk and buys insurance."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "No insurance duty for the seller under CPT.",
        "Seller pays freight; buyer carries the risk from first handover.",
        "It appears in the sales contract, invoice and transport document.",
        "Common mistake: confusing CPT with CIP, which includes insurance.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Carriage Paid To (CPT)?", answer: "confusing CPT with CIP, which includes insurance." },
    ],
  },
  'carrier': {
    eyebrow: 'Freight glossary',
    metaDescription: "A carrier is the company that transports cargo by sea, air, road or rail. Learn its duties, liability and how it differs from a freight forwarder.",
    summary: "A carrier is the company that physically moves cargo, or contracts to move it, under a bill of lading or air waybill.",
    sections: [
      { id: 'definition', title: "What is a Carrier?", paragraphs: ["A carrier is the party that agrees to transport goods and is responsible for them in transit. Examples include shipping lines, airlines, trucking companies and railways. The carrier is named on the transport document and issues the bill of lading or air waybill."] },
      { id: 'how-it-works', title: "How a Carrier works", bullets: [
        "Who is responsible: the carrier is responsible for the cargo from receipt to delivery, within the limits of the contract and law.",
        "When it applies: from the moment it takes custody of the goods until it delivers them to the consignee.",
        "Documents or data required: booking confirmation, bill of lading or air waybill, and shipper's instructions.",
        "Delays, costs or risks: schedule changes, rolled cargo, surcharges and limited liability for loss or damage.",
      ] },
      { id: 'why-it-matters', title: "Why a Carrier matters", paragraphs: ["The carrier's terms set freight rates, transit time and liability limits. A freight forwarder compares carriers and manages the booking, but the carrier holds the legal responsibility for physical transport."] },
      { id: 'example', title: "Carrier example", paragraphs: ["A shipper books a 40 ft container from Jeddah to Hamburg with a container shipping line. The line issues the bill of lading naming itself as carrier, and the container sails on its vessel."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Carrier and freight forwarder are different roles.",
        "The carrier is liable for cargo in custody, but with limits.",
        "The carrier is named on the bill of lading or air waybill.",
        "Common mistake: assuming the forwarder is the carrier when only the line or airline is.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Carrier?", answer: "assuming the forwarder is the carrier when only the line or airline is." },
    ],
  },
  'cash-against-documents-cad': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cash Against Documents (CAD) releases shipping documents to the buyer only after payment. Learn how it works, risks and a trade example.",
    summary: "Cash Against Documents (CAD) is a payment term where the buyer pays and then receives the shipping documents needed to collect the cargo.",
    sections: [
      { id: 'definition', title: "What is Cash Against Documents (CAD)?", paragraphs: ["CAD is a trade payment method in which a bank holds the shipping documents, such as the original bill of lading, until the buyer pays. Only after payment can the buyer collect the goods. It sits between advance payment and open account in risk for both sides."] },
      { id: 'how-it-works', title: "How Cash Against Documents (CAD) works", bullets: [
        "Who is responsible: the seller ships and sends documents to a bank; the buyer pays the bank to receive them.",
        "When it applies: after shipment, before the cargo can be released.",
        "Documents or data required: original bill of lading, commercial invoice, packing list and the collection instruction.",
        "Delays, costs or risks: if the buyer refuses to pay, the cargo may sit at the port and incur demurrage and storage.",
      ] },
      { id: 'why-it-matters', title: "Why Cash Against Documents (CAD) matters", paragraphs: ["CAD protects the seller from releasing goods before payment, but unlike a letter of credit, no bank guarantees payment. Shippers must plan for unpaid cargo and the extra port costs."] },
      { id: 'example', title: "Cash Against Documents (CAD) example", paragraphs: ["A Turkish furniture exporter ships to Riyadh on CAD terms. The documents go to the buyer's bank. The buyer pays the bank, receives the original bill of lading and then clears the cargo at the port."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Payment comes before document release.",
        "The buyer pays; the bank handles documents.",
        "Key document: original bill of lading.",
        "Common mistake: shipping without checking the buyer's reliability, since no bank guarantee exists.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cash Against Documents (CAD)?", answer: "shipping without checking the buyer's reliability, since no bank guarantee exists." },
    ],
  },
  'cash-in-advance-cia': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cash in Advance (CIA) means the buyer pays before the goods ship. Learn how it works, its benefits and risks, and see a shipping example.",
    summary: "Cash in Advance (CIA) is a payment term where the buyer pays the seller in full, or in part, before the goods are shipped.",
    sections: [
      { id: 'definition', title: "What is Cash in Advance (CIA)?", paragraphs: ["CIA is the lowest-risk payment term for an exporter. The buyer pays by bank transfer or similar means before the seller ships or, in some cases, before production begins. The seller then arranges shipment once funds are received."] },
      { id: 'how-it-works', title: "How Cash in Advance (CIA) works", bullets: [
        "Who is responsible: the buyer pays; the seller ships only after confirmed receipt.",
        "When it applies: at order, or before dispatch.",
        "Documents or data required: proforma invoice, bank transfer details and proof of payment.",
        "Delays, costs or risks: the buyer carries the risk of non-delivery, and international transfers can add bank charges and delays.",
      ] },
      { id: 'why-it-matters', title: "Why Cash in Advance (CIA) matters", paragraphs: ["The seller avoids credit risk, so CIA is common with new customers or high-risk markets. Buyers may push back, so exporters often offer deposits or other terms to win orders."] },
      { id: 'example', title: "Cash in Advance (CIA) example", paragraphs: ["A small UAE exporter selling spare parts to a new customer asks for full payment on a proforma invoice. The buyer transfers the money, the seller confirms receipt and books the shipment."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Payment is made before shipment.",
        "The seller is the safer party; the buyer bears non-delivery risk.",
        "It appears on the proforma invoice and sales contract.",
        "Common mistake: shipping before the transfer has cleared in the seller's account.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cash in Advance (CIA)?", answer: "shipping before the transfer has cleared in the seller's account." },
    ],
  },
  'certificate-of-analysis-coa': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Certificate of Analysis (COA) shows lab test results for a product batch. Learn when it is required, what it contains and how it is used.",
    summary: "A Certificate of Analysis (COA) is a document from a manufacturer or laboratory that confirms a product batch meets its specifications.",
    sections: [
      { id: 'definition', title: "What is a Certificate of Analysis (COA)?", paragraphs: ["A COA lists the test results of a specific batch, such as purity, moisture, composition or contaminants, and compares them with the agreed specification. It is common for chemicals, food, pharmaceuticals, cosmetics and commodities. It is signed by the manufacturer's quality team or an independent lab."] },
      { id: 'how-it-works', title: "How a Certificate of Analysis (COA) works", bullets: [
        "Who is responsible: the manufacturer or an accredited lab issues it; the exporter supplies it with the shipping documents.",
        "When it applies: after production or sampling, before shipment, and sometimes at the destination for customs or buyer checks.",
        "Documents or data required: batch or lot number, product name, test methods, results, specification limits, date and signature.",
        "Delays, costs or risks: batch numbers that do not match the invoice or labels, which can lead to customs holds or rejected goods.",
      ] },
      { id: 'why-it-matters', title: "Why a Certificate of Analysis (COA) matters", paragraphs: ["Buyers and regulators use it as proof of quality. Many importers of food and chemicals must provide it for clearance, so a missing or mismatched COA can delay cargo."] },
      { id: 'example', title: "Certificate of Analysis (COA) example", paragraphs: ["An exporter ships 20 tonnes of edible oil from Port Klang to Jeddah. The COA shows acidity and moisture results for batch 2417, which match the labels and the invoice. The importer submits it with the customs documents."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "A COA is batch-specific.",
        "The manufacturer or lab issues it.",
        "It travels with the invoice and packing list.",
        "Common mistake: batch numbers on the COA that differ from those on the cargo.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Certificate of Analysis (COA)?", answer: "batch numbers on the COA that differ from those on the cargo." },
    ],
  },
  'certificate-of-conformity-coc': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Certificate of Conformity (CoC) proves goods meet required standards or regulations. Learn who issues it, when it is needed and a clear example.",
    summary: "A Certificate of Conformity (CoC) is a document that confirms a product meets the technical standards or regulations of the destination country.",
    sections: [
      { id: 'definition', title: "What is a Certificate of Conformity (CoC)?", paragraphs: ["A CoC states that goods comply with specific standards, safety rules or technical regulations. Many countries require it for regulated products such as electronics, toys, vehicles and construction materials. It may be issued by the manufacturer or, more often, by an approved inspection body."] },
      { id: 'how-it-works', title: "How a Certificate of Conformity (CoC) works", bullets: [
        "Who is responsible: the exporter or manufacturer obtains it; the importer uses it for customs clearance.",
        "When it applies: before shipment (pre-shipment conformity) or before customs release.",
        "Documents or data required: product details, applicable standard, test reports, invoice and the issuing body's stamp or number.",
        "Delays, costs or risks: wrong standard, expired certificate or a non-approved issuer, which can lead to rejection or re-export.",
      ] },
      { id: 'why-it-matters', title: "Why a Certificate of Conformity (CoC) matters", paragraphs: ["Without a valid CoC, regulated goods may not clear customs. Buyers also rely on it as proof of compliance and safety."] },
      { id: 'example', title: "Certificate of Conformity (CoC) example", paragraphs: ["An exporter sends household electrical appliances from China to Saudi Arabia. The shipment includes a CoC issued under the destination's conformity scheme, plus the invoice and packing list, so the importer can clear it at the port."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Requirements depend on the product and the destination country.",
        "The exporter or manufacturer arranges it; the importer needs it at clearance.",
        "It appears with the commercial invoice and customs documents.",
        "Common mistake: using a certificate from an issuer the destination does not recognise.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Certificate of Conformity (CoC)?", answer: "using a certificate from an issuer the destination does not recognise." },
    ],
  },
  'certificate-of-free-sale': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Certificate of Free Sale proves a product is legally sold in its home country. Learn who issues it, when importers need it and an example.",
    summary: "A Certificate of Free Sale is an official document confirming that a product is legally sold in the country where it is made or exported from.",
    sections: [
      { id: 'definition', title: "What is a Certificate of Free Sale?", paragraphs: ["A Certificate of Free Sale states that a product meets the regulations of the exporting country and can be sold freely there. It is commonly requested for food, cosmetics, medical devices, supplements and pharmaceuticals. It is usually issued by a government agency, chamber of commerce or health authority."] },
      { id: 'how-it-works', title: "How a Certificate of Free Sale works", bullets: [
        "Who is responsible: the exporter or manufacturer applies; the issuing authority certifies.",
        "When it applies: before shipment, often when the importer registers the product or applies for an import permit.",
        "Documents or data required: product name and description, manufacturer details, company licence, and sometimes legalisation or an apostille.",
        "Delays, costs or risks: processing time, expiry dates and legalisation steps that can hold up product registration.",
      ] },
      { id: 'why-it-matters', title: "Why a Certificate of Free Sale matters", paragraphs: ["Many importing countries will not register or clear regulated goods without it. A missing or expired certificate can stop a launch or cause cargo to be held at the port."] },
      { id: 'example', title: "Certificate of Free Sale example", paragraphs: ["A Malaysian cosmetics brand exports skincare products to Saudi Arabia. The importer needs a Certificate of Free Sale from the Malaysian authority to register the products, and the exporter sends it before the first shipment is booked."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "It confirms home-market legality, not quality or safety testing.",
        "The exporter applies; a government body or chamber issues it.",
        "It supports product registration and import permits.",
        "Common mistake: submitting an expired certificate or one without the required legalisation.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Certificate of Free Sale?", answer: "submitting an expired certificate or one without the required legalisation." },
    ],
  },
  'certificate-of-origin-co': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Certificate of Origin (CO) shows where goods were made and can unlock lower duties. Learn the types, who issues it and a shipping example.",
    summary: "A Certificate of Origin (CO) is a document that states the country where goods were manufactured, produced or processed.",
    sections: [
      { id: 'definition', title: "What is a Certificate of Origin (CO)?", paragraphs: ["A CO identifies the country of origin of goods and is used by customs to apply the correct duty, quotas or restrictions. There are two common kinds: non-preferential certificates, which simply declare origin, and preferential certificates, which let goods qualify for reduced or zero duty under a trade agreement. Chambers of commerce usually issue them."] },
      { id: 'how-it-works', title: "How a Certificate of Origin (CO) works", bullets: [
        "Who is responsible: the exporter applies with proof of origin; the issuing chamber or authority verifies and signs.",
        "When it applies: before or at shipment, and presented at import clearance.",
        "Documents or data required: commercial invoice, packing list, product description, HS code and manufacturing details.",
        "Delays, costs or risks: origin rules not met, wrong HS codes, and certificates that do not match the invoice, which can lead to duty being charged in full.",
      ] },
      { id: 'why-it-matters', title: "Why a Certificate of Origin (CO) matters", paragraphs: ["A valid preferential certificate can cut the import duty bill significantly. Some countries and letters of credit also require a CO for clearance or payment."] },
      { id: 'example', title: "Certificate of Origin (CO) example", paragraphs: ["An exporter ships ceramic tiles from Egypt to Jeddah. The chamber of commerce issues a CO, the importer submits it with the invoice and bill of lading, and customs checks the origin before applying the correct duty."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Preferential origin requires meeting the trade agreement's rules, not just shipping from the country.",
        "The exporter applies; a chamber or authority issues it.",
        "It is shown with the invoice, bill of lading and customs entry.",
        "Common mistake: confusing the country of shipment with the country of origin.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Certificate of Origin (CO)?", answer: "confusing the country of shipment with the country of origin." },
    ],
  },
  'chargeable-weight': {
    eyebrow: 'Freight glossary',
    metaDescription: "Chargeable weight is the greater of actual or volumetric weight used to price freight. Learn the formula, see an air freight example and avoid surprises.",
    summary: "Chargeable weight is the weight a carrier uses to price a shipment, taken as the higher of its actual weight or its volumetric weight.",
    sections: [
      { id: 'definition', title: "What is Chargeable Weight?", paragraphs: ["Carriers charge for the space cargo takes up as well as its weight. Chargeable weight compares the actual gross weight with the volumetric (dimensional) weight and uses whichever is higher. It is most common in air freight and courier shipping, and it also applies to LCL sea freight."] },
      { id: 'how-it-works', title: "How Chargeable Weight works", bullets: [
        "Who is responsible: the carrier or forwarder calculates it; the shipper supplies accurate weights and dimensions.",
        "When it applies: at quotation, booking and when cargo is measured at the airline or warehouse.",
        "Documents or data required: packing list with weight and length, width and height of every package.",
        "Delays, costs or risks: wrong measurements lead to re-weighing and invoice corrections. Common formulas: air freight volumetric kg = L x W x H (cm) / 6,000; for LCL sea freight, 1 CBM is usually treated as 1,000 kg.",
      ] },
      { id: 'why-it-matters', title: "Why Chargeable Weight matters", paragraphs: ["Light but bulky cargo can cost far more than its weight suggests. Packing smaller and measuring accurately is the simplest way to reduce freight cost."] },
      { id: 'example', title: "Chargeable Weight example", paragraphs: ["A box measures 100 x 60 x 50 cm and weighs 40 kg. Volumetric weight is 100 x 60 x 50 / 6,000 = 50 kg. The airline bills 50 kg, not 40 kg."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Chargeable weight is the higher of actual and volumetric weight.",
        "The carrier calculates it using its own divisor, so always check the quote.",
        "It appears on the air waybill, quotation and freight invoice.",
        "Common mistake: quoting freight from actual weight only.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Chargeable Weight?", answer: "quoting freight from actual weight only." },
    ],
  },
  'chassis': {
    eyebrow: 'Freight glossary',
    metaDescription: "A chassis is the wheeled frame that carries a shipping container on a truck. Learn how chassis are used, charged and what to watch for.",
    summary: "A chassis is the wheeled steel frame on which a shipping container is mounted so a truck can pull it over the road.",
    sections: [
      { id: 'definition', title: "What is a Chassis?", paragraphs: ["A chassis is a trailer frame built to carry ISO shipping containers. It lets a truck move containers between ports, rail yards, warehouses and depots. Chassis come in 20 ft, 40 ft and extendable sizes, and some are owned by the carrier, the trucker or a pool."] },
      { id: 'how-it-works', title: "How a Chassis works", bullets: [
        "Who is responsible: the trucker normally provides it, or the carrier or a pool company supplies it depending on the market.",
        "When it applies: during pickup, delivery and return of containers by road.",
        "Documents or data required: container number, chassis number, interchange receipt (equipment condition report) and pickup and return times.",
        "Delays, costs or risks: daily chassis usage fees, shortages at peak times and damage claims when the interchange record is missing.",
      ] },
      { id: 'why-it-matters', title: "Why a Chassis matters", paragraphs: ["Delays at the terminal or warehouse can add chassis charges on top of container detention. Timing and booking the right chassis type helps avoid avoidable costs."] },
      { id: 'example', title: "Chassis example", paragraphs: ["A 40 ft container is picked up at Dammam Port on a chassis, delivered to a warehouse in Riyadh and unloaded within the free time. The trucker returns the empty container and chassis the same day, so no extra charges apply."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "A chassis carries the container; it is not part of the container itself.",
        "The trucker, carrier or pool provider is responsible depending on the contract.",
        "Chassis details appear on the interchange receipt.",
        "Common mistake: keeping the chassis too long and paying daily usage fees.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Chassis?", answer: "keeping the chassis too long and paying daily usage fees." },
    ],
  },
  'clean-bill-of-lading': {
    eyebrow: 'Freight glossary',
    metaDescription: "A clean bill of lading shows cargo was received in good condition, with no damage remarks. Learn why banks and buyers insist on it, with an example.",
    summary: "A clean bill of lading is a bill of lading that carries no remarks about damaged or defective cargo or packaging.",
    sections: [
      { id: 'definition', title: "What is a Clean Bill of Lading?", paragraphs: ["A clean bill of lading confirms that the carrier received the goods in apparent good order and condition. If the carrier notes damage, shortage or poor packing, the bill becomes \"claused\" or \"unclean\" (also called a foul bill of lading). Banks and buyers prefer clean bills."] },
      { id: 'how-it-works', title: "How a Clean Bill of Lading works", bullets: [
        "Who is responsible: the carrier inspects the cargo on receipt and decides whether to add remarks; the shipper ensures cargo and packing are in good condition.",
        "When it applies: when the bill of lading is issued after loading or receipt.",
        "Documents or data required: the bill of lading, plus the tally and cargo condition records.",
        "Delays, costs or risks: a claused bill can cause a bank to reject documents under a letter of credit and delay payment.",
      ] },
      { id: 'why-it-matters', title: "Why a Clean Bill of Lading matters", paragraphs: ["Payment and cargo release often depend on it. A claused bill can lead to refused payment, disputes or insurance complications."] },
      { id: 'example', title: "Clean Bill of Lading example", paragraphs: ["An exporter ships steel pipes under a letter of credit that requires a clean on-board bill of lading. The carrier finds no damage at loading, issues a clean bill, and the bank pays against the documents."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "\"Clean\" means no adverse remarks on cargo or packing.",
        "The carrier issues it, but the shipper must deliver good-condition cargo.",
        "It appears on the bill of lading and in letter of credit conditions.",
        "Common mistake: loading damaged or poorly packed cargo and getting a claused bill.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Clean Bill of Lading?", answer: "loading damaged or poorly packed cargo and getting a claused bill." },
    ],
  },
  'cold-chain': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cold chain is the temperature-controlled supply chain for perishable goods. Learn how it works, typical temperatures, risks and a real example.",
    summary: "The cold chain is an unbroken, temperature-controlled supply chain that keeps perishable goods within a safe range from origin to delivery.",
    sections: [
      { id: 'definition', title: "What is Cold Chain?", paragraphs: ["Cold chain logistics uses refrigerated storage, containers, trucks and aircraft to protect goods such as fresh food, frozen products, vaccines and pharmaceuticals. Temperature must stay within a set range throughout the journey. Refrigerated sea containers are called reefers."] },
      { id: 'how-it-works', title: "How Cold Chain works", bullets: [
        "Who is responsible: every party handling the cargo, but mainly the shipper, carrier and cold storage operator.",
        "When it applies: from production or packing through loading, transport, transfers and final delivery.",
        "Documents or data required: temperature settings, pre-cooling records, temperature logger data and product specifications. Typical ranges include chilled at about 0 to 8 degrees C and frozen at about minus 18 degrees C or lower, but each product has its own requirement.",
        "Delays, costs or risks: power failures, long waits at terminals, wrong set-point and customs inspections that expose goods to heat.",
      ] },
      { id: 'why-it-matters', title: "Why Cold Chain matters", paragraphs: ["A temperature break can spoil an entire shipment and create safety and liability issues. Cold chain freight also costs more because of equipment, power and monitoring."] },
      { id: 'example', title: "Cold Chain example", paragraphs: ["An exporter ships frozen chicken from Brazil to Jeddah in a reefer container set at minus 18 degrees C. The container is plugged in at the port, the logger data is saved and the importer checks the temperature record on arrival."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "The temperature range must be agreed and set before loading.",
        "The shipper must pre-cool and the carrier must maintain the set point.",
        "Temperature logs are key evidence in claims.",
        "Common mistake: loading warm cargo into a reefer, which is built to hold temperature, not cool goods down.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cold Chain?", answer: "loading warm cargo into a reefer, which is built to hold temperature, not cool goods down." },
    ],
  },
  'commercial-invoice': {
    eyebrow: 'Freight glossary',
    metaDescription: "A commercial invoice is the seller's bill to the buyer and the key customs document. Learn what it must contain, who prepares it and see an example.",
    summary: "A commercial invoice is the seller's bill for goods sold internationally and the main document customs uses to assess value and duties.",
    sections: [
      { id: 'definition', title: "What is a Commercial Invoice?", paragraphs: ["A commercial invoice lists the buyer, seller, goods, quantities, unit prices, total value, currency and trade terms (Incoterms) for an international sale. Customs authorities use it to determine the customs value and the duties and taxes due. It is one of the most important export and import documents."] },
      { id: 'how-it-works', title: "How a Commercial Invoice works", bullets: [
        "Who is responsible: the seller or exporter prepares it; the importer or customs broker uses it for clearance.",
        "When it applies: when the sale is agreed and shipment is prepared, and again at customs clearance.",
        "Documents or data required: seller and buyer details, invoice number and date, goods description, HS codes, quantity, unit and total value, currency, Incoterm, country of origin and payment terms.",
        "Delays, costs or risks: undervaluation, vague descriptions or missing data, which can lead to customs queries, penalties and delays.",
      ] },
      { id: 'why-it-matters', title: "Why a Commercial Invoice matters", paragraphs: ["The invoice value drives duties, VAT and insurance. Errors can lead to extra costs, holds and compliance problems for both exporter and importer."] },
      { id: 'example', title: "Commercial Invoice example", paragraphs: ["An exporter in Istanbul ships 500 cartons of pasta to Dammam. The invoice shows the HS code, price per carton, total in USD and the Incoterm CIF Dammam, which the importer's broker uses to declare the goods."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Value, description and Incoterm must be accurate and consistent with other documents.",
        "The seller prepares it; customs relies on it.",
        "It appears with the packing list, bill of lading and customs declaration.",
        "Common mistake: invoice details that differ from the packing list or bill of lading.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Commercial Invoice?", answer: "invoice details that differ from the packing list or bill of lading." },
    ],
  },
  'commodity-trading': {
    eyebrow: 'Freight glossary',
    metaDescription: "Commodity trading is the buying and selling of raw materials like oil, grain and metals. Learn how it connects to shipping, with a practical example.",
    summary: "Commodity trading is the buying and selling of raw materials such as oil, grain, metals and agricultural products, usually in large volumes.",
    sections: [
      { id: 'definition', title: "What is Commodity Trading?", paragraphs: ["Commodity traders buy and sell standardised raw materials on exchanges or through private contracts. Physical commodity trading involves moving the goods, usually in bulk, by ship, rail or pipeline. Logistics, inspection and documentation are central to the trade."] },
      { id: 'how-it-works', title: "How Commodity Trading works", bullets: [
        "Who is responsible: the seller delivers and the buyer pays under the contract, while shipping lines or vessel owners carry the goods.",
        "When it applies: from contract signing through loading, voyage, discharge and payment.",
        "Documents or data required: sales contract, bill of lading, certificate of quality and quantity, certificate of origin and letter of credit.",
        "Delays, costs or risks: price swings, demurrage at ports, quality disputes and sanctions or compliance checks.",
      ] },
      { id: 'why-it-matters', title: "Why Commodity Trading matters", paragraphs: ["Shipping cost, timing and cargo quality directly affect trading margins. Delays or disputes about quality and quantity can be very costly on large cargoes."] },
      { id: 'example', title: "Commodity Trading example", paragraphs: ["A trading company buys 30,000 tonnes of wheat from a Black Sea exporter and sells it to a buyer in Jeddah. A bulk carrier is chartered, an independent inspector issues quality and weight certificates at loading, and payment is made against shipping documents."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Cargo is often carried in bulk under charter parties.",
        "Quality and quantity inspections protect both buyer and seller.",
        "Key documents include the bill of lading and inspection certificates.",
        "Common mistake: ignoring port delays and demurrage when pricing the deal.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Commodity Trading?", answer: "ignoring port delays and demurrage when pricing the deal." },
    ],
  },
  'congestion-surcharge': {
    eyebrow: 'Freight glossary',
    metaDescription: "A congestion surcharge is an extra fee carriers charge when ports are congested. Learn how it works, who pays and how to plan around it.",
    summary: "A congestion surcharge is an extra fee charged by carriers when port congestion causes delays and extra costs.",
    sections: [
      { id: 'definition', title: "What is a Congestion Surcharge?", paragraphs: ["When a port is overcrowded, ships wait longer at anchor, schedules slip and carriers incur extra costs. Carriers may add a congestion surcharge to cover this, usually per container or per tonne. It appears on the freight quotation or invoice as a separate line."] },
      { id: 'how-it-works', title: "How a Congestion Surcharge works", bullets: [
        "Who is responsible: the carrier announces and applies it; the shipper or consignee pays, depending on the freight terms.",
        "When it applies: at specific ports for a defined period, and often only for cargo to or from that port.",
        "Documents or data required: carrier surcharge notice, booking confirmation and freight invoice.",
        "Delays, costs or risks: surcharges can change at short notice and apply on top of the base freight rate.",
      ] },
      { id: 'why-it-matters', title: "Why a Congestion Surcharge matters", paragraphs: ["It raises the true cost of a shipment and can be missed if only the base rate is compared. Checking the carrier's current surcharge notices avoids invoice surprises."] },
      { id: 'example', title: "Congestion Surcharge example", paragraphs: ["A freight forwarder quotes ocean freight to a congested port. The carrier adds USD 150 per container congestion surcharge for cargo arriving after a given date, and the surcharge is shown on the booking confirmation."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "It is temporary and tied to specific ports.",
        "The carrier sets it; the party paying freight bears it.",
        "It appears on the quotation, booking confirmation and invoice.",
        "Common mistake: comparing only base freight and missing surcharges.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Congestion Surcharge?", answer: "comparing only base freight and missing surcharges." },
    ],
  },
  'consignee': {
    eyebrow: 'Freight glossary',
    metaDescription: "The consignee is the person or company that receives the shipped goods. Learn the consignee's role, duties and how it appears on shipping documents.",
    summary: "The consignee is the person or company named on the transport document to receive the goods at destination.",
    sections: [
      { id: 'definition', title: "What is a Consignee?", paragraphs: ["The consignee is the receiving party in a shipment. The name and address appear on the bill of lading or air waybill. In most cases the consignee is the buyer or importer, but it can also be a bank, agent or other nominee."] },
      { id: 'how-it-works', title: "How a Consignee works", bullets: [
        "Who is responsible: the consignee takes delivery, clears customs (directly or through a broker) and pays import duties and local charges unless agreed otherwise.",
        "When it applies: from arrival notice through customs clearance and final delivery.",
        "Documents or data required: original or released bill of lading or air waybill, commercial invoice, packing list, delivery order and import licences or permits.",
        "Delays, costs or risks: wrong consignee details, missing import registration, and unpaid charges that block release.",
      ] },
      { id: 'why-it-matters', title: "Why a Consignee matters", paragraphs: ["The consignee has the right to collect the goods and, in many cases, carries import compliance duties. Errors in the consignee name or tax ID can delay clearance or lead to cargo release problems."] },
      { id: 'example', title: "Consignee example", paragraphs: ["A supplier in Vietnam ships furniture to a buyer in Riyadh. The bill of lading names the Riyadh buyer as consignee, who then presents it with the delivery order to collect the container."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "The consignee is the receiving party, not always the buyer.",
        "Details must match the invoice and import registration exactly.",
        "Named on the bill of lading or air waybill.",
        "Common mistake: spelling or tax ID errors that cause customs holds.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Consignee?", answer: "spelling or tax ID errors that cause customs holds." },
    ],
  },
  'consignment': {
    eyebrow: 'Freight glossary',
    metaDescription: "A consignment is a shipment of goods sent from one sender to one receiver under one transport document. Learn the meaning, uses and an example.",
    summary: "A consignment is a batch of goods sent from one consignor to one consignee under a single transport document.",
    sections: [
      { id: 'definition', title: "What is a Consignment?", paragraphs: ["In shipping, a consignment is the shipment covered by one bill of lading, air waybill or consignment note. It can be a single parcel, a pallet or many containers. The word is also used in sales: \"goods on consignment\" means the seller keeps ownership until the goods are sold on."] },
      { id: 'how-it-works', title: "How a Consignment works", bullets: [
        "Who is responsible: the consignor prepares it, the carrier transports it and the consignee receives it.",
        "When it applies: from booking and handover to the carrier until delivery.",
        "Documents or data required: consignment note, bill of lading or air waybill, invoice and packing list.",
        "Delays, costs or risks: mixed or split consignments can complicate customs, tracking and claims.",
      ] },
      { id: 'why-it-matters', title: "Why a Consignment matters", paragraphs: ["The consignment is the unit on which freight, customs and liability are normally calculated. Clear consignment details make tracking, clearance and claims simpler."] },
      { id: 'example', title: "Consignment example", paragraphs: ["A manufacturer sends 24 pallets of tiles from Jeddah to Muscat on one truck under one road consignment note. The consignee signs the note on delivery, and any damage is recorded on the same document."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "One consignment normally equals one transport document.",
        "The consignor, carrier and consignee all have roles.",
        "Appears on the consignment note, bill of lading or air waybill.",
        "Common mistake: mixing the shipping meaning with the \"consignment sale\" meaning.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Consignment?", answer: "mixing the shipping meaning with the \"consignment sale\" meaning." },
    ],
  },
  'consignor': {
    eyebrow: 'Freight glossary',
    metaDescription: "The consignor is the sender who ships the goods. Learn the consignor's duties, how it differs from the shipper and an example.",
    summary: "The consignor is the person or company that sends the goods and hands them to the carrier.",
    sections: [
      { id: 'definition', title: "What is a Consignor?", paragraphs: ["The consignor is the sender of a shipment, often the seller or exporter. The name appears on the transport document as consignor, and it is usually the same as the shipper, although a forwarder or agent can sometimes be named as shipper on the bill of lading."] },
      { id: 'how-it-works', title: "How a Consignor works", bullets: [
        "Who is responsible: the consignor packs the goods, provides accurate information, completes export formalities and hands cargo to the carrier.",
        "When it applies: from preparing the shipment until delivery to the carrier and, in some cases, beyond, depending on the Incoterm.",
        "Documents or data required: commercial invoice, packing list, export declaration, booking and shipping instructions.",
        "Delays, costs or risks: wrong descriptions, poor packing, missing export documents and responsibility for misdeclared dangerous goods.",
      ] },
      { id: 'why-it-matters', title: "Why a Consignor matters", paragraphs: ["The consignor is accountable for the accuracy of cargo information and for packing. Errors can cause fines, rejected cargo or liability for damage."] },
      { id: 'example', title: "Consignor example", paragraphs: ["A Saudi petrochemical producer sends polymer bags to a buyer in India. The producer is named as consignor, gives the forwarder the shipping instructions and completes export clearance."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "The consignor sends; the consignee receives.",
        "Responsible for packing, documents and accurate declarations.",
        "Named on the bill of lading, air waybill and consignment note.",
        "Common mistake: assuming the carrier checks the cargo description for accuracy.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Consignor?", answer: "assuming the carrier checks the cargo description for accuracy." },
    ],
  },
  'consolidation': {
    eyebrow: 'Freight glossary',
    metaDescription: "Consolidation combines several small shipments into one container to cut freight costs. Learn how LCL consolidation works with a clear example.",
    summary: "Consolidation is the practice of combining several smaller shipments from different shippers into one container or load.",
    sections: [
      { id: 'definition', title: "What is Consolidation?", paragraphs: ["Consolidation lets small shippers share container space instead of paying for a full container. A freight forwarder or consolidator collects less-than-container-load (LCL) cargo, loads it into one container at origin, and separates it again at destination (deconsolidation). Each shipper receives its own house bill of lading."] },
      { id: 'how-it-works', title: "How Consolidation works", bullets: [
        "Who is responsible: the consolidator or forwarder organises the loading, issues house bills and books the master container with the carrier.",
        "When it applies: at the origin warehouse (CFS) before the container is sealed and shipped.",
        "Documents or data required: house bills of lading, a master bill of lading, packing lists, invoices and cargo manifests.",
        "Delays, costs or risks: waiting for enough cargo to fill the container, handling charges and a delay if one shipper's cargo holds up customs for the whole box.",
      ] },
      { id: 'why-it-matters', title: "Why Consolidation matters", paragraphs: ["Shippers pay only for the space they use, which lowers cost on small volumes. The trade off is longer transit time because of consolidation and deconsolidation steps."] },
      { id: 'example', title: "Consolidation example", paragraphs: ["Three exporters in Shenzhen each have 3 to 6 CBM of cargo bound for Jeddah. A forwarder consolidates them into one 20 ft container, issues three house bills, and deconsolidates the cargo at the Jeddah CFS."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "It is mainly used for LCL shipments.",
        "The consolidator or forwarder is responsible for the master container.",
        "Each shipper receives a house bill of lading.",
        "Common mistake: expecting FCL transit times on consolidated cargo.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Consolidation?", answer: "expecting FCL transit times on consolidated cargo." },
    ],
  },
  'consular-invoice': {
    eyebrow: 'Freight glossary',
    metaDescription: "A consular invoice is an invoice certified by the importing country's consulate. Learn when it is required, how it works and what it costs in delays.",
    summary: "A consular invoice is a commercial invoice that has been certified or legalised by the consulate of the importing country in the exporter's country.",
    sections: [
      { id: 'definition', title: "What is a Consular Invoice?", paragraphs: ["A consular invoice is a special invoice, or a standard invoice stamped by the consulate, that some importing countries require for customs clearance. The consulate checks and certifies the shipment details. Fewer countries require it today, but it still appears in some trade lanes and letters of credit."] },
      { id: 'how-it-works', title: "How a Consular Invoice works", bullets: [
        "Who is responsible: the exporter prepares the invoice and submits it; the consulate certifies it and charges a fee.",
        "When it applies: before shipment, since the certified document must travel with the cargo or be sent to the importer.",
        "Documents or data required: commercial invoice, packing list, certificate of origin and sometimes company registration papers.",
        "Delays, costs or risks: consulate processing time, fees and rejection if details do not match other documents.",
      ] },
      { id: 'why-it-matters', title: "Why a Consular Invoice matters", paragraphs: ["Without the required certification, the importer may not clear the goods and may face fines. Exporters should confirm early whether the destination requires it."] },
      { id: 'example', title: "Consular Invoice example", paragraphs: ["An exporter ships machinery to a country that requires consular legalisation. The exporter submits the invoice to the consulate, receives the stamped copy and includes it with the document set sent to the importer."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Check destination-country rules before booking.",
        "The exporter applies; the consulate certifies.",
        "Appears with the commercial invoice and customs documents.",
        "Common mistake: leaving legalisation to the last minute and missing the vessel cut off.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Consular Invoice?", answer: "leaving legalisation to the last minute and missing the vessel cut off." },
    ],
  },
  'container': {
    eyebrow: 'Freight glossary',
    metaDescription: "A shipping container is a standard steel box for moving cargo by sea, rail and road. Learn the main sizes and types and how containers are used.",
    summary: "A shipping container is a standardised, reusable steel box used to carry cargo by ship, truck and train.",
    sections: [
      { id: 'definition', title: "What is a Container?", paragraphs: ["A container is a sealed, stackable unit built to ISO standards so it can move between ships, trains and trucks without unpacking the goods. The most common sizes are 20 ft and 40 ft, and the 40 ft high cube is a taller version. Special types include reefers (refrigerated), open tops, flat racks and tank containers."] },
      { id: 'how-it-works', title: "How a Container works", bullets: [
        "Who is responsible: the carrier owns or leases most containers; the shipper packs and seals the cargo for FCL loads.",
        "When it applies: from empty pickup, through loading, transport and discharge, to empty return.",
        "Documents or data required: booking, container number, seal number, verified gross mass (VGM) and bill of lading.",
        "Delays, costs or risks: detention and demurrage if the container is kept too long, overweight loads and damage claims.",
      ] },
      { id: 'why-it-matters', title: "Why a Container matters", paragraphs: ["Containerisation made global trade cheaper and faster. Choosing the right type and size, and returning containers on time, controls cost and risk."] },
      { id: 'example', title: "Container example", paragraphs: ["An exporter loads a 40 ft container with 20 tonnes of ceramics in Dammam, seals it, declares the VGM and delivers it to the port before the cargo cut-off."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Standard sizes are 20 ft and 40 ft, plus 40 ft high cube.",
        "The shipper is responsible for correct loading and weight declaration.",
        "The container number appears on the bill of lading.",
        "Common mistake: exceeding the container's maximum payload.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Container?", answer: "exceeding the container's maximum payload." },
    ],
  },
  'container-freight-station-cfs': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Container Freight Station (CFS) is a warehouse where LCL cargo is packed into or unpacked from containers. Learn how it works and what it costs.",
    summary: "A Container Freight Station (CFS) is a warehouse near a port where less-than container-load cargo is consolidated into, or unloaded from, containers.",
    sections: [
      { id: 'definition', title: "What is a Container Freight Station (CFS)?", paragraphs: ["A CFS handles LCL cargo. At origin, goods from several shippers are received, checked and loaded into one container. At destination, the container is opened, cargo is separated and made ready for customs and collection by each consignee."] },
      { id: 'how-it-works', title: "How a Container Freight Station (CFS) works", bullets: [
        "Who is responsible: the CFS operator handles the cargo; the forwarder or carrier arranges the booking and charges.",
        "When it applies: before loading at origin (stuffing) and after discharge at destination (destuffing).",
        "Documents or data required: house bill of lading, delivery order, packing list, customs release and CFS receipt.",
        "Delays, costs or risks: handling and storage fees, waiting for customs inspection and delays if one shipper in the container has documents on hold.",
      ] },
      { id: 'why-it-matters', title: "Why a Container Freight Station (CFS) matters", paragraphs: ["CFS charges are a common part of LCL costs and a source of surprise invoices. Collecting cargo promptly avoids storage fees."] },
      { id: 'example', title: "Container Freight Station (CFS) example", paragraphs: ["An importer has 4 CBM of goods in a shared container arriving at Jeddah. The container is destuffed at the CFS, the importer clears customs and collects the cargo within the free days."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "CFS is used for LCL cargo, not full container loads.",
        "The CFS operator handles goods; forwarders arrange the service.",
        "Charges appear on the freight and local charges invoice.",
        "Common mistake: ignoring CFS storage deadlines.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Container Freight Station (CFS)?", answer: "ignoring CFS storage deadlines." },
    ],
  },
  'container-seal': {
    eyebrow: 'Freight glossary',
    metaDescription: "A container seal is a tamper-evident lock applied to a container door. Learn how seals work, why seal numbers matter and what to do if one is broken.",
    summary: "A container seal is a numbered, tamper-evident device fixed to a container door to show whether it has been opened.",
    sections: [
      { id: 'definition', title: "What is a Container Seal?", paragraphs: ["A container seal, usually a bolt seal, is attached after loading. Each seal has a unique number recorded on shipping documents. High-security bolt seals follow ISO 17712 and customs may add their own seals. If a seal is broken or its number differs, the container may have been tampered with."] },
      { id: 'how-it-works', title: "How a Container Seal works", bullets: [
        "Who is responsible: the shipper or packer applies it for FCL cargo; customs or the carrier may add seals.",
        "When it applies: after the container is loaded and closed, before it leaves the shipper's premises.",
        "Documents or data required: seal number on the bill of lading, packing list and export documents.",
        "Delays, costs or risks: mismatched seal numbers, broken seals and customs inspections that require re-sealing with a record.",
      ] },
      { id: 'why-it-matters', title: "Why a Container Seal matters", paragraphs: ["A seal protects cargo integrity and supports security programmes and insurance claims. A mismatched seal number can cause holds, inspections and disputes about missing goods."] },
      { id: 'example', title: "Container Seal example", paragraphs: ["An exporter seals a container with bolt seal number 4821937 and records it on the bill of lading. At destination, the consignee checks that the number matches before the container is opened."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Record the seal number correctly on every document.",
        "Never remove a seal except in front of an authorised party.",
        "If a seal is broken, photograph it and report it immediately.",
        "Common mistake: typing the wrong seal number on the bill of lading.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Container Seal?", answer: "typing the wrong seal number on the bill of lading." },
    ],
  },
  'container-yard-cy': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Container Yard (CY) is the terminal area where containers are stored before loading or after discharge. Learn how CY handling and charges work.",
    summary: "A Container Yard (CY) is the area of a port or inland terminal where full and empty containers are stored, received and released.",
    sections: [
      { id: 'definition', title: "What is a Container Yard (CY)?", paragraphs: ["The CY is where containers wait to be loaded onto a vessel or collected after discharge. At origin, full export containers are delivered to the CY before the cut-off. At destination, import containers are stored there until released to the consignee or trucker. The term also appears in booking terms such as CY/CY, which means full container pickup and delivery by the shipper and consignee."] },
      { id: 'how-it-works', title: "How a Container Yard (CY) works", bullets: [
        "Who is responsible: the terminal operator manages the yard; the shipper or consignee delivers or collects containers.",
        "When it applies: between gate-in and loading at origin, and between discharge and gate-out at destination.",
        "Documents or data required: booking, container and seal numbers, customs release, delivery order and gate documents.",
        "Delays, costs or risks: storage after free time, demurrage and gate-in cut-offs.",
      ] },
      { id: 'why-it-matters', title: "Why a Container Yard (CY) matters", paragraphs: ["Free time in the yard is limited, and charges grow quickly when containers are not collected. Planning pickup after customs clearance keeps costs down."] },
      { id: 'example', title: "Container Yard (CY) example", paragraphs: ["An importer's container is discharged at Dammam and held in the CY. Once customs clearance and the delivery order are ready, a trucker collects it before free time ends."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "CY/CY means the shipper packs and the consignee unpacks.",
        "The terminal manages the yard; the shipper or consignee must act within free time.",
        "Time limits are shown in the carrier's free-time terms.",
        "Common mistake: letting containers sit in the CY past free days.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Container Yard (CY)?", answer: "letting containers sit in the CY past free days." },
    ],
  },
  'cost-and-freight-cfr': {
    eyebrow: 'Freight glossary',
    metaDescription: "CFR is an Incoterm where the seller pays sea freight to the destination port, but risk passes at loading. Learn the rules, duties and an example.",
    summary: "Cost and Freight (CFR) is an Incoterms rule for sea and inland waterway shipments where the seller pays freight to the destination port, while risk transfers to the buyer once goods are on board.",
    sections: [
      { id: 'definition', title: "What is Cost and Freight (CFR)?", paragraphs: ["Under CFR the seller clears the goods for export, delivers them on board the vessel at the port of shipment, and pays the freight to the named port of destination. The seller has no duty to arrange insurance. The buyer carries the risk from the moment the goods are on board and handles import clearance."] },
      { id: 'how-it-works', title: "How Cost and Freight (CFR) works", bullets: [
        "Who is responsible: the seller pays freight and export clearance; the buyer pays import duties and takes transit risk.",
        "When it applies: freight to destination port is the seller's; risk passes at on board loading.",
        "Documents or data required: commercial invoice, bill of lading, export clearance and packing list.",
        "Delays, costs or risks: buyer exposure during the voyage and destination terminal charges that may be for the buyer's account.",
      ] },
      { id: 'why-it-matters', title: "Why Cost and Freight (CFR) matters", paragraphs: ["CFR is popular in bulk and commodity trade. Buyers should insure the cargo themselves because the seller does not have to."] },
      { id: 'example', title: "Cost and Freight (CFR) example", paragraphs: ["A seller in Mumbai sells rice \"CFR Jeddah.\" The seller books the vessel and pays ocean freight, and the buyer insures the cargo and clears it on arrival."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Use CFR for sea and inland waterway transport only.",
        "Seller pays freight; buyer bears risk from on board.",
        "Terms appear in the sales contract and invoice.",
        "Common mistake: using CFR for containers handed to a terminal, where CPT is usually more suitable.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cost and Freight (CFR)?", answer: "using CFR for containers handed to a terminal, where CPT is usually more suitable." },
    ],
  },
  'cost-insurance-and-freight-cif': {
    eyebrow: 'Freight glossary',
    metaDescription: "CIF is an Incoterm where the seller pays freight and insurance to the destination port. Learn who bears risk, minimum insurance and an example.",
    summary: "Cost, Insurance and Freight (CIF) is an Incoterms rule for sea shipments where the seller pays freight and minimum insurance to the destination port, while risk passes to the buyer once goods are on board.",
    sections: [
      { id: 'definition', title: "What is Cost, Insurance and Freight (CIF)?", paragraphs: ["CIF works like CFR with one addition: the seller must buy cargo insurance for the buyer's benefit. Under Incoterms 2020 the minimum cover is the Institute Cargo Clauses (C), at 110% of the contract value. The buyer takes the risk from loading and handles import clearance."] },
      { id: 'how-it-works', title: "How Cost, Insurance and Freight (CIF) works", bullets: [
        "Who is responsible: the seller pays freight, insurance and export clearance; the buyer pays import duties and takes the risk.",
        "When it applies: seller costs run to the named destination port; risk passes at on board loading.",
        "Documents or data required: commercial invoice, bill of lading, insurance certificate, export documents and packing list.",
        "Delays, costs or risks: minimum insurance is limited, so buyers may want wider cover, and customs value often includes freight and insurance.",
      ] },
      { id: 'why-it-matters', title: "Why Cost, Insurance and Freight (CIF) matters", paragraphs: ["CIF is widely used in commodity and letter of credit trade. Customs in many countries assess duty on the CIF value, so the invoice must show these elements clearly."] },
      { id: 'example', title: "Cost, Insurance and Freight (CIF) example", paragraphs: ["A Brazilian exporter sells sugar \"CIF Jeddah.\" The seller books the ship, buys the insurance and sends the buyer the bill of lading and insurance certificate. The buyer's broker declares the CIF value to customs."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Minimum cover under CIF is Clause (C) at 110% of value.",
        "Seller pays freight and insurance; buyer carries risk from on board.",
        "The term appears on the invoice, bill of lading and letter of credit.",
        "Common mistake: assuming CIF protects the cargo fully against all risks.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cost, Insurance and Freight (CIF)?", answer: "assuming CIF protects the cargo fully against all risks." },
    ],
  },
  'courier-shipping': {
    eyebrow: 'Freight glossary',
    metaDescription: "Courier shipping is fast door-to door delivery for small parcels and documents. Learn how it works, costs and customs rules, with an example.",
    summary: "Courier shipping is a fast, door-to-door service for documents and small parcels, with tracking and customs handling included.",
    sections: [
      { id: 'definition', title: "What is Courier Shipping?", paragraphs: ["Courier companies such as DHL, FedEx and UPS collect, transport and deliver small shipments by air and road under their own network. They usually quote by chargeable weight and handle customs clearance for the shipment. It is ideal for samples, e commerce parcels and urgent documents."] },
      { id: 'how-it-works', title: "How Courier Shipping works", bullets: [
        "Who is responsible: the courier moves and clears the parcel; the sender provides accurate documents; the receiver may pay duties and taxes.",
        "When it applies: for small, urgent or high-value shipments that need tracking.",
        "Documents or data required: courier waybill, commercial or proforma invoice, HS code and product description.",
        "Delays, costs or risks: high rates for heavier cargo, customs holds on unclear descriptions and duties payable by the receiver.",
      ] },
      { id: 'why-it-matters', title: "Why Courier Shipping matters", paragraphs: ["Speed and tracking make courier ideal for small shipments. For larger volumes, air or sea freight is usually cheaper."] },
      { id: 'example', title: "Courier Shipping example", paragraphs: ["A company sends 8 kg of product samples from Riyadh to Frankfurt by express courier. The sender prints the waybill and invoice, and the parcel is delivered in two to three working days."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Best for small and urgent shipments.",
        "The sender must give accurate customs information.",
        "The courier waybill and invoice are the key documents.",
        "Common mistake: describing contents as \"gift\" or \"samples\" without a valid value, causing customs delays.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Courier Shipping?", answer: "describing contents as \"gift\" or \"samples\" without a valid value, causing customs delays." },
    ],
  },
  'cross-border-trade': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cross-border trade is buying and selling goods or services across national borders. Learn the steps, documents and risks involved, with an example.",
    summary: "Cross-border trade is the exchange of goods or services between buyers and sellers in different countries.",
    sections: [
      { id: 'definition', title: "What is Cross-Border Trade?", paragraphs: ["Cross-border trade covers exports, imports and e-commerce shipments that pass through customs. It involves contracts, transport, customs clearance, payment and compliance with each country's rules. It also includes regional trade within customs unions and free trade areas."] },
      { id: 'how-it-works', title: "How Cross-Border Trade works", bullets: [
        "Who is responsible: the exporter handles export compliance, the importer handles import compliance, and carriers and forwarders move the goods.",
        "When it applies: from the sales contract through shipment, clearance, delivery and payment.",
        "Documents or data required: commercial invoice, packing list, bill of lading or air waybill, certificate of origin and import and export declarations.",
        "Delays, costs or risks: duties and taxes, licences and restrictions, currency risk and customs holds.",
      ] },
      { id: 'why-it-matters', title: "Why Cross-Border Trade matters", paragraphs: ["It opens new markets but adds regulatory, transport and payment complexity. Using the correct Incoterms and complete documents reduces delays and disputes."] },
      { id: 'example', title: "Cross-Border Trade example", paragraphs: ["A Saudi company sells packaged food to a retailer in Bahrain. It issues the invoice, completes export formalities and ships by truck across the border, where the importer clears the goods."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Each country sets its own import and export rules.",
        "Exporter and importer each have compliance responsibilities.",
        "Appears across invoices, transport documents and customs declarations.",
        "Common mistake: ignoring destination-country import rules until the goods have shipped.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cross-Border Trade?", answer: "ignoring destination-country import rules until the goods have shipped." },
    ],
  },
  'cross-docking': {
    eyebrow: 'Freight glossary',
    metaDescription: "Cross-docking moves goods from inbound to outbound transport with little or no storage. Learn how it works, benefits and risks with an example.",
    summary: "Cross-docking is a logistics method where goods are unloaded from inbound vehicles and loaded directly onto outbound vehicles with minimal storage.",
    sections: [
      { id: 'definition', title: "What is Cross-Docking?", paragraphs: ["In cross-docking, a warehouse or terminal acts as a transfer point rather than a storage site. Goods arrive, are sorted by destination and leave within hours or a day or two. It reduces handling, storage cost and transit time, especially for fast-moving or perishable products."] },
      { id: 'how-it-works', title: "How Cross-Docking works", bullets: [
        "Who is responsible: the logistics provider or warehouse operator sorts and transfers the goods; shippers provide clear labels and data.",
        "When it applies: between inbound arrival and outbound dispatch.",
        "Documents or data required: advance shipping notices, labels, delivery orders and outbound routing instructions.",
        "Delays, costs or risks: timing mismatches between inbound and outbound trucks, labelling errors and no buffer if shipments are late.",
      ] },
      { id: 'why-it-matters', title: "Why Cross-Docking matters", paragraphs: ["It lowers inventory costs and speeds up delivery. It needs accurate data and tight scheduling, so poor planning can cause missed connections."] },
      { id: 'example', title: "Cross-Docking example", paragraphs: ["A distributor in Riyadh receives pallets from three suppliers in the morning. The warehouse sorts them by store and loads outbound trucks the same afternoon, with no long-term storage."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Goods are transferred, not stored.",
        "Accurate labels and advance data are essential.",
        "Often used for retail and perishable cargo.",
        "Common mistake: poor scheduling that leaves goods waiting at the dock.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cross-Docking?", answer: "poor scheduling that leaves goods waiting at the dock." },
    ],
  },
  'cubic-meter-cbm': {
    eyebrow: 'Freight glossary',
    metaDescription: "CBM (cubic meter) measures cargo volume for freight pricing. Learn the formula, how LCL freight uses CBM and see a worked example.",
    summary: "A cubic meter (CBM) is the standard unit of volume used to measure cargo and price LCL sea freight.",
    sections: [
      { id: 'definition', title: "What is a Cubic Meter (CBM)?", paragraphs: ["One CBM is the space of a box measuring 1 metre by 1 metre by 1 metre. Forwarders use CBM to measure and price cargo, especially in less-than-container-load shipments. To calculate it, multiply length, width and height in metres, then multiply by the number of packages."] },
      { id: 'how-it-works', title: "How a Cubic Meter (CBM) works", bullets: [
        "Who is responsible: the shipper provides package dimensions; the forwarder or carrier confirms them at the warehouse.",
        "When it applies: at quotation, booking and when cargo is received at the CFS.",
        "Documents or data required: packing list with dimensions, quantity and weight.",
        "Delays, costs or risks: wrong measurements change the price. LCL often uses the greater of CBM or weight, commonly 1 CBM per 1,000 kg.",
      ] },
      { id: 'why-it-matters', title: "Why a Cubic Meter (CBM) matters", paragraphs: ["CBM decides LCL freight cost and container space planning. Compact, efficient packing reduces the CBM and the bill."] },
      { id: 'example', title: "Cubic Meter (CBM) example", paragraphs: ["A shipment has 20 cartons, each 0.6 m x 0.5 m x 0.4 m. Each carton is 0.12 CBM, so the total is 20 x 0.12 = 2.4 CBM."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "CBM = length x width x height in metres, times package count.",
        "The shipper supplies dimensions; the CFS verifies them.",
        "Appears on the packing list, booking and freight invoice.",
        "Common mistake: measuring in centimetres and forgetting to convert to metres.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Cubic Meter (CBM)?", answer: "measuring in centimetres and forgetting to convert to metres." },
    ],
  },
  'currency-adjustment-factor-caf': {
    eyebrow: 'Freight glossary',
    metaDescription: "CAF is a shipping surcharge that offsets exchange-rate changes. Learn how it is calculated, who pays it and how it appears on freight invoices.",
    summary: "The Currency Adjustment Factor (CAF) is a surcharge carriers apply to freight rates to cover currency exchange rate fluctuations.",
    sections: [
      { id: 'definition', title: "What is a Currency Adjustment Factor (CAF)?", paragraphs: ["Carriers often price freight in one currency but pay costs in another. A CAF is a percentage added to the base freight to protect them from exchange-rate movements. It is more common on certain trade lanes and is reviewed periodically, such as monthly or quarterly."] },
      { id: 'how-it-works', title: "How a Currency Adjustment Factor (CAF) works", bullets: [
        "Who is responsible: the carrier sets and publishes it; the shipper or consignee pays it as part of the freight charges.",
        "When it applies: on bookings for affected trade lanes during the published period.",
        "Documents or data required: carrier tariff or surcharge notice, quotation and freight invoice.",
        "Delays, costs or risks: the percentage can change between quote and shipment, so check the validity of the quotation.",
      ] },
      { id: 'why-it-matters', title: "Why a Currency Adjustment Factor (CAF) matters", paragraphs: ["It increases total freight cost and may not be included in a headline rate. Comparing all-in quotes avoids surprises."] },
      { id: 'example', title: "Currency Adjustment Factor (CAF) example", paragraphs: ["A carrier quotes USD 1,000 base ocean freight plus a 5% CAF. The CAF adds USD 50, so the freight charge is USD 1,050 before other surcharges."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "CAF is usually a percentage of base freight.",
        "The carrier sets it; the paying party bears it.",
        "It appears as a separate line on the quotation and invoice.",
        "Common mistake: comparing quotes that include CAF with quotes that exclude it.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Currency Adjustment Factor (CAF)?", answer: "comparing quotes that include CAF with quotes that exclude it." },
    ],
  },
  'customs': {
    eyebrow: 'Freight glossary',
    metaDescription: "Customs is the government authority that controls imports and exports and collects duties. Learn what customs does, key documents and common risks.",
    summary: "Customs is the government authority that controls the flow of goods across borders, collects duties and taxes, and enforces trade laws.",
    sections: [
      { id: 'definition', title: "What is Customs?", paragraphs: ["Customs authorities check that imported and exported goods comply with national rules. They assess duties and taxes, enforce prohibitions and restrictions, collect trade data and protect against smuggling. In Saudi Arabia, this role is handled by the Zakat, Tax and Customs Authority (ZATCA)."] },
      { id: 'how-it-works', title: "How Customs works", bullets: [
        "Who is responsible: the customs authority regulates; importers and exporters, usually through customs brokers, file declarations and pay duties.",
        "When it applies: at export, import, transit and when goods enter or leave bonded areas.",
        "Documents or data required: customs declaration, commercial invoice, packing list, bill of lading or air waybill, certificate of origin and any permits.",
        "Delays, costs or risks: inspections, incorrect HS codes, undervaluation penalties and missing licences.",
      ] },
      { id: 'why-it-matters', title: "Why Customs matters", paragraphs: ["Every cross-border shipment must clear customs. Errors can lead to fines, storage charges and delayed delivery for importers, exporters and forwarders alike."] },
      { id: 'example', title: "Customs example", paragraphs: ["An importer brings electronics into Dammam. The broker files the declaration with the invoice and bill of lading, customs assesses duty and VAT, and the goods are released after payment and any required inspection."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Customs rules and rates differ by country and product.",
        "The importer or exporter is legally responsible for declarations, even when a broker files them.",
        "Key documents are the declaration, invoice and transport document.",
        "Common mistake: giving incorrect HS codes or values.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs?", answer: "giving incorrect HS codes or values." },
    ],
  },
  'customs-account': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs account lets importers and exporters file declarations and pay duties with customs. Learn how it works, who needs one and common risks.",
    summary: "A customs account is a registered account with a customs authority that lets a trader file declarations, pay duties and taxes, and track clearance records.",
    sections: [
      { id: 'definition', title: "What is a Customs Account?", paragraphs: ["A customs account links a company's tax or trade registration to the customs system. Through it the company, or its broker, submits declarations, pays duties and VAT, and in some countries uses deferred payment or a guarantee. The setup differs by country, so check the local authority's rules."] },
      { id: 'how-it-works', title: "How a Customs Account works", bullets: [
        "Who is responsible: the importer or exporter registers and maintains the account; brokers may act on its behalf with authorisation.",
        "When it applies: before the first declaration and each time duties are paid or records are reviewed.",
        "Documents or data required: company registration, tax ID, authorised signatory details, bank or guarantee information and broker authorisation.",
        "Delays, costs or risks: inactive or incorrect registration blocks clearance, and unpaid balances can suspend the account.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Account matters", paragraphs: ["Without a valid account, shipments cannot be declared or released. A well-managed account speeds clearance and keeps a clear record for audits."] },
      { id: 'example', title: "Customs Account example", paragraphs: ["A new importer in Saudi Arabia registers with customs and links its tax details. Its broker then files declarations under that account, and duties are paid from it."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Registration must be completed before the first shipment arrives.",
        "The importer or exporter owns the account; brokers need authority.",
        "Account details appear on every customs declaration.",
        "Common mistake: letting registration details expire or mismatch the invoice.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Account?", answer: "letting registration details expire or mismatch the invoice." },
    ],
  },
  'customs-agent-malaysia': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Customs Agent in Malaysia is a licensed professional who files customs declarations for importers and exporters. Learn the role and duties.",
    summary: "A Customs Agent in Malaysia is a licensed company or person authorised by the Royal Malaysian Customs Department to submit customs declarations and clear goods on behalf of traders.",
    sections: [
      { id: 'definition', title: "What is a Customs Agent (Malaysia)?", paragraphs: ["In Malaysia, customs clearance is handled by licensed Customs Agents under the Customs Act 1967 and its regulations. The agent prepares and submits import and export declarations electronically, calculates duties and taxes, and deals with the Royal Malaysian Customs Department on the trader's behalf."] },
      { id: 'how-it-works', title: "How a Customs Agent (Malaysia) works", bullets: [
        "Who is responsible: the agent files the declaration; the importer or exporter remains responsible for the accuracy of the information supplied.",
        "When it applies: before or on arrival of goods for import, and before departure for export.",
        "Documents or data required: commercial invoice, packing list, bill of lading or air waybill, permits, certificate of origin and HS classification details.",
        "Delays, costs or risks: wrong classification or valuation, missing permits and unlicensed agents, which can lead to penalties and delays.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Agent (Malaysia) matters", paragraphs: ["A competent agent keeps goods moving and reduces compliance risk. Traders should confirm that the agent is licensed and understands their product's permit requirements."] },
      { id: 'example', title: "Customs Agent (Malaysia) example", paragraphs: ["An importer brings machinery into Port Klang. The licensed customs agent files the import declaration, pays duties and taxes and arranges release of the container."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Only licensed agents may file declarations for others in Malaysia.",
        "The trader still owns responsibility for accurate data.",
        "The agent submits the customs declaration and supports permits.",
        "Common mistake: hiring an agent without checking the licence or permit experience.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Agent (Malaysia)?", answer: "hiring an agent without checking the licence or permit experience." },
    ],
  },
  'customs-bond': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs bond is a financial guarantee that an importer will pay duties and follow customs rules. Learn the types, amounts and who needs one.",
    summary: "A customs bond is a guarantee, usually from a surety company, that an importer will pay duties and taxes and comply with customs laws.",
    sections: [
      { id: 'definition', title: "What is a Customs Bond?", paragraphs: ["A customs bond protects the customs authority if an importer fails to pay or comply. It is common in the United States, where importers need a bond for most commercial shipments. A single-entry bond covers one shipment, while a continuous bond covers many shipments over a year."] },
      { id: 'how-it-works', title: "How a Customs Bond works", bullets: [
        "Who is responsible: the importer buys the bond from a surety; the surety guarantees payment to customs.",
        "When it applies: before or at the time of entry, and for the bond's term.",
        "Documents or data required: importer details, tax ID, surety agreement and, for brokers, power of attorney.",
        "Delays, costs or risks: premiums, insufficient bond amounts and claims if duties or penalties are unpaid. In the US, the continuous bond minimum is generally USD 50,000.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Bond matters", paragraphs: ["Without a valid bond, goods may be held and cannot be released. Importers with frequent shipments usually save money with a continuous bond."] },
      { id: 'example', title: "Customs Bond example", paragraphs: ["A US importer brings in goods regularly from Asia. It buys a continuous bond, and the broker references it on each entry so shipments release without a new bond each time."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Bond rules differ by country, so check the local authority.",
        "The importer pays the premium; the surety stands behind the importer.",
        "The bond is referenced on the customs entry.",
        "Common mistake: letting the bond lapse or leaving it too small for annual duties.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Bond?", answer: "letting the bond lapse or leaving it too small for annual duties." },
    ],
  },
  'customs-broker': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs broker is a licensed professional who clears goods through customs for importers and exporters. Learn their duties, fees and how to choose one.",
    summary: "A customs broker is a licensed professional or company that prepares and files customs paperwork and handles clearance on behalf of importers and exporters.",
    sections: [
      { id: 'definition', title: "What is a Customs Broker?", paragraphs: ["Customs brokers know tariff codes, valuation rules, permits and local procedures. They classify goods, calculate duties, submit declarations and communicate with customs. Many freight forwarders offer brokerage as part of their service."] },
      { id: 'how-it-works', title: "How a Customs Broker works", bullets: [
        "Who is responsible: the broker files accurately based on the documents received; the importer or exporter is responsible for the truth of the information.",
        "When it applies: before arrival, on arrival and until release of the goods.",
        "Documents or data required: invoice, packing list, bill of lading or air waybill, permits, certificates and a power of attorney.",
        "Delays, costs or risks: missing documents, wrong HS codes, unpaid duties and broker fees.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Broker matters", paragraphs: ["A good broker avoids delays and penalties. Poor or incomplete instructions can still leave the importer legally liable for errors."] },
      { id: 'example', title: "Customs Broker example", paragraphs: ["An importer sends the invoice and bill of lading for a shipment of auto parts. The broker classifies the goods, files the declaration, pays duties and arranges release."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Check licensing and experience with your product.",
        "The broker files; the importer remains legally responsible.",
        "A power of attorney is usually required.",
        "Common mistake: giving the broker incomplete or inconsistent documents.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Broker?", answer: "giving the broker incomplete or inconsistent documents." },
    ],
  },
  'customs-clearance': {
    eyebrow: 'Freight glossary',
    metaDescription: "Customs clearance is the process of getting goods approved to enter or leave a country. Learn the steps, documents, costs and common delays.",
    summary: "Customs clearance is the process of declaring goods to customs, paying duties and taxes, and obtaining approval to import or export them.",
    sections: [
      { id: 'definition', title: "What is Customs Clearance?", paragraphs: ["Clearance confirms that the goods meet legal requirements and that all duties, taxes and fees have been paid. It happens at both export and import. The result is a release, which allows the goods to leave the port or border for delivery."] },
      { id: 'how-it-works', title: "How Customs Clearance works", bullets: [
        "Who is responsible: the importer or exporter, normally through a customs broker.",
        "When it applies: after goods arrive at the border or port, and before export departure.",
        "Documents or data required: customs declaration, commercial invoice, packing list, bill of lading or air waybill, certificate of origin and permits.",
        "Delays, costs or risks: document errors, inspections, unpaid duties, restricted goods and storage charges while waiting.",
      ] },
      { id: 'why-it-matters', title: "Why Customs Clearance matters", paragraphs: ["Goods cannot be delivered until they clear. Delays add storage, demurrage and missed deadlines, so documents should be ready before arrival."] },
      { id: 'example', title: "Customs Clearance example", paragraphs: ["An importer's container arrives at Jeddah. The broker submits the declaration, customs assesses duty and VAT, the importer pays, and the container is released for trucking."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Prepare documents before the vessel arrives.",
        "The importer or exporter is accountable, even when a broker handles filing.",
        "The release is recorded against the customs declaration.",
        "Common mistake: waiting for arrival before preparing permits.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Clearance?", answer: "waiting for arrival before preparing permits." },
    ],
  },
  'customs-declaration': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs declaration is the official statement of goods being imported or exported. Learn what it includes, who files it and common errors.",
    summary: "A customs declaration is the formal statement submitted to customs that describes goods, their value and their classification for import, export or transit.",
    sections: [
      { id: 'definition', title: "What is a Customs Declaration?", paragraphs: ["The declaration lists the parties, goods description, HS code, quantity, weight, value, origin and Incoterm. Customs uses it to assess duties and taxes, check restrictions and record trade data. It is usually filed electronically by the trader or a customs broker."] },
      { id: 'how-it-works', title: "How a Customs Declaration works", bullets: [
        "Who is responsible: the importer or exporter, usually through a broker; the declarant is legally responsible for its accuracy.",
        "When it applies: before or on arrival for imports, and before departure for exports.",
        "Documents or data required: commercial invoice, packing list, transport document, certificate of origin and permits.",
        "Delays, costs or risks: incorrect HS codes or values, which can lead to penalties, re assessment and delays.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Declaration matters", paragraphs: ["It is the legal basis for duties and clearance. Mistakes can result in fines or inspections for the trader and a delayed shipment for the forwarder."] },
      { id: 'example', title: "Customs Declaration example", paragraphs: ["An importer of garments uses a broker to file a declaration showing HS code, invoice value, origin and Incoterm. Customs calculates the duty from these details."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Data must match the invoice and transport documents.",
        "The declarant is responsible for accuracy.",
        "It is the core document in customs clearance.",
        "Common mistake: using the wrong HS code or undervaluing goods.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Declaration?", answer: "using the wrong HS code or undervaluing goods." },
    ],
  },
  'customs-examination': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs examination is an inspection of goods or documents by customs. Learn the types, who pays, how long it takes and how to prepare.",
    summary: "A customs examination is an inspection by customs of documents, scans or the physical goods to verify what has been declared.",
    sections: [
      { id: 'definition', title: "What is a Customs Examination?", paragraphs: ["Customs may check paperwork, scan containers with X-ray equipment or open and inspect the cargo. Exams can be random or triggered by risk, unusual declarations or intelligence. They are used to confirm the goods, value, origin and compliance with regulations."] },
      { id: 'how-it-works', title: "How a Customs Examination works", bullets: [
        "Who is responsible: customs decides and carries out the exam; the importer or broker supplies access, documents and any labour.",
        "When it applies: after the declaration is filed and before release.",
        "Documents or data required: declaration, invoice, packing list, permits and certificates, and any extra information customs requests.",
        "Delays, costs or risks: handling, devanning and storage charges, which are usually for the importer, plus possible penalties if the goods do not match the declaration.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Examination matters", paragraphs: ["An exam can delay delivery by days and create extra costs. Accurate, consistent documents reduce the chance of problems."] },
      { id: 'example', title: "Customs Examination example", paragraphs: ["A container of electronics is selected for physical inspection. The broker arranges unloading at the exam area, customs verifies quantities and models, and the container is released afterwards."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Exams can be document checks, scans or physical inspections.",
        "Customs decides; the importer usually bears related costs.",
        "Keep documents consistent and complete.",
        "Common mistake: not budgeting time and cost for a possible exam.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Examination?", answer: "not budgeting time and cost for a possible exam." },
    ],
  },
  'customs-permit': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs permit is an approval from customs or a regulator to import, export or move controlled goods. Learn when it is needed and how to apply.",
    summary: "A customs permit is an official authorisation required to import, export or transit certain goods or to complete a customs declaration.",
    sections: [
      { id: 'definition', title: "What is a Customs Permit?", paragraphs: ["A customs permit confirms that a shipment is approved by customs or another regulator. Some countries issue a permit for each declaration. Others require permits for controlled goods such as food, chemicals, medicines, electronics or strategic items, issued by the relevant agency."] },
      { id: 'how-it-works', title: "How a Customs Permit works", bullets: [
        "Who is responsible: the importer or exporter applies, often through a broker; the authority approves or rejects.",
        "When it applies: before goods are shipped or cleared, depending on the rule.",
        "Documents or data required: invoice, packing list, product details, HS code, licences and supporting certificates.",
        "Delays, costs or risks: approval time, fees, expiry dates and shipments held without a valid permit.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Permit matters", paragraphs: ["Shipping controlled goods without a permit can cause seizure or fines. Applying early avoids delays at the port."] },
      { id: 'example', title: "Customs Permit example", paragraphs: ["An importer of agricultural chemicals applies for the required import permit before booking. The permit number is added to the declaration and the cargo is cleared."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Requirements depend on the product, origin and destination.",
        "The importer or exporter must hold or obtain the permit.",
        "The permit number is quoted on the declaration.",
        "Common mistake: shipping first and applying for the permit later.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Permit?", answer: "shipping first and applying for the permit later." },
    ],
  },
  'customs-permit-singapore': {
    eyebrow: 'Freight glossary',
    metaDescription: "A Singapore customs permit is a TradeNet declaration approved by Singapore Customs. Learn who files it, when it applies and what documents are needed.",
    summary: "A Singapore customs permit is a trade declaration submitted through TradeNet and approved by Singapore Customs for the import, export or transhipment of goods.",
    sections: [
      { id: 'definition', title: "What is a Customs Permit (Singapore)?", paragraphs: ["In Singapore, most import, export and transhipment shipments need a permit, which is an electronic declaration filed through the TradeNet system. Once approved, it allows the goods to move. Some controlled goods also need separate licences from the relevant agency."] },
      { id: 'how-it-works', title: "How a Customs Permit (Singapore) works", bullets: [
        "Who is responsible: the trader or a declaring agent files the permit; the trader remains responsible for its accuracy.",
        "When it applies: before goods are imported or exported, and for certain transhipments.",
        "Documents or data required: commercial invoice, packing list, transport document, HS codes, values and any agency licences or approvals.",
        "Delays, costs or risks: incorrect data, missing controlled-goods approvals and late filing, which can lead to penalties and delays.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Permit (Singapore) matters", paragraphs: ["Singapore handles very high trade volumes, so accurate permits keep goods moving. Wrong information can lead to fines or holds."] },
      { id: 'example', title: "Customs Permit (Singapore) example", paragraphs: ["A trader imports electronics into Singapore. A declaring agent submits the import permit through TradeNet, adds the HS code and value, and the permit is approved before the goods are delivered."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "The permit is filed through TradeNet.",
        "The trader is responsible, even when an agent files.",
        "Controlled goods may need additional agency licences.",
        "Common mistake: assuming a customs permit replaces agency licences.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Permit (Singapore)?", answer: "assuming a customs permit replaces agency licences." },
    ],
  },
  'customs-power-of-attorney-poa': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs power of attorney (POA) authorises a broker to act for an importer. Learn what it covers, who signs it and the risks of getting it wrong.",
    summary: "A customs power of attorney (POA) is a legal document that authorises a customs broker or agent to file declarations and act with customs on the importer's behalf.",
    sections: [
      { id: 'definition', title: "What is a Customs Power of Attorney (POA)?", paragraphs: ["The POA gives a broker the legal authority to sign documents, submit entries and deal with customs for the importer or exporter. It may be limited to certain tasks or broad. In the United States, brokers use a customs POA form for this purpose, and other countries have their own authorisation formats."] },
      { id: 'how-it-works', title: "How a Customs Power of Attorney (POA) works", bullets: [
        "Who is responsible: the importer or exporter grants it; the broker acts within its limits.",
        "When it applies: before the broker's first filing and for the period stated.",
        "Documents or data required: company details, signatory identity and authority, broker details, scope and validity period.",
        "Delays, costs or risks: unsigned or expired POAs block filings, and broad authority creates risk if the broker acts wrongly.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Power of Attorney (POA) matters", paragraphs: ["It defines who can act for you with customs. A clear, limited POA protects the trader and lets the broker work without delay."] },
      { id: 'example', title: "Customs Power of Attorney (POA) example", paragraphs: ["An importer signs a POA before its first shipment. The broker keeps it on file and uses it to file entries for the importer."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Be careful with scope and expiry.",
        "The importer or exporter signs; the broker uses it.",
        "It is kept on file and linked to declarations.",
        "Common mistake: leaving a broad POA in place after a broker relationship ends.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Power of Attorney (POA)?", answer: "leaving a broad POA in place after a broker relationship ends." },
    ],
  },
  'customs-trade-partnership-against-terrorism-c-tpat': {
    eyebrow: 'Freight glossary',
    metaDescription: "C-TPAT is a US voluntary supply chain security programme run by CBP. Learn who can join, the benefits and what members must do.",
    summary: "The Customs Trade Partnership Against Terrorism (C-TPAT) is a voluntary US Customs and Border Protection programme in which companies agree to secure their supply chains in return for trade benefits.",
    sections: [
      { id: 'definition', title: "What is Customs Trade Partnership Against Terrorism (C-TPAT)?", paragraphs: ["C-TPAT members, such as importers, carriers, brokers and manufacturers, follow security standards covering premises, personnel, cargo and partners. CBP validates their practices. In return, members can see benefits such as fewer inspections and faster border processing, though benefits are not guaranteed."] },
      { id: 'how-it-works', title: "How Customs Trade Partnership Against Terrorism (C-TPAT) works", bullets: [
        "Who is responsible: the member company maintains security measures and the programme; CBP reviews and validates.",
        "When it applies: continuously, across the supply chain from factory to delivery.",
        "Documents or data required: security profile, risk assessment, supplier security records and validation evidence.",
        "Delays, costs or risks: security upgrades, audit effort and loss of benefits if standards slip.",
      ] },
      { id: 'why-it-matters', title: "Why Customs Trade Partnership Against Terrorism (C-TPAT) matters", paragraphs: ["Certified partners may face lower inspection rates, and some customers prefer C-TPAT suppliers. It also encourages stronger controls over theft and tampering."] },
      { id: 'example', title: "Customs Trade Partnership Against Terrorism (C-TPAT) example", paragraphs: ["A US importer joins C-TPAT and asks its overseas suppliers and logistics providers to follow its security requirements, aiming for smoother clearance."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "It is voluntary and run by US CBP.",
        "The member company must maintain and prove its security standards.",
        "Benefits are not guaranteed for every shipment.",
      ] },
    ],
    faqs: [
      { question: "What is a key point about Customs Trade Partnership Against Terrorism (C-TPAT)?", answer: "It is voluntary and run by US CBP." },
    ],
  },
  'customs-union': {
    eyebrow: 'Freight glossary',
    metaDescription: "A customs union is a group of countries with no internal tariffs and a common external tariff. Learn how it works, examples and shipping impact.",
    summary: "A customs union is an agreement among countries to remove duties between themselves and apply a common external tariff to goods from outside the union.",
    sections: [
      { id: 'definition', title: "What is a Customs Union?", paragraphs: ["Members of a customs union trade with each other without customs duties and apply the same tariff to imports from non-members. Well-known examples include the European Union customs union and the Gulf Cooperation Council (GCC) customs union, of which Saudi Arabia is a member."] },
      { id: 'how-it-works', title: "How a Customs Union works", bullets: [
        "Who is responsible: member governments agree the rules; national customs administrations apply them.",
        "When it applies: when goods enter the union from outside, and when they move between member countries.",
        "Documents or data required: customs declaration, proof of origin or free circulation status, invoice and transport documents.",
        "Delays, costs or risks: rules of origin, transit procedures between members and different national procedures despite a common tariff.",
      ] },
      { id: 'why-it-matters', title: "Why a Customs Union matters", paragraphs: ["It simplifies trade within the group and affects where importers choose to enter goods. Understanding which duty applies at the first point of entry is key."] },
      { id: 'example', title: "Customs Union example", paragraphs: ["Goods imported into one GCC country and cleared there may move to another member under the union's rules. Importers still need correct documents and proof that duties were paid."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "A customs union has a common external tariff; a free trade area does not.",
        "Member states apply the rules; traders must keep proof of duty payment.",
        "Evidence of free circulation or origin may be needed.",
        "Common mistake: confusing a customs union with a free trade agreement.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Union?", answer: "confusing a customs union with a free trade agreement." },
    ],
  },
  'customs-valuation': {
    eyebrow: 'Freight glossary',
    metaDescription: "Customs valuation is how customs determines the value of imported goods for duty. Learn the transaction value method, adjustments and common errors.",
    summary: "Customs valuation is the process customs uses to determine the value of imported goods, which is the base for calculating duties and taxes.",
    sections: [
      { id: 'definition', title: "What is Customs Valuation?", paragraphs: ["Most countries follow the WTO Customs Valuation Agreement, which uses the transaction value as the first method: the price actually paid or payable for the goods, plus certain adjustments. If the transaction value cannot be used, customs applies alternative methods in a set order."] },
      { id: 'how-it-works', title: "How Customs Valuation works", bullets: [
        "Who is responsible: the importer declares the value; customs verifies and may adjust it.",
        "When it applies: when the declaration is filed and during later audits.",
        "Documents or data required: commercial invoice, proof of payment, contract, freight and insurance documents, and records of royalties or assists where relevant.",
        "Delays, costs or risks: undervaluation, missing adjustments such as freight and insurance, and related-party pricing that customs challenges.",
      ] },
      { id: 'why-it-matters', title: "Why Customs Valuation matters", paragraphs: ["The declared value directly drives duties and VAT. Incorrect valuation can lead to back payments, penalties and delayed clearance."] },
      { id: 'example', title: "Customs Valuation example", paragraphs: ["An importer buys goods for USD 50,000. The shipment is declared on a CIF basis, so freight and insurance are included in the customs value, and the duty is calculated on that total."] },
      { id: 'key-points', title: 'Key points to remember', bullets: [
        "Transaction value is the first method used.",
        "Some countries add freight and insurance to the value.",
        "The importer is responsible for declaring the right value.",
        "Common mistake: leaving out costs that must be added, such as royalties or assists.",
      ] },
    ],
    faqs: [
      { question: "What common mistake should be avoided with Customs Valuation?", answer: "leaving out costs that must be added, such as royalties or assists." },
    ],
  },
}
