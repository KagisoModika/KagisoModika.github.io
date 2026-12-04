import type { Metadata } from 'next';
import Link from 'next/link';
import { asset, clients, earlierClients, projects, site } from '@/lib/content';
import Figure from '@/components/Figure';
import { titleCase } from '@/lib/title';

export const metadata: Metadata = {
  title: 'Client projects',
  description: 'Websites, brands and systems Kagiso Modika has designed and built for South African businesses since 2018, through Briggi Tech.',
  alternates: { canonical: '/work/clients' },
  openGraph: { title: `Client projects — ${site.name}`, url: '/work/clients' }
};

export default function Clients() {
  const featured = projects.filter((p) => p.client && !p.draft && p.caseStudy);
  const schema = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Client projects',
    itemListElement: [...clients, ...earlierClients].map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: `${c.name} website`, url: c.url, dateCreated: c.year, creator: { '@id': `${site.url}/#person` } } }))
  };
  return (
    <main className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" style={{ fontSize: 13, paddingTop: 20 }}>
        <Link href="/">Home</Link> <span aria-hidden="true">/</span> <Link href="/#work">Work</Link> <span aria-hidden="true">/</span> <span>Client projects</span>
      </nav>
      <header className="cs-hero">
        <p className="eyebrow accent">Through Briggi Tech · 2018 — Present</p>
        <h1 className="display">Client <span className="accent">Projects</span></h1>
        <p className="cs-lede">Websites, brands and systems for South African businesses: practices, schools, engineers, consultants and depots. I usually do all of it, from the words and the brand to the build, SEO and hosting.</p>
      </header>

      {featured.map((p) => (
        <article className="project" key={p.slug}>
          <div className="project-no">{p.no}</div>
          <div className="project-body">
            <p className="eyebrow">{p.kind} · {p.period}</p>
            <h2 className="display" style={{ fontSize: 54, lineHeight: 1, margin: '8px 0 14px' }}>{p.title}</h2>
            <p className="lead">{p.summary}</p>
            <Link className="link-arrow" href={`/work/${p.slug}`}>View project <span aria-hidden="true">→</span></Link>
          </div>
          {p.image && <Link className="project-media" href={`/work/${p.slug}`} aria-label={`View the ${p.title} project`}><img src={asset(p.image.src)} alt={p.image.alt} width={p.image.w} height={p.image.h} /></Link>}
        </article>
      ))}

      {clients.map((c) => (
        <section className="cs-section" id={c.slug} key={c.slug}>
          <div style={{ flex: '0 1 360px' }}>
            <p className="eyebrow accent">{c.industry}</p>
            <h2 className="display" style={{ fontSize: 44, margin: '10px 0' }}>{titleCase(c.name)}</h2>
            <p style={{ fontSize: 13 }}>{c.year}{c.url && <> · <a href={c.url} target="_blank" rel="noopener">{c.url.replace(/^https?:\/\//, '')} ↗</a></>}</p>
          </div>
          <div className="body">
            <p>{c.summary}</p>
            <div style={{ marginTop: 16 }}>{c.did.map((d) => <p key={d} className="tick">{d}</p>)}</div>
            {c.result && <p style={{ marginTop: 8, color: 'var(--accent)' }}>{c.result}</p>}
            <p className="stack-line">{c.stack.join(' · ')}</p>
          </div>
          <div className="figs">{c.images.map((im) => <Figure key={im.src} img={im} />)}</div>
        </section>
      ))}

      <section style={{ padding: '100px 0 40px' }} aria-labelledby="earlier">
        <h2 id="earlier" className="display h-section">Earlier <span className="accent">Work</span></h2>
        <p style={{ maxWidth: 640, marginTop: -24, marginBottom: 40 }}>WordPress sites I designed, built and host, still live with a Briggi Tech credit in the footer.</p>
        <div className="client-grid">
          {earlierClients.map((c) => (
            <a className="client-card" id={c.slug} key={c.slug} href={c.url} target="_blank" rel="noopener">
              <img src={asset(c.images[0].src)} alt={c.images[0].alt} width={c.images[0].w} height={c.images[0].h} loading="lazy" />
              <span className="client-meta"><span className="eyebrow">{c.year} · {c.industry}</span><strong>{c.name}</strong><span>{c.summary}{c.result ? ` ${c.result}` : ''}</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="cta" style={{ borderTop: 'none' }}>
        <h2 className="display">Need a <span className="accent">Site?</span></h2>
        <div className="row-center"><Link href="/contact" className="btn btn-accent">Get in touch</Link></div>
      </section>
    </main>
  );
}
