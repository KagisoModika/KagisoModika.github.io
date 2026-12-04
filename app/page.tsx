import Link from 'next/link';
import { asset, isPublished, site, hero, stats, about, jobs, projects, skills, slides, clients, earlierClients } from '@/lib/content';
import { getContributions } from '@/lib/github';
import Experience from '@/components/Experience';
import { titleCase } from '@/lib/title';
import Slider from '@/components/Slider';

export const dynamic = 'force-static';

const ghColors = ['#1a201f', 'rgba(94,242,196,.3)', 'rgba(94,242,196,.6)', 'var(--accent)'];

export default async function Home() {
  const gh = await getContributions();
  const statList = stats.map((s) => (s.l.startsWith('GitHub') ? { ...s, n: String(gh.total) } : s));

  return (
    <main>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-top">
          <div style={{ maxWidth: 440 }}>
            <p className="eyebrow accent" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span style={{ width: 8, height: 8, background: 'var(--accent)' }} aria-hidden="true" />{hero.eyebrow}
            </p>
            <h1 id="hero-title" className="display">
              {hero.headline[0]} <span style={{ color: '#4b5553' }}>{hero.headline[1]}</span> <span className="accent">{hero.headline[2]}</span>
            </h1>
          </div>
          <div className="hero-intro">
            <p>{hero.intro}</p>
            <Link href="#work" className="round-cta">See my<br />work ↓</Link>
          </div>
        </div>
        <div className="portrait">
          <img src={asset('/images/kagiso-portrait.png')} alt="Kagiso Modika" width={768} height={801} fetchPriority="high" />
          <div className="portrait-tint" aria-hidden="true" style={{ WebkitMaskImage: `url(${asset('/images/kagiso-portrait.png')})`, maskImage: `url(${asset('/images/kagiso-portrait.png')})` }} />
        </div>
        <p className="display hero-name" aria-hidden="true">Kagiso Modika</p>
      </section>

      <section className="stats" aria-label="Highlights">
        <div className="wrap stats-grid">
          {statList.map((s) => (
            <div className="stat" key={s.l}>
              <div className="stat-n" style={s.highlight ? { color: 'var(--accent)' } : undefined}>{s.n}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap">
        <section id="about" className="section about">
          <div className="about-copy">
            <h2 className="display h-section">About <span className="accent">Me</span></h2>
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="card gh">
            <p style={{ marginBottom: 14, fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>
              <a href={`https://github.com/${site.github.user}`} target="_blank" rel="me noopener">GitHub · @{site.github.user}</a>
            </p>
            <div className="gh-grid" role="img" aria-label={`${gh.total} GitHub contributions in the last year`}>
              {gh.levels.map((l, k) => <span key={k} style={{ background: ghColors[l] }} />)}
            </div>
            <p className="display accent" style={{ marginTop: 14, fontSize: 34 }}>{gh.total}</p>
            <p style={{ fontSize: 13 }}>contributions in the last year · {gh.repos} repos</p>
          </div>
        </section>

        <section id="experience" className="section">
          <h2 className="display h-section">Where I&apos;ve <span className="accent">Worked</span></h2>
          <Experience jobs={jobs} />
        </section>

        <section id="work" className="section">
          <div className="work-head">
            <h2 className="display h-section">Selected<br /><span className="accent">Work</span></h2>
            <p style={{ maxWidth: 360 }}>Each project has its own page: the problem, what I decided, what I built and what changed.</p>
          </div>
          {[...projects.filter((x) => !x.client), null, ...projects.filter((x) => x.client)].map((p) => p === null ? (
            <h3 key="clients" className="eyebrow accent" style={{ padding: '56px 0 8px', borderTop: '1px solid var(--line)' }}>Client projects</h3>
          ) : (
            <article className="project" key={p.slug}>
              <div className="project-no">{p.no}</div>
              <div className="project-body">
                <p className="eyebrow">{p.kind}</p>
                <h3 className="display">{p.title}</h3>
                <p className="lead">{p.summary}</p>
                {p.did.map((d) => <p key={d} className="bar-point">{d}</p>)}
                <p className="stack-line">{p.stack.join(' · ')}</p>
                {isPublished(p)
                  ? <Link className="link-arrow" href={`/work/${p.slug}`}>View project <span aria-hidden="true">→</span></Link>
                  : <p className="stack-line">Project page coming soon</p>}
              </div>
              {p.image && isPublished(p) ? (
                <Link className="project-media" href={`/work/${p.slug}`} aria-label={`View the ${p.title} project`}><img src={asset(p.image.src)} alt={p.image.alt} width={p.image.w} height={p.image.h} loading="lazy" /></Link>
              ) : (
                <div className="project-media" aria-hidden={!p.image}>
                  {p.image ? <img src={asset(p.image.src)} alt={p.image.alt} width={p.image.w} height={p.image.h} loading="lazy" /> : `[ ${p.title} screenshots coming ]`}
                  {p.image?.badge && <span className="media-badge">{p.image.badge}</span>}
                </div>
              )}
            </article>
          ))}
          <div className="client-grid" style={{ marginTop: 8 }}>
            {[...clients, ...earlierClients].slice(0, 6).map((c) => (
              <a className="client-card" key={c.slug} href={asset(`/work/clients/#${c.slug}`)}>
                <img src={asset(c.images[0].src)} alt={c.images[0].alt} width={c.images[0].w} height={c.images[0].h} loading="lazy" />
                <span className="client-meta"><span className="eyebrow">{c.year} · {c.industry}</span><strong>{c.name}</strong></span>
              </a>
            ))}
          </div>
          <Link className="link-arrow" href="/work/clients" style={{ marginTop: 32 }}>All {clients.length + earlierClients.length + 1} client projects <span aria-hidden="true">→</span></Link>
        </section>

        <section id="skills" className="section">
          <h2 className="display h-section">The <span className="accent">Stack</span></h2>
          {skills.map((s) => (
            <div className="stack-row" key={s.t}>
              <h3 className="display">{titleCase(s.t)}</h3>
              <p>{s.items.join(', ')}.</p>
            </div>
          ))}
        </section>

        <Slider slides={slides} />

        <section className="cta">
          <h2 className="display">Let&apos;s <span className="accent">Talk.</span></h2>
          <div className="row-center">
            <Link href="/contact" className="btn btn-accent">Start a conversation</Link>
            <a href={asset(site.cvPath)} className="btn btn-line" download>Download CV (PDF)</a>
          </div>
        </section>
      </div>
    </main>
  );
}
