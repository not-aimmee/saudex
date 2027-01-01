import { useEffect, useState, type MouseEvent } from 'react'
import { SEO, seoDescription, seoTitle } from '../../components/SEO'
import { SITE } from '../data/site'

const letterLoaders: Record<string, () => Promise<{ articles: Record<string, Article> }>> = {
  A: () => import('../glossary_data/a'),
  B: () => import('../glossary_data/b'),
  C: () => import('../glossary_data/c'),
  D: () => import('../glossary_data/d'),
  E: () => import('../glossary_data/e'),
  F: () => import('../glossary_data/f'),
  G: () => import('../glossary_data/g'),
  H: () => import('../glossary_data/h'),
  I: () => import('../glossary_data/i'),
  J: () => import('../glossary_data/j'),
  K: () => import('../glossary_data/k'),
  L: () => import('../glossary_data/l'),
  M: () => import('../glossary_data/m'),
  N: () => import('../glossary_data/n'),
  O: () => import('../glossary_data/o'),
  P: () => import('../glossary_data/p'),
  Q: () => import('../glossary_data/q'),
  R: () => import('../glossary_data/r'),
  S: () => import('../glossary_data/s'),
  T: () => import('../glossary_data/t'),
  U: () => import('../glossary_data/u'),
  V: () => import('../glossary_data/v'),
  W: () => import('../glossary_data/w'),
  X: () => import('../glossary_data/x'),
  Y: () => import('../glossary_data/y'),
  Z: () => import('../glossary_data/z'),
}

const expandedLetterLoaders: Record<string, () => Promise<{ articles: Record<string, Article> }>> = {
  A: () => import('../glossary_data/expanded-a'),
  B: () => import('../glossary_data/expanded-b'),
  D: () => import('../glossary_data/expanded-d'),
  E: () => import('../glossary_data/expanded-e'),
  F: () => import('../glossary_data/expanded-f'),
  G: () => import('../glossary_data/expanded-g'),
  H: () => import('../glossary_data/expanded-h'),
  I: () => import('../glossary_data/expanded-i'),
  J: () => import('../glossary_data/expanded-j'),
  K: () => import('../glossary_data/expanded-k'),
  L: () => import('../glossary_data/expanded-l'),
  M: () => import('../glossary_data/expanded-m'),
  N: () => import('../glossary_data/expanded-n'),
  O: () => import('../glossary_data/expanded-o'),
  P: () => import('../glossary_data/expanded-p'),
  Q: () => import('../glossary_data/expanded-q'),
  R: () => import('../glossary_data/expanded-r'),
  S: () => import('../glossary_data/expanded-s'),
  T: () => import('../glossary_data/expanded-t'),
  U: () => import('../glossary_data/expanded-u'),
  V: () => import('../glossary_data/expanded-v'),
  W: () => import('../glossary_data/expanded-w'),
  X: () => import('../glossary_data/expanded-x'),
  Y: () => import('../glossary_data/expanded-y'),
  Z: () => import('../glossary_data/expanded-z'),
}

export type GlossaryTerm = {
  name: string
  slug: string
  letter: string
}
type Subsection = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  steps?: string[]
}

type Section = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  steps?: string[]            // new
  subsections?: Subsection[]  // new
}

