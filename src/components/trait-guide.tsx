import { GUIDE_FRAME, type Point, type TraitCard } from "@/lib/profile/trait-guide";
import { STUDIES } from "@/lib/tests/research";
import { Why } from "@/components/why";

// "Grant, Gino & Hofmann (2011)" → "Grant et al., 2011": a short in-text citation that links to the paper.
export function shortCite(citation: string): string {
  const authors = citation.split(/ \(\d{4}\)/)[0];
  const surnames = [...authors.matchAll(/([A-Z][A-Za-z'’-]+), (?:[A-Z]\.[\s-]?)+/g)].map((match) => match[1]);
  const year = citation.match(/\((\d{4})\)/)?.[1] ?? "";
  const who = surnames.length >= 3 || /et al\./.test(authors) ? `${surnames[0]} et al.` : surnames.join(" & ");
  return `${who || authors}, ${year}`;
}

function Sources({ keys }: { keys: string[] }) {
  return <>{" "}{keys.map((key, index) => { const study = STUDIES.find((item) => item.key === key); return study ? <a key={key} className="cite-inline" href={study.url} target="_blank" rel="noreferrer" title={study.citation}>{index ? "; " : "("}{shortCite(study.citation)}{index === keys.length - 1 ? ")" : ""}</a> : null; })}</>;
}

const Line = ({ point }: { point: Point }) => <li>{point.text}<Sources keys={point.studies} /></li>;

// What each trait means in practice: how it shows up, where it helps, what to watch for and one technique to try.
export function TraitGuideSection({ cards }: { cards: TraitCard[] }) {
  if (!cards.length) return null;
  const keys = [...new Set([...GUIDE_FRAME, ...cards.flatMap((card) => [...card.guide.helps, ...card.guide.watch, card.guide.tryThis])].flatMap((point) => point.studies))];
  return <section className="content-panel trait-guide" aria-label="What your personality means in practice">
    <h2>What your personality means in practice</h2>
    <p className="empty-hint">How each trait tends to show up day to day, where research finds it helps, what to watch for, and one technique with experimental support. Each line links to the published study behind it.</p>
    <ul className="trait-guide-frame">{GUIDE_FRAME.map((point) => <Line key={point.text} point={point} />)}</ul>
    <div className="trait-guide-grid">{cards.map((card) => <article key={card.factor} className="trait-guide-card">
      <header><h3>{card.heading}</h3><small className={card.tentative ? "trait-guide-tentative" : undefined}>{card.basis}</small>{card.facets.length > 0 && <small>Stands out: {card.facets.join(", ")}</small>}</header>
      <p className="trait-guide-looks">{card.guide.looksLike}</p>
      <h4>Where it helps you</h4><ul>{card.guide.helps.map((point) => <Line key={point.text} point={point} />)}</ul>
      <h4>Watch for</h4><ul>{card.guide.watch.map((point) => <Line key={point.text} point={point} />)}</ul>
      <div className="trait-guide-try"><b>Try this</b><p>{card.guide.tryThis.text}<Sources keys={card.guide.tryThis.studies} /></p></div>
    </article>)}</div>
    <Why label={`All ${keys.length} sources`}><ul className="cite-list">{keys.map((key) => { const study = STUDIES.find((item) => item.key === key); return study ? <li key={key}><small><a href={study.url} target="_blank" rel="noreferrer">{study.citation}</a></small></li> : null; })}</ul></Why>
  </section>;
}
