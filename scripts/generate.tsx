// Builds public/kagiso-modika-cv.pdf and public/llms.txt from lib/content.ts.
// Runs automatically before `next build`, so the CV always matches the site.
// The public CV has no email or phone; private/kagiso-modika-cv-private.pdf adds them for direct applications.
import path from 'node:path';
import fs from 'node:fs';
import React from 'react';
import { Document, Page, Text, View, Link, Image, Font, StyleSheet, renderToFile } from '@react-pdf/renderer';
import { isPublished, site, about, jobs, projects, skills, slides, education, certifications, clients, earlierClients } from '../lib/content';

const root = process.cwd();
// Email and phone for the private CV live in private/contact.json (git-ignored, never published).
const contactFile = path.join(root, 'private/contact.json');
const contact: { email: string; phone: string } | null = fs.existsSync(contactFile) ? JSON.parse(fs.readFileSync(contactFile, 'utf8')) : null;
Font.register({ family: 'Anton', src: path.join(root, 'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff') });
Font.registerHyphenationCallback((w) => [w]);

const accent = '#0f9b76';
const ink = '#14181a';
const soft = '#4a5452';
const s = StyleSheet.create({
  page: { padding: 36, paddingBottom: 44, fontFamily: 'Helvetica', fontSize: 9.2, color: ink, lineHeight: 1.45 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 14 },
  photo: { width: 64, height: 64, borderRadius: 32, objectFit: 'cover' },
  name: { fontFamily: 'Anton', fontSize: 30, letterSpacing: 0.3, lineHeight: 1.15, marginBottom: 2 },
  role: { fontSize: 10.5, color: accent, marginTop: 4, fontFamily: 'Helvetica-Bold' },
  contact: { fontSize: 8.5, color: soft, marginTop: 4 },
  h: { fontFamily: 'Anton', fontSize: 13, color: ink, marginTop: 12, marginBottom: 5, paddingBottom: 3, borderBottomWidth: 1, borderBottomColor: '#d6dcdb' },
  p: { marginBottom: 5, color: soft },
  jobHead: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  jobTitle: { fontFamily: 'Helvetica-Bold', fontSize: 10 },
  meta: { fontSize: 8.5, color: soft },
  bullet: { flexDirection: 'row', marginTop: 2, paddingRight: 6 },
  dot: { width: 10, color: accent },
  btext: { flex: 1, color: soft },
  cols: { flexDirection: 'row', gap: 18 },
  col: { flex: 1 },
  skillRow: { marginBottom: 3, fontSize: 9 },
  bold: { fontFamily: 'Helvetica-Bold', color: ink },
  footer: { position: 'absolute', bottom: 22, left: 40, right: 40, fontSize: 7.5, color: '#8a9491', flexDirection: 'row', justifyContent: 'space-between' }
});

const Bullet = ({ children }: { children: string }) => (
  <View style={s.bullet} wrap={false}><Text style={s.dot}>›</Text><Text style={s.btext}>{children}</Text></View>
);

const summary = `${about[0]} ${about[1]}`;
const leadership = slides.filter((x) => /Leadership|Ownership|Turnaround/.test(x.tag));

