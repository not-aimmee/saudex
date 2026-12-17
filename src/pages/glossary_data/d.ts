import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'designated-areas-da': {
    eyebrow: 'Freight glossary',
    metaDescription: 'Malaysia’s Designated Areas have customs treatment distinct from the Principal Customs Area. Learn when permits may be needed and what to verify.',
    summary: 'Designated Areas (DA) are specified areas in Malaysia that receive customs treatment distinct from the Principal Customs Area.',
    sections: [
      { id: 'definition', title: 'What are Designated Areas (DA)?',
        paragraphs: ['In Malaysian customs practice, certain areas are treated separately from the Principal Customs Area (PCA). Moving goods between them may require specific customs declarations or permits. Confirm current designations and rules with the Royal Malaysian Customs Department (RMCD).'] },
      { id: 'how-it-works', title: 'How Designated Areas work',
        paragraphs: ['Traders identify whether the shipment moves into or out of a designated area and complete the customs procedure applicable to that movement. Requirements depend on the goods, route and current rules.'],
        bullets: ['Who is responsible: traders and their customs agents.',
             'When it applies: when goods move between the PCA and a designated area.',
             'Documents: the customs forms, permits and supporting records required for the movement.',
             'Watch for: different duty or tax treatment and incorrect declaration forms.'] },
      { id: 'why-it-matters', title: 'Why Designated Areas matter',
        paragraphs: ['A movement may be treated as an import or export for customs purposes. Using the wrong procedure can cause delays, reassessments or penalties.'] },
      { id: 'example', title: 'Designated Areas example',
        paragraphs: ['A trader moves goods from the PCA to a Malaysian designated area. The trader checks the applicable RMCD procedure and files the required declaration so the movement is recorded correctly.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['Designated Areas are treated separately from the PCA for customs purposes.',
            'Rules can differ by area and type of movement.',
            'Check current guidance with RMCD or a qualified customs agent.',
            'Keep supporting records for audit.'] },
    ],
    faqs: [{ question: 'Where can I find Malaysia’s official Designated Areas list?',
      answer: 'Check the current information published by the Royal Malaysian Customs Department.' }]
  },
}