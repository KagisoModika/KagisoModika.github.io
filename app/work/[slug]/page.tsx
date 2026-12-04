import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asset, isPublished, projects, site } from '@/lib/content';

import Figure from '@/components/Figure';
import { titleCase } from '@/lib/title';
import { projectSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(isPublished).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: `${p.title} case study`, description: p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title: `${p.title} case study — ${site.name}`, description: p.summary, url: `/work/${p.slug}` } };
}

export default function CaseStudy({ params }: { params: { slug: string } }) {
  const idx = projects.findIndex((x) => x.slug === params.slug);
  const p = projects[idx];
  if (!p || !p.caseStudy || p.draft) notFound();
  const cs = p.caseStudy;
  const next = projects.slice(idx + 1).concat(projects.slice(0, idx)).find((x) => isPublished(x) && x.slug !== p.slug);

  return (
    <main className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema(p)) }} />
      <nav aria-label="Breadcrumb" style={{ fontSize: 13, paddingTop: 20 }}>
        <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/#work">Work</Link> <span aria-hidden="true">/</span> <span>{p.title}</span>
      </nav>

      <header className="cs-hero">
        <p className="eyebrow accent">{p.kind}</p>
        <h1 className="display">{p.title}</h1>
        <p className="cs-lede">{cs.lede}</p>
        <dl className="facts">
          {cs.facts.map((f) => (
            <div className="fact" key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
          <div className="fact"><dt>Period</dt><dd>{p.period}</dd></div>
        </dl>
      </header>

      {cs.hero && <div className="figs"><Figure img={cs.hero} priority /></div>}
      {cs.note && <p className="cs-note">{cs.note}</p>}

      {cs.sections.map((s) => (
        <section className="cs-section" key={s.heading}>
          <h2 className="display">{titleCase(s.heading)}</h2>
          <div className="body">
            {s.body?.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}
            {s.bullets?.map((b) => <p key={b.slice(0, 24)} className="tick">{b}</p>)}
          </div>
          {s.images && <div className="figs">{s.images.map((im) => <Figure key={im.src + im.caption} img={im} />)}</div>}
        </section>
      ))}

      <section aria-labelledby="results">
        <h2 id="results" className="display h-section" style={{ marginTop: 100, marginBottom: 0 }}>The <span className="accent">Results</span></h2>
        <div className="cs-results">
          {cs.results.map((r) => (
            <div className="card" key={r.l}><p className="n">{r.n}</p><p style={{ marginTop: 10 }}>{r.l}</p></div>
          ))}
        </div>
        {cs.resultsNote && <p className="cs-note" style={{ marginTop: 0 }}>{cs.resultsNote}</p>}
      </section>

      {cs.next && (
        <section className="cs-section">
          <h2 className="display">What&apos;s Next</h2>
          <div className="body">{cs.next.map((n) => <p key={n} className="tick">{n}</p>)}</div>
        </section>
      )}

      <section className="cta" style={{ borderTop: 'none' }}>
        {p.url && <p style={{ marginBottom: 24 }}><a href={p.url} target="_blank" rel="noopener" className="link-arrow">Visit {p.url.replace(/^https?:\/\/(www\.)?/, '')} ↗</a></p>}
        <h2 className="display">Like What <span className="accent">You See?</span></h2>
        <div className="row-center">
          <Link href="/contact" className="btn btn-accent">Get in touch</Link>
          {next ? <Link href={`/work/${next.slug}`} className="btn btn-line">Next: {next.title} →</Link> : <Link href="/#work" className="btn btn-line">All work</Link>}
        </div>
        <p style={{ marginTop: 24, fontSize: 13 }}><a href={asset(site.cvPath)} download>Download my CV (PDF)</a></p>
      </section>
    </main>
  );
}