const CV = ({ priv }: { priv: boolean }) => (
  <Document title={`${site.name} — CV`} author={site.name} subject="Curriculum vitae" keywords="web developer, WordPress, React, Next.js, Razor Pages, SEO, AEO">
    <Page size="A4" style={s.page}>
      <View style={s.head}>
        <Image style={s.photo} src={path.join(root, 'public/images/kagiso-portrait.png')} />
        <View>
          <Text style={s.name}>{site.name}</Text>
          <Text style={s.role}>Web Developer · Founder of Briggi Tech · Team Lead</Text>
          <Text style={s.contact}>
            {site.location} · <Link src={site.url}>{site.url.replace('https://', '')}</Link>
            {priv && contact ? <> · <Link src={`mailto:${contact.email}`}>{contact.email}</Link> · {contact.phone}</> : null}
          </Text>
          <Text style={s.contact}>{site.socials.map((x) => x.href.replace('https://', '').replace('www.', '')).join(' · ')}</Text>
        </View>
      </View>

      <Text style={s.h}>Profile</Text>
      <Text style={s.p}>{summary}</Text>

      <Text style={s.h}>Experience</Text>
      {jobs.map((j) => (
        <View key={j.tab} wrap={false} style={{ marginBottom: 4 }}>
          <View style={s.jobHead}>
            <Text style={s.jobTitle}>{j.role} · {j.company}</Text>
            <Text style={s.meta}>{j.dates}</Text>
          </View>
          <Text style={s.meta}>{j.place}</Text>
          {j.points.map((p) => <Bullet key={p}>{p}</Bullet>)}
        </View>
      ))}

      <Text style={s.h} break>Selected Projects</Text>
      {projects.filter((p) => !p.client).map((p) => (
        <View key={p.slug} wrap={false} style={{ marginBottom: 6 }}>
          <View style={s.jobHead}>
            <Text style={s.jobTitle}>{p.title}</Text>
            <Text style={s.meta}>{[p.role, p.period].filter(Boolean).join(' · ')}</Text>
          </View>
          <Text style={s.p}>{p.summary}</Text>
          {p.did.slice(0, 1).map((d) => <Bullet key={d}>{d}</Bullet>)}
          <Text style={[s.meta, { marginTop: 2 }]}>{p.stack.join(' · ')}{isPublished(p) ? `  ·  Case study: ${site.url.replace('https://', '')}/work/${p.slug}` : ''}</Text>
        </View>
      ))}

      <Text style={[s.p, { marginTop: 2 }]}><Text style={s.bold}>Client work (2018 — present): </Text>{[{ name: 'Gaz Man' }, ...clients, ...earlierClients].map((c) => c.name.replace(/ \(.*\)/, '')).join(', ')}. See {site.url.replace('https://', '')}/work/clients</Text>

      <Text style={s.h}>Leadership</Text>
      {leadership.map((l) => <Bullet key={l.t}>{`${l.t}. ${l.d}`}</Bullet>)}

      <View style={s.cols}>
        <View style={s.col}>
          <Text style={s.h}>Skills</Text>
          {skills.map((k) => (
            <Text key={k.t} style={s.skillRow}><Text style={s.bold}>{k.t}: </Text><Text style={{ color: soft }}>{k.items.join(', ')}</Text></Text>
          ))}
        </View>
        <View style={s.col}>
          <Text style={s.h}>Education</Text>
          {education.map((e) => (
            <View key={e.title} style={{ marginBottom: 5 }}>
              <Text style={s.bold}>{e.title}</Text>
              <Text style={s.meta}>{e.place} · {e.note}</Text>
            </View>
          ))}
          {certifications.length > 0 && (
            <>
              <Text style={s.h}>Certifications</Text>
              {certifications.map((c) => <Text key={c.title} style={s.p}>{c.title} · {c.issuer} · {c.year}</Text>)}
            </>
          )}
          <Text style={[s.meta, { marginTop: 10 }]}>References available on request.</Text>
        </View>
      </View>

      <View style={s.footer} fixed>
        <Text>{site.name} · CV generated from {site.url.replace('https://', '')} on {new Date().toISOString().slice(0, 10)}</Text>
        <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
      </View>
    </Page>
  </Document>
);

function llms() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} (also known as ${site.alias}) is based in ${site.location}. Contact: ${site.url}/contact`,
    '',
    '## Experience',
    ...jobs.map((j) => `- ${j.role}, ${j.company} (${j.dates}, ${j.place}): ${j.points.join(' ')}`),
    '',
    '## Projects',
    ...projects.map((p) => `- [${p.title}](${site.url}${isPublished(p) ? `/work/${p.slug}` : '/#work'}): ${p.summary} Stack: ${p.stack.join(', ')}.`),
    '',
    '## Client projects',
    ...[...clients, ...earlierClients].map((c) => `- ${c.name} (${c.industry}, ${c.year})${c.url ? ` ${c.url}` : ''}: ${c.summary}`),
    `- All client work: ${site.url}/work/clients`,
    '',
    '## Skills',
    ...skills.map((k) => `- ${k.t}: ${k.items.join(', ')}`),
    '',
    '## Leadership',
    ...slides.map((x) => `- ${x.t}: ${x.d}`),
    '',
    '## Links',
    `- [CV (PDF)](${site.url}${site.cvPath})`,
    `- [Contact](${site.url}/contact)`,
    ...site.socials.map((x) => `- [${x.label}](${x.href})`)
  ];
  return lines.join('\n') + '\n';
}

(async () => {
  fs.writeFileSync(path.join(root, 'public/llms.txt'), llms());
  await renderToFile(<CV priv={false} />, path.join(root, 'public/kagiso-modika-cv.pdf'));
  if (contact) await renderToFile(<CV priv />, path.join(root, 'private/kagiso-modika-cv-private.pdf'));
  console.log('Generated public CV, private CV (private/, not published) and llms.txt');
})();
