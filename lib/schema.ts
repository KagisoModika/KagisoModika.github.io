import { site, jobs, skills, education, projects, isPublished, type Project } from './content';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    alternateName: site.alias,
    url: site.url,
    image: `${site.url}/images/kagiso-portrait.png`,
    jobTitle: jobs[0].role,
    description: site.description,
    address: { '@type': 'PostalAddress', addressLocality: 'Midrand', addressRegion: 'Gauteng', addressCountry: 'ZA' },
    worksFor: [
      { '@type': 'Organization', name: 'Syspro' },
      { '@type': 'Organization', name: 'Briggi Tech', legalName: 'KASIG (Pty) Ltd', url: site.business.site, founder: { '@id': `${site.url}/#person` }, foundingDate: '2016' }
    ],
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.place })),
    knowsAbout: skills.flatMap((s) => s.items),
    sameAs: site.socials.map((s) => s.href)
  };
}

export function projectSchema(p: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${p.title} — case study`,
    url: `${site.url}/work/${p.slug}`,
    about: p.summary,
    creator: { '@id': `${site.url}/#person` },
    keywords: p.stack.join(', '),
    ...(p.image ? { image: `${site.url}${p.image.src}` } : {})
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: site.url,
    name: site.name,
    author: { '@id': `${site.url}/#person` },
    hasPart: projects.filter(isPublished).map((p) => ({ '@type': 'WebPage', url: `${site.url}/work/${p.slug}`, name: p.title }))
  };
}
