import { asset, site } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {site.name} · {site.location}</span>
        <span>
          {site.socials.map((s, i) => (
            <span key={s.href}>{i > 0 && ' · '}<a href={s.href} rel="me noopener" target="_blank">{s.label}</a></span>
          ))}
          {' · '}<a href={asset(site.cvPath)} download>CV (PDF)</a>
        </span>
      </div>
    </footer>
  );
}