export type Article = {
  eyebrow: string
  title?: string              // new: the PDF "Title tag"
  summary: string
  metaDescription?: string
  note?: string
  sections: Section[]
  faqs?: { question: string; answer: string }[]
  cta?: string
  related?: string[]          // new: term names, as written in shipping_glossary.tsx
}

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export function plainEnglish(value: string): string {
    let text = value.replace(/\s+/g, ' ').trim()
    const replacements: Record<string, string> = {
      responsibilities: 'duties',
      responsibility: 'duty',
      requirements: 'rules',
      requirement: 'rule',
      documentation: 'documents',
      regulatory: 'legal',
      regulations: 'legal rules',
      compliance: 'following rules',
      applicable: 'relevant',
      authorities: 'officials',
      authorization: 'approval',
      certification: 'approval',
      certificates: 'records',
      certificate: 'record',
      'customs clearance': 'clearing goods',
      'distribution agreement': 'supply contract',
      exclusivity: 'sole rights',
      'intellectual property': 'ownership rights',
      confidentiality: 'privacy',
      'governing law': 'court rules',
      dispute: 'disagreement',
      sanctions: 'trade bans',
      'anti-bribery': 'anti-gift',
      consignment: 'shipment',
      valuation: 'value check',
      declaration: 'filing',
      examination: 'check',
      warehousing: 'storage',
      inventory: 'stock',
      logistics: 'shipping',
      freight: 'cargo shipping',
      manufacturer: 'maker',
      territory: 'area',
      liability: 'risk',
      consignee: 'receiver',
      demurrage: 'waiting fee',
      detention: 'late return fee',
    }
    const extra: Record<string, string> = {
      'international': 'global',
      'organization': 'group',
      'organisation': 'group',
      'authorized': 'approved',
      'authorised': 'approved',
      'legitimacy': 'real status',
      'capability': 'ability',
      'compliance': 'following rules',
      'participant': 'member',
      'procedures': 'steps',
      'procedure': 'step',
      'facilitation': 'faster help',
      'mutual recognition': 'shared approval',
      'recognition': 'approval',
      'solvency': 'financial health',
      'periodic': 'regular',
      'periodically': 'often',
      'qualifications': 'checks',
      'qualification': 'check',
      'legitimate': 'real',
      'facilities': 'sites',
      'specifications': 'needs',
      'financial': 'money',
      'management': 'control',
      'certificate': 'record',
      'certificates': 'records',
      'certification': 'approval',
      'certified': 'approved',
      'regulatory': 'legal',
      'regulations': 'legal rules',
      'requirements': 'rules',
      'requirement': 'rule',
      'documentation': 'papers',
      'process': 'steps',
      'processes': 'steps',
      'standard': 'rule',
      'standards': 'rules',
      'supplier': 'seller',
      'distributor': 'seller',
      'warehouse': 'store',
      'warehouses': 'stores',
      'logistics': 'shipping',
      'freight': 'cargo',
      'consistency': 'steady work',
      'responsibilities': 'duties',
      'responsible': 'in charge',
      'manufacturer': 'maker',
      'exporter': 'seller abroad',
      'importer': 'buyer abroad',
      'customs': 'border rules',
      'transaction': 'deal',
      'transactions': 'deals',
      'electronic': 'digital',
      'information': 'facts',
      'identification': 'identity',
      'performance': 'results',
      'operational': 'working',
      'operating': 'working',
    }
    Object.assign(replacements, extra)
    for (const [phrase, replacement] of Object.entries(replacements)) {
      text = text.replace(new RegExp(`\\b${phrase}\\b`, 'gi'), replacement)
    }
    text = text
      .replace(/;\s*/g, '. ')
      .replace(/,\s+(including|such as|particularly|especially)\b/gi, '. $1')
      .replace(/\s+and\s+(?=[^.!?]{1,35}\.)/gi, '. ')
      .replace(/,\s+(and|or|but|while|which|where|because|although|so)\b/gi, '. $1')
      .replace(/\b(and|or|but)\b\s+(?=[A-Z])/g, '. ')
    text = text
      .replace(/([.!?])\s+([a-z])/g, (_match, end, first) => `${end} ${first.toUpperCase()}`)
      .replace(/\b([a-z])\b/g, (match) => match)
    return text.replace(/\.\s+\./g, '.').replace(/\s+/g, ' ').trim()
}

export function simpleGlossarySummary(termName: string): string[] {
    return [
      `${termName} is a trade or shipping term.`,
      `This guide explains its basic meaning.`,
      `It also shows how to use the term.`,
      `Rules may differ by place.`,
      `Rules may differ by cargo.`,
      `Check local rules before you act.`,
      `Ask a customs broker if needed.`,
      `Ask a carrier for its terms.`,
      `Keep clear records.`,
      `Use clear names and dates.`,
      `Check duties and permits.`,
      `Check costs and timing.`,
      `Check each party's duty.`,
      `Put the agreed terms in writing.`,
      `Keep copies of key files.`,
      `Plan for delay.`,
      `Plan for extra cost.`,
      `Check risks before dispatch.`,
      `Use a sample or review when needed.`,
      `Rules and fees can change.`,
      `Read one section at a time.`,
      `Mark the key rule.`,
      `Mark the key cost.`,
      `Mark the key file.`,
      `Mark the key date.`,
      `Mark the next action.`,
      `Ask a clear question.`,
      `Give clear facts.`,
      `Check with another source.`,
      `Keep a written answer.`,
      `Save the key file.`,
      `Name it by its reference.`,
      `Set a review date.`,
      `Give the task to one person.`,
      `Report delay at once.`,
      `Report damage at once.`,
      `Report missing papers at once.`,
      `Keep proof of the report.`,
      `Follow the local law.`,
      `Check the exact term name.`,
      `Check the form name.`,
      `Check the office name.`,
      `Check the country name.`,
      `Check the date format.`,
      `Check for old names.`,
      `Keep names consistent.`,
      `Keep numbers consistent.`,
      `Keep one source for facts.`,
      `Keep one source for dates.`,
      `Keep one source for fees.`,
      `Ask for written proof.`,
      `Store proof safely.`,
      `Send proof to the right person.`,
      `Confirm receipt.`,
      `Confirm the next step.`,
      `Confirm the final due date.`,
      `Save the final response.`,
    ]
}



