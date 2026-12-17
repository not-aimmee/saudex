import type { Article } from '../resources/glossary-detail'

export const articles: Record<string, Article> = {
  'value-added-tax-vat-and-goods-and-services-tax-gst': {
    eyebrow: 'Freight glossary',
    metaDescription: 'VAT and GST are consumption taxes charged on goods and services, including imports. Learn how they work and what to verify.',
    summary: 'VAT (Value Added Tax) and GST (Goods and Services Tax) are consumption taxes charged on supplies and imports of goods or services.',
    sections: [
      { id: 'definition', title: 'What are Value Added Tax (VAT) and Goods and Services Tax (GST)?',
        paragraphs: ['They are applied under country-specific rules. Registered businesses may generally recover eligible input tax, subject to local requirements. Rates and rules differ; examples include GST in Singapore and VAT in Saudi Arabia and the UAE. Verify current rates.'] },
      { id: 'how-it-works', title: 'How Value Added Tax (VAT) and Goods and Services Tax (GST) work',
        paragraphs: ['Importers may pay tax at the border, while businesses account for tax on their taxable supplies and eligible input tax.'],
        bullets: ['Who is responsible: importers pay at the border where required; businesses account for tax under local rules.',
             'When it applies: to taxable imports and supplies.',
             'Documents may include: invoices and import declarations.',
             'Watch for: input-tax recovery rules, registration and current rates.'] },
      { id: 'why-it-matters', title: 'Why Value Added Tax (VAT) and Goods and Services Tax (GST) matter',
        paragraphs: ['VAT and GST affect cash flow and landed cost. Treatment and recovery depend on local law and registration status.'] },
      { id: 'example', title: 'VAT and GST example',
        paragraphs: ['An importer pays GST at import and later claims eligible input tax under the applicable rules.'] },
      { id: 'key-points', title: 'Key points to remember',
        bullets: ['They are forms of consumption tax.',
            'They may be charged on imports.',
            'Registered businesses may recover eligible input tax.',
            'Rates and rules change by country.'] },
    ],
    faqs: [{ question: 'Is import VAT the same as customs duty?',
      answer: 'No. Customs duty is separate from VAT or GST, though both may apply to an import.' }]
  },
}