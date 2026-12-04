'use client';
import { useState } from 'react';
import { titleCase } from '@/lib/title';

type Slide = { tag: string; t: string; d: string };
const pad = (n: number) => String(n).padStart(2, '0');

export default function Slider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const s = slides[i];
  return (
    <section id="leadership" className="lead-box" aria-roledescription="carousel" aria-label="Leadership and ownership">
      <div className="lead-glow" aria-hidden="true" />
      <div className="slider-top">
        <h2 className="eyebrow accent">Leadership &amp; ownership</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--text-soft)' }} aria-live="polite">{pad(i + 1)} / {pad(n)}</span>
          <button type="button" className="circle-btn" aria-label="Previous" onClick={() => setI((i - 1 + n) % n)}>←</button>
          <button type="button" className="circle-btn next" aria-label="Next" onClick={() => setI((i + 1) % n)}>→</button>
        </div>
      </div>
      <div className="slide" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
        <div className="project-no" aria-hidden="true">{pad(i + 1)}</div>
        <div style={{ flex: '999 1 480px', minWidth: 0 }}>
          <p className="eyebrow">{s.tag}</p>
          <h3 className="display">{titleCase(s.t)}</h3>
          <p className="d">{s.d}</p>
        </div>
      </div>
      <div className="dots">
        {slides.map((x, k) => (
          <button key={x.t} type="button" aria-label={`Show: ${x.t}`} aria-current={k === i} onClick={() => setI(k)}><span /></button>
        ))}
      </div>
      {/* All slides stay in the HTML for search engines and AI crawlers. */}
      <ul className="skip" aria-hidden="true">{slides.map((x) => <li key={x.t}>{x.t}: {x.d}</li>)}</ul>
    </section>
  );
}
