import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'jumbo-bag-fibc': {
    eyebrow: 'Freight glossary',
    metaDescription: 'A jumbo bag, or FIBC, is a large flexible bag for bulk powders and granules. Learn common capacities, types and shipping considerations.',
    summary: 'A jumbo bag, or Flexible Intermediate Bulk Container (FIBC), is a large woven bag used to store and transport bulk dry goods.',
    sections: [
      { id: 'definition', title: 'What is a Jumbo Bag (FIBC)?',
        paragraphs: ['Jumbo bags are commonly made from woven polypropylene and may carry around 500 kg to 2,000 kg, depending on their design. Lifting loops allow handling by forklift or crane, and some bags are used with pallets.'] },
      { id: 'how-it-works', title: 'How a Jumbo Bag works',
        paragraphs: ['The shipper selects a bag suited to the goods, fills it within its rated capacity and secures it for transport.'],
        bullets: ['Who is responsible: the shipper selects, fills and secures the bags.',
             'When it applies: for bulk dry cargo not suited to smaller packages.',
             'Types include: open-top, spout-top, baffled, food-grade and UN-certified bags.',
             'Watch for: safe working load, stacking limits, moisture protection and required certification.'] },
      { id: 'why-it-matters', title: 'Why Jumbo Bags matter',
        paragraphs: ['They can reduce packaging and handling costs, but a bag that is not suited to the cargo or loading plan can spill or fail. Match the design to the product and route.'] },
      { id: 'example', title: 'Jumbo Bag example',
        paragraphs: ['An exporter fills jumbo bags with sugar and loads them into a 20-foot dry container, securing the bags to limit movement in transit.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['FIBCs are large flexible bulk bags.',
            'Check safe working load and stacking limits.',
            'Use appropriate certified bags for food or dangerous goods.',
            'Secure bags to prevent movement during transport.'] },
    ],
    faqs: [{ question: 'Are jumbo bags the same as bulk bags?',
      answer: 'Yes. “Jumbo bag” and “bulk bag” are commonly used interchangeably for FIBCs.' }]
  },
}