type GlossaryDetailProps = {
  term: GlossaryTerm
  allTerms: GlossaryTerm[]
  navigate: (href: string) => void
}
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[12px_1fr] gap-4 text-[16px] leading-7 text-[#254D58]">
          <span aria-hidden="true" className="mt-[10px] h-1.5 w-1.5 rounded-full bg-[#468189]" />
          <span>{plainEnglish(item)}</span>
        </li>
      ))}
    </ul>
  )
}

function StepList({ items }: { items: string[] }) {
  return (
    <ol className="mt-6 space-y-4">
      {items.map((item, i) => (
        <li key={item} className="grid grid-cols-[28px_1fr] gap-4 text-[16px] leading-7 text-[#254D58]">
          <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#254D58] text-xs font-semibold text-[#FFFFFF]">
            {i + 1}
          </span>
          <span>{plainEnglish(item)}</span>
        </li>
      ))}
    </ol>
  )
}
export default function GlossaryDetail({
  term,
  allTerms,
  navigate,
}: GlossaryDetailProps) {
  const [loaded, setLoaded] = useState<{ slug: string; article: Article } | null>(null)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoadError(false)
    const done = (article: Article) => {
      if (!cancelled) {
        setLoaded({ slug: term.slug, article })
      }
    }
    const fail = (error: unknown) => {
      if (!cancelled) {
        console.error(`Unable to load glossary content for "${term.slug}".`, error)
        setLoadError(true)
      }
    }

    const load = letterLoaders[term.letter]
    const loadExpanded = expandedLetterLoaders[term.letter]
    if (!load) fail(new Error(`No glossary data loader for letter "${term.letter}".`))
    else if (loadExpanded)
      Promise.all([load(), loadExpanded()])
        .then(([mod, expanded]) => {
          const article = expanded.articles[term.slug] ?? mod.articles[term.slug]
          if (article) done(article)
          else fail(new Error(`No glossary content found for "${term.slug}".`))
        })
        .catch(fail)
    else
      load()
        .then((mod) => {
          const article = mod.articles[term.slug]
          if (article) done(article)
          else fail(new Error(`No glossary content found for "${term.slug}".`))
        })
        .catch(fail)

    return () => {
      cancelled = true
    }
  }, [term])

  const article =
    loaded?.slug === term.slug ? loaded.article : null
  const title = seoTitle(article?.title ?? `${term.name}: Meaning, How It Works & Example | Saudex Global`)
  const description = seoDescription(
    article?.metaDescription ??
    article?.summary ??
    `${term.name} is a freight, customs, or trade term. Browse the glossary for related shipping explanations.`
  )
  const canonical = `${SITE}/glossary/${term.slug}/`
  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
      },
      ...(article?.faqs?.length
        ? [{
            "@type": "FAQPage",
            mainEntity: article.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }]
        : []),
    ],
  };

  if (!article) {
    return (
      <>
        <SEO
          title={title}
          description={description}
          canonical={canonical}
          breadcrumbName={term.name}
          schemaMarkup={pageSchema}
        />
        <main className="min-h-screen px-6 py-24 text-[#031926]" aria-busy={!loadError}>
          <p role={loadError ? "alert" : undefined}>
            {loadError ? "This glossary entry is temporarily unavailable." : "Loading glossary entry…"}
          </p>
          <a className="mt-4 inline-block underline" href="/shipping-glossary/">
            Browse the freight glossary
          </a>
        </main>
      </>
    );
  }

  const currentIndex = allTerms.findIndex((item) => item.slug === term.slug)
  const named = (article.related ?? [])
  .map((name) => allTerms.find((t) => t.name === name))
  .filter((t): t is GlossaryTerm => !!t && t.slug !== term.slug)

