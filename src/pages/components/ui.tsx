import type { ReactNode } from "react";
import "./tools-pages.css";

interface SectionProps {
  id?: string;
  tint?: boolean;
  children: ReactNode;
}

export function Hero({  title, children }: {  title: string; children?: ReactNode }) {
  return (
    <header className="page-hero">
      <h1>{title}</h1>
      {children}
    </header>
  );
}

export function Section({ id, tint, children }: SectionProps) {
  return <section id={id} className={tint ? "section section-tint" : "section"}>{children}</section>;
}

export function SectionHead({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function Card({ title, num, children }: { title: string; num?: number; children?: ReactNode }) {
  return (
    <article className="card">
      {num !== undefined && <span className="card-num">{num}</span>}
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export function FaqList({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details key={faq.q}>
          <summary>{faq.q}</summary>
          <p>{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

export function TableWrap({ caption, head, children }: { caption: string; head: ReactNode; children: ReactNode }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{caption}</caption>
        <thead>{head}</thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function TocBar({ links }: { links: Array<[string, string]> }) {
  return (
    <nav className="toc-bar" aria-label="On this page">
      {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
    </nav>
  );
}

