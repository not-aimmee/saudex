import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'advance-cargo-information-aci':
  {
    eyebrow: 'Freight glossary',
    metaDescription:" ACI is Canada's requirement to send electronic cargo and conveyance data to CBSA before goods arrive. Learn who files, deadlines and common errors.",
    summary: "Advance Cargo Information (ACI) is Canada's requirement to send electronic cargo and conveyance data to the Canada Border Services Agency (CBSA) before goods arrive.",
    sections: [
      { id: 'definition', title: 'What is Advance Cargo Information (ACI)?',
        paragraphs: ['ACI is a Canadian customs requirement under which carriers, freight forwarders and others submit cargo and conveyance details electronically before arrival. CBSA uses the data to assess risk before goods are loaded or arrive. It is part of the eManifest program'] },
      { id: 'how-it-works', title: 'How Advance Cargo Information (ACI) works',
        paragraphs: ['The carrier files the cargo and conveyance data, and a registered freight forwarder files house-level data.'],
        bullets: [' Who is responsible: carrier, and freight forwarders for consolidated cargo.',
             'When it applies: before loading or before arrival, depending on mode. Deadlines differ for marine, air, rail and highway.', 
             ' Data required: shipper, consignee, cargo description, weight, quantity, and routing.', 
             'Risks to watch: late or inaccurate filing can cause holds, penalties or "do not load" messages.'] },
      { id: 'why-it-matters', title: 'Why Advance Cargo Information (ACI) matters',
        paragraphs: ['Missing the filing window can delay loading or release in Canada. Exporters and forwarders need accurate cargo descriptions and party details early.'] },
      { id: 'example', title: 'Advance Cargo Information (ACI) Example',
        paragraphs: ["A forwarder consolidates cartons from Singapore to Vancouver. The forwarder submits house-bill data to CBSA before the ocean carrier loads the container. CBSA's response confirms the cargo can load."] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['Filing deadlines depend on transport mode; check current CBSA rules.',' Carriers and forwarders file, not the consignee.', ' Data must match the bill of lading.', 'Vague cargo descriptions are a common cause of rejection.'] },
    ],
    faqs:[{question:'Is ACI the same as the US ISF? ', 
        answer:' No. ACI is for Canada. The US equivalent filings are ISF and ACAS/AMS.'}]
  },
  'air-cargo-advance-screening-acas':
  {
    eyebrow: 'Freight glossary',
    metaDescription:' ACAS requires air cargo data to be sent to US CBP before loading on flights to the United States. Learn who files, the data needed and the risks.',
    summary: 'Air Cargo Advance Screening (ACAS) is a US program requiring advance electronic data on air cargo before it is loaded on a plane bound for the United States.',
    sections: [
      { id: 'definition', title: 'What is Air Cargo Advance Screening (ACAS)?',
        paragraphs: ['ACAS is a security screening program run by US Customs and Border Protection (CBP) with TSA. Airlines and certain filers send a limited set of shipment data before loading so risk can be assessed early.'] },
      { id: 'how-it-works', title: 'How Air Cargo Advance Screening (ACAS) works',
        paragraphs: [''],
        bullets: ['Who is responsible: the airline, and freight forwarders or other eligible parties who file earlier in the chain.',
             'When it applies: before the cargo is loaded on a US-bound aircraft.',
            'Data required: shipper and consignee names and addresses, cargo description, piece count and weight.',
        ' Outcome: CBP may clear the cargo to load, or issue a hold or request for screening.'] },
      { id: 'why-it-matters', title: 'Why Air Cargo Advance Screening (ACAS) matters',
        paragraphs: ['A "do not load" or hold causes missed flights and extra cost. Forwarders need complete party and cargo data at booking.'] },
      { id: 'example', title: 'Air Cargo Advance Screening (ACAS) example',
        paragraphs: ['A forwarder in Singapore books a consolidated air shipment to Los Angeles. It submits ACAS data before departure and receives clearance to load. A vague description such as "consolidated goods" would likely trigger a query.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: [' Applies to air cargo bound for the US.',
            ' Filing happens before loading, not at arrival.', 
            'Accurate descriptions and addresses prevent holds.',
             " Check CBP's current requirements."] },
    ],
    faqs:[{question:'Is ACAS the same as AMS?', 
        answer:' No. ACAS is pre-loading security data, AMS is the manifest system.'}]
  },
  'asean-customs-declaration-document-acdd': {
    eyebrow: 'Freight glossary',
    metaDescription: 'The ASEAN Customs Declaration Document is a common declaration form for eligible regional movements. Learn its purpose and what to verify.',
    summary: 'The ASEAN Customs Declaration Document (ACDD) is a standard declaration form used for goods moved under applicable ASEAN customs arrangements.',
    sections: [
      { id: 'definition', title: 'What is the ASEAN Customs Declaration Document (ACDD)?',
        paragraphs: ['The ACDD is a harmonised customs form intended to simplify declarations for eligible cross-border movements within ASEAN, particularly customs transit. Its use depends on the relevant arrangement and national implementation.'] },
      { id: 'how-it-works', title: 'How the ACDD works',
        paragraphs: ['The declarant prepares shipment details for the applicable customs procedure and submits the form to the relevant authorities. Traders should confirm current requirements with the customs authority in each country on the route.'],
        bullets: ['Who prepares it: the declarant, often a customs broker.',
             'When it is used: for eligible transit or other movements under the applicable ASEAN arrangement.',
             'Data may include: parties, goods description, HS code, quantity, value and routing.',
             'Risk: inconsistent information between documents or countries can delay processing.'] },
      { id: 'why-it-matters', title: 'Why the ACDD matters',
        paragraphs: ['A common form can reduce repeated data entry and support more consistent processing across participating customs systems.'] },
      { id: 'example', title: 'ACDD example',
        paragraphs: ['A declarant arranges an eligible road movement from Malaysia through Thailand. The shipment information is prepared in the common declaration format so authorities along the route can process it under the applicable transit procedure.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['It is a regional standard applied through national customs systems.',
            'Keep its data consistent with the invoice and packing list.',
            'Confirm whether the route and goods qualify.',
            'Check each country’s current implementation requirements.'] },
    ],
    faqs: [{ question: 'Does every ASEAN shipment use the ACDD?',
      answer: 'No. Use depends on the applicable customs arrangement and national implementation.' }]
  },

}