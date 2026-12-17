import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'unique-entity-number-uen': {
    eyebrow: 'Freight glossary',
    metaDescription: 'A UEN is the unique identification number for entities registered in Singapore. Learn where it is used in trade.',
    summary: 'The Unique Entity Number (UEN) is a unique identification number issued to entities registered in Singapore.',
    sections: [
      { id: 'definition', title: 'What is a Unique Entity Number (UEN)?',
        paragraphs: ['Businesses use the UEN to interact with government services, including customs and tax systems.'] },
      { id: 'how-it-works', title: 'How a Unique Entity Number (UEN) works',
        paragraphs: ['The registered entity uses its UEN when setting up accounts or transacting with relevant government agencies.'],
        bullets: ['Who is responsible: the registered entity holds and provides it.',
             'When it applies: during registration and transactions with agencies.',
             'Used for: customs accounts and permit processes.',
             'Watch for: accurate and consistent details on documents.'] },
      { id: 'why-it-matters', title: 'Why a Unique Entity Number (UEN) matters',
        paragraphs: ['The UEN identifies the trader in Singapore government and customs systems.'] },
      { id: 'example', title: 'Unique Entity Number (UEN) example',
        paragraphs: ['A Singapore company provides its UEN when opening or using a customs account.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['It is an identifier for Singapore entities.',
            'It is used in government and customs systems.',
            'Keep it consistent across records.',
            'Check it on trade documents.'] },
    ],
    faqs: [{ question: 'Do foreign companies have a UEN?',
      answer: 'A foreign company has a UEN if it is registered in Singapore and assigned one under the applicable registration process.' }]
  },
}