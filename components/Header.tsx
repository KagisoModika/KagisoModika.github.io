import Link from 'next/link';
import { asset, site } from '@/lib/content';

export default function Header() {
  return (
    <header className="wrap header">
      <Link href="/" className="logo" aria-label="Kagiso Modika, home">Kagiso<span className="accent">.</span></Link>
      <nav className="nav" aria-label="Main">
        <Link href="/#about">About</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#work">Work</Link>
        <Link href="/#skills">Skills</Link>
        <Link href="/contact">Contact</Link>
        <a href={asset(site.cvPath)} className="pill" download><span className="dot" aria-hidden="true" />CV (PDF)</a>
      </nav>
    </header>
  );
}
