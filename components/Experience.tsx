'use client';
import { useRef, useState } from 'react';
import type { Job } from '@/lib/content';
import { titleCase } from '@/lib/title';

export default function Experience({ jobs }: { jobs: Job[] }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = jobs[i];
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + jobs.length) % jobs.length;
    setI(n);
    refs.current[n]?.focus();
  };
  return (
    <div className="exp">
      <div className="tabs" role="tablist" aria-label="Employers" aria-orientation="vertical" onKeyDown={onKey}>
        {jobs.map((j, k) => (
          <button key={j.tab} ref={(el) => { refs.current[k] = el; }} role="tab" id={`tab-${k}`} aria-controls="exp-panel"
            aria-selected={k === i} tabIndex={k === i ? 0 : -1} className="tab" onClick={() => setI(k)}>
            {j.tab}
          </button>
        ))}
      </div>
      <div className="exp-panel" role="tabpanel" id="exp-panel" aria-labelledby={`tab-${i}`}>
        <h3 className="display">{titleCase(job.role)} <span className="accent">@ {job.company}</span></h3>
        <p style={{ margin: '8px 0 24px', fontSize: 13, color: '#8a9491' }}>{job.dates} · {job.place}</p>
        {job.points.map((p) => <p key={p} className="tick">{p}</p>)}
      </div>
    </div>
  );
}
