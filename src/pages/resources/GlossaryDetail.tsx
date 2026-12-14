import { useEffect, useState, type MouseEvent } from 'react'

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
  A: () => import('../glossary_data/expanded_a'),
  B: () => import('../glossary_data/expanded_b'),
  D: () => import('../glossary_data/expanded_d'),
  E: () => import('../glossary_data/expanded_e'),
  F: () => import('../glossary_data/expanded_f'),
  G: () => import('../glossary_data/expanded_g'),
  H: () => import('../glossary_data/expanded_h'),
  I: () => import('../glossary_data/expanded_i'),
  J: () => import('../glossary_data/expanded_j'),
  K: () => import('../glossary_data/expanded_k'),
  L: () => import('../glossary_data/expanded_l'),
  M: () => import('../glossary_data/expanded_m'),
  N: () => import('../glossary_data/expanded_n'),
  O: () => import('../glossary_data/expanded_o'),
  P: () => import('../glossary_data/expanded_p'),
  Q: () => import('../glossary_data/expanded_q'),
  R: () => import('../glossary_data/expanded_r'),
  S: () => import('../glossary_data/expanded_s'),
  T: () => import('../glossary_data/expanded_t'),
  U: () => import('../glossary_data/expanded_u'),
  V: () => import('../glossary_data/expanded_v'),
  W: () => import('../glossary_data/expanded_w'),
  X: () => import('../glossary_data/expanded_x'),
  Y: () => import('../glossary_data/expanded_y'),
  Z: () => import('../glossary_data/expanded_z'),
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



function createSkeletonArticle(term: GlossaryTerm): Article {
  const cleanName = term.name.replace(/\s*\([^)]*\)\s*$/, '')
  const acronym = term.name.match(/\(([^)]+)\)/)?.[1]
  const label = acronym ? `${cleanName} (${acronym})` : cleanName
  return {
    eyebrow: 'Freight glossary',
    summary: `${label} is a term used in international freight, customs or trade documentation. This article template is ready for a concise definition explaining what it means, when it applies and how it affects a shipment.`,
    note:
      'Editor’s note: replace this starter copy with the term-specific rule, document, charge or process before publishing.',
    sections: [
      {
        id: 'definition',
        title: `What is ${cleanName}?`,
        paragraphs: [
          `Use this section to define ${label} in plain English. Start with the party, document, fee, place or process involved, then explain its role in moving cargo.`,
          'Keep the first explanation practical and specific enough that a shipper can recognize the term on a quote, invoice or shipping document.',
        ],
      },
      {
        id: 'how-it-works',
        title: `How ${cleanName} works`,
        paragraphs: [
          'Describe the process in shipment order: who prepares or applies it, when it is issued, what information is required and what happens next.',
        ],
        bullets: [
          'Who is responsible for it.',
          'When it applies during a shipment.',
          'Which documents or data are required.',
          'What delays, costs or compliance risks to watch for.',
        ],
      },
      {
        id: 'why-it-matters',
        title: `Why ${cleanName} matters`,
        paragraphs: [
          'Explain the commercial or compliance impact for the importer, exporter, carrier and freight forwarder. Include any timing, cost or liability implications.',
        ],
      },
      {
        id: 'example',
        title: `${cleanName} example`,
        paragraphs: [
          'Add a short, realistic shipment example with an origin, destination and cargo type. Show exactly where this term appears and what action the shipper takes.',
        ],
      },
      {
        id: 'key-points',
        title: 'Key points to remember',
        bullets: [
          'Add the most important threshold, deadline or rule.',
          'Clarify which party is responsible.',
          'Name the document where the term appears.',
          'Mention the most common exception or mistake.',
        ],
      },
    ],
  }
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
          <span>{item}</span>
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
          <span>{item}</span>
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

  useEffect(() => {
    let cancelled = false
    const done = (article: Article) => {
      if (!cancelled) setLoaded({ slug: term.slug, article })
    }
    const fallback = () => done(createSkeletonArticle(term))

    const load = letterLoaders[term.letter]
    const loadExpanded = expandedLetterLoaders[term.letter]
    if (!load) fallback()
    else if (loadExpanded)
      Promise.all([load(), loadExpanded()])
        .then(([mod, expanded]) =>
          done(
            expanded.articles[term.slug] ??
              mod.articles[term.slug] ??
              createSkeletonArticle(term),
          ),
        )
        .catch(fallback)
    else
      load()
        .then((mod) => done(mod.articles[term.slug] ?? createSkeletonArticle(term)))
        .catch(fallback)

    return () => {
      cancelled = true
    }
  }, [term])

  const article =
    loaded?.slug === term.slug ? loaded.article : createSkeletonArticle(term)
useEffect(() => {
  if (!article) return

  const prevTitle = document.title
document.title = article.title ?? `${term.name}: Meaning, How It Works & Example | Saudex Global`

  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  const prevDescription = meta.content
  meta.content = article.metaDescription ?? article.summary

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = `${window.location.origin}/glossary/${term.slug}`

  return () => {
    document.title = prevTitle
    meta!.content = prevDescription
  }
}, [article, term.name, term.slug])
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
    <main className="min-h-screen  text-[#031926]">
      <section className="border-b border-[#bbd6d1] bg-[#254D58]">
        <div className="mx-auto max-w-[1180px] px-6 pb-14 pt-10 md:px-10 md:pb-20 md:pt-12">
          <div className="mt-16 max-w-4xl md:mt-24">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f4e9cd]">
              {article.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#FFFFFF] md:text-7xl">
              {term.name}
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-9 text-[#FFFFFF]/80">
              {article.summary}
            </p>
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
                {section.title}
              </a>
            ))}
            {article.faqs && article.faqs.length > 0 && (
  <a
    href="#faq"
    className="block border-l-2 border-transparent py-2.5 pl-4 text-sm leading-5 text-[#254D58] transition hover:border-[#9D4810] hover:text-[#9D4810]"
  >
    Frequently asked questions
  </a>
)}
          </nav>
        </aside>

        <article>
          {article.note && (
            <div className="mb-14 rounded-md border border-[#bbd6d1] border-l-4 border-l-[#468189] bg-[#FFFFFF] px-6 py-5 text-[15px] leading-7 text-[#254D58]">
              {article.note}
            </div>
          )}

          {article.sections.map((section, index) => (
            <section
              id={section.id}
              key={section.id}
              className={`scroll-mt-10 ${index ? 'border-t border-[#bbd6d1] pt-12' : ''} mb-14`}
            >
              <h2 className="mb-6 text-3xl font-semibold leading-tight tracking-[-0.025em] text-[#031926] md:text-4xl">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-5 text-[17px] leading-8 text-[#254D58]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && <BulletList items={section.bullets} />}
              {section.steps && <StepList items={section.steps} />}
              {section.subsections?.map((sub) => (
                <div key={sub.title} className="mt-10">
                  <h3 className="mb-4 text-xl font-semibold text-[#031926]">{sub.title}</h3>
                  {sub.paragraphs?.map((p) => (
                    <p key={p} className="mb-5 text-[17px] leading-8 text-[#254D58]">{p}</p>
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
          <h3 className="mb-2 text-xl font-semibold text-[#031926]">{faq.question}</h3>
          <p className="text-[17px] leading-8 text-[#254D58]">{faq.answer}</p>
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
                href={`/glossary/${relatedTerm.slug}`}
                onClick={(event) => goTo(event, `/glossary/${relatedTerm.slug}`)}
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
  )
}