const related = named.length
  ? named.slice(0, 6)
  : [1, 2, 3, 4]
      .map((offset) => allTerms[(Math.max(currentIndex, 0) + offset) % allTerms.length])
      .filter(Boolean)

  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    navigate(href)
  }

  return (
    <>
    <SEO
      title={title}
      description={description}
      canonical={canonical}
      breadcrumbName={term.name}
      schemaMarkup={pageSchema}
    />
    <main className="min-h-screen  text-[#031926]">
      <section className="border-b border-[#bbd6d1] bg-[#254D58]">
        <div className="mx-auto max-w-[1180px] px-6 pb-14 pt-10 md:px-10 md:pb-20 md:pt-12">
          <div className="mt-16 max-w-4xl md:mt-24">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#d9edf0]">
              {article.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#FFFFFF] md:text-7xl">
              {term.name}
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-9 text-[#FFFFFF]/80">
              {plainEnglish(article.summary)}
            </p>
            <div className="mt-6 max-w-3xl rounded-md border border-[#d9edf0]/30 bg-[#031926]/20 px-5 py-4 text-base leading-7 text-[#FFFFFF]/90">
              {simpleGlossarySummary(term.name).map((sentence) => (
                <p key={sentence} className="mb-1">{sentence}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-12 md:px-10 md:py-20 lg:grid-cols-[220px_minmax(0,720px)] lg:gap-20">
        <aside className="lg:sticky lg:top-10 lg:h-fit">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#468189]">
            In this article
          </p>
          <nav className="border-l border-[#77aca2]" aria-label="Article contents">
            {article.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block border-l-2 border-transparent py-2.5 pl-4 text-sm leading-5 text-[#254D58] transition hover:border-[#254D58] hover:bg-[#bbd6d1]/30 hover:text-[#031926]"
              >
                {plainEnglish(section.title)}
              </a>
            ))}
            {article.faqs && article.faqs.length > 0 && (
  <a
    href="#faq"
    className="block border-l-2 border-transparent py-2.5 pl-4 text-sm leading-5 text-[#254D58] transition hover:border-[#254d58] hover:text-[#254d58]"
  >
    Frequently asked questions
  </a>
)}
          </nav>
        </aside>

        <article>
          {article.note && (
            <div className="mb-14 rounded-md border border-[#bbd6d1] border-l-4 border-l-[#468189] bg-[#FFFFFF] px-6 py-5 text-[15px] leading-7 text-[#254D58]">
              {plainEnglish(article.note)}
            </div>
          )}

          {article.sections.map((section, index) => (
            <section
              id={section.id}
              key={section.id}
              className={`scroll-mt-10 ${index ? 'border-t border-[#bbd6d1] pt-12' : ''} mb-14`}
            >
              <h2 className="mb-6 text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#031926] md:text-4xl">
                {plainEnglish(section.title)}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-5 text-[17px] leading-8 text-[#254D58]"
                >
                  {plainEnglish(paragraph)}
                </p>
              ))}
              {section.bullets && <BulletList items={section.bullets} />}
              {section.steps && <StepList items={section.steps} />}
              {section.subsections?.map((sub) => (
                <div key={sub.title} className="mt-10">
                  <h3 className="mb-4 text-xl font-semibold text-[#031926]">{plainEnglish(sub.title)}</h3>
                  {sub.paragraphs?.map((p) => (
                    <p key={p} className="mb-5 text-[17px] leading-8 text-[#254D58]">{plainEnglish(p)}</p>
                  ))}
                  {sub.bullets && <BulletList items={sub.bullets} />}
                  {sub.steps && <StepList items={sub.steps} />}
                </div>
              ))}
            </section>
          ))}

          {article.faqs && article.faqs.length > 0 && (
  <section id="faq" className="scroll-mt-10 border-t border-[#bbd6d1] pt-12 mb-14">
    <h2 className="mb-6 text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#031926] md:text-4xl">
      Frequently asked questions
    </h2>
    <div className="space-y-8">
      {article.faqs.map((faq) => (
        <div key={faq.question}>
          <h3 className="mb-2 text-xl font-semibold text-[#031926]">{plainEnglish(faq.question)}</h3>
          <p className="text-[17px] leading-8 text-[#254D58]">{plainEnglish(faq.answer)}</p>
        </div>
      ))}
    </div>
  </section>
)}
         {article.cta && (
           <div className="mb-14 rounded-md border border-[#bbd6d1] border-l-4 border-l-[#468189] bg-[#FFFFFF] px-6 py-5 text-[16px] leading-7 text-[#254D58]">
             {article.cta}
           </div>
         )}
        </article>
      </div>

      <section className="border-t border-[#bbd6d1] bg-[#bbd6d1]/25">
        <div className="mx-auto max-w-[1180px] px-6 py-14 md:px-10 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#468189]">
                Keep reading
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#031926]">
                Related terms
              </h2>
            </div>
            <a
              href="/shipping-glossary/"
              onClick={(event) => goTo(event, '/shipping-glossary/')}
              className="hidden text-sm font-semibold text-[#254D58] transition hover:text-[#468189] sm:block"
            >
              View all terms →
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((relatedTerm) => (
              <a
                key={relatedTerm.slug}
                href={`/glossary/${relatedTerm.slug}/`}
                onClick={(event) => goTo(event, `/glossary/${relatedTerm.slug}/`)}
                className="group flex min-h-28 items-center justify-between gap-5 rounded-md border border-[#bbd6d1] bg-white px-6 py-5 text-base font-semibold text-[#031926] transition duration-200 hover:border-[#254D58] hover:bg-[#254D58] hover:text-[#FFFFFF]"
              >
                <span>{relatedTerm.name}</span>
                <span
                  aria-hidden="true"
                  className="text-xl text-[#468189] transition group-hover:translate-x-1 group-hover:text-[#FFFFFF]"
                >
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
    </>
  )
}
