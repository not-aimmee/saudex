import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'backhaul': {
    eyebrow: 'Freight glossary',
    metaDescription:' Backhaul is the return leg of a freight trip. Learn how it works, why backhaul rates are often cheaper and how shippers can benefit.',
    summary: 'Backhaul is the return journey of a truck, vessel or aircraft, ideally carrying cargo instead of travelling empty.',
    sections: [
      { id: 'definition', title: 'What is Backhaul?',
        paragraphs: ['Backhaul is the return leg of a transport movement, in the opposite direction of the main (headhaul) cargo flow. Carriers prefer to fill this leg with paying cargo rather than return empty, so backhaul space is often priced lower.'] },
      { id: 'how-it-works', title: 'How Backhaul works',
        paragraphs: [''],
        bullets: [' Who is responsible: the carrier or trucker plans it, shippers can request backhaul rates.',
             'When it applies: after the main delivery, on the way back to the origin.',
              ' Data needed: lane, equipment type, timing and cargo weight.',
               ' Watch for: limited availability, tight timing and trade imbalances that make one direction cheaper.'] },
      { id: 'why-it-matters', title: 'Why Backhaul matters',
        paragraphs: ["Using backhaul capacity can lower freight cost for the shipper and improves the carrier's utilisation. In ocean trade, imbalanced trade lanes mean many containers return empty, which affects rates in both directions."] },
      { id: 'example', title: 'Backhaul example',
        paragraphs: ['A container is trucked from a Singapore port to a factory. Instead of returning empty, the truck carries an export container back to the port, and the exporter pays a lower rate for that leg.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: [' It is the return leg, opposite the main cargo flow.',
            'Backhaul rates are often lower than headhaul rates.',
            'Availability depends on lane demand and timing.',
            'Planning ahead improves the chance of securing it.'
        ] },
    ],
    faqs:[{
        question:' What is the difference between headhaul and backhaul?',
        answer:' Headhaul is the high-demand direction, backhaul is the return direction, usually with lower demand and rates.'
    }],
  },
  'barter-trade': {
    eyebrow: 'Freight glossary',
    metaDescription: 'Barter trade exchanges goods or services directly without money. Learn how it works and what to consider for customs valuation and tax.',
    summary: 'Barter trade is the direct exchange of goods or services for other goods or services without using money as payment.',
    sections: [
      { id: 'definition', title: 'What is Barter Trade?',
        paragraphs: ['In barter, the parties agree on the relative value of what each will provide and exchange the goods or services directly. It is one form of countertrade and may be used where currency or credit is limited.'] },
      { id: 'how-it-works', title: 'How Barter Trade works',
        paragraphs: ['The parties agree on the goods or services, quantities, values, delivery terms and how each side’s obligations will be completed. Separate shipments may require their own invoices and customs declarations.'],
        bullets: ['Who is responsible: both parties act as suppliers and recipients.',
             'When it may apply: where the parties agree to settle through an exchange rather than a cash payment.',
             'Documents: contract, invoices that state values, and relevant shipping documents.',
             'Risks: valuation disputes, quality differences and customs or tax non-compliance.'] },
      { id: 'why-it-matters', title: 'Why Barter Trade matters',
        paragraphs: ['A lack of cash payment does not remove the need to declare values or comply with customs, tax, sanctions and trade rules. Clear valuation helps both parties manage the transaction.'] },
      { id: 'example', title: 'Barter Trade example',
        paragraphs: ['An exporter supplies machinery and accepts an agreed quantity of agricultural goods in exchange. Each shipment is documented and declared with an appropriate value.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['Goods or services are exchanged directly rather than paid for in cash.',
            'Customs values, taxes and duties may still apply.',
            'Set out values, quality and delivery obligations in the contract.',
            'Check applicable customs, tax and sanctions requirements.'] },
    ],
    faqs: [{ question: 'Is barter trade legal?',
      answer: 'It is generally permitted, but the parties must follow applicable customs, tax, sanctions and other trade rules.' }]
  },
}