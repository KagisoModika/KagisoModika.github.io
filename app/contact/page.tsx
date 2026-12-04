import type { Metadata } from 'next';
import { asset, site } from '@/lib/content';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send Kagiso Modika a message about a role, a website, a system or a project.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact — Kagiso Modika', url: '/contact' }
};

export default function Contact() {
  return (
    <main className="wrap">
      <header className="contact-hero">
        <div className="avatar"><img src={asset('/images/kagiso-portrait.png')} alt="" /></div>
        <h1 className="display">Let&apos;s Start a <span className="accent">Project</span> Together</h1>
      </header>
      <div className="contact-grid">
        <ContactForm linkedin={site.socials.find((x) => x.label === 'LinkedIn')?.href} />
        <aside className="contact-side" aria-label="Other ways to connect">
          <h2>Socials</h2>
          <ul>
            {site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="me noopener">{s.label}</a></li>)}
          </ul>
          <h2>CV</h2>
          <ul><li><a href={asset(site.cvPath)} download>Download (PDF)</a></li></ul>
        </aside>
      </div>
    </main>
  );
}
