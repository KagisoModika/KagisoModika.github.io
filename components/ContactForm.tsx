'use client';
import { useState } from 'react';

type State = 'idle' | 'sending' | 'sent' | 'error';

// Web3Forms access keys are designed to be public; messages go to the inbox the key was created with.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const questions = [
  { id: 'name', label: "What's your name?", placeholder: 'Thandi Nkosi *', type: 'text', required: true, auto: 'name' },
  { id: 'email', label: "What's your email?", placeholder: 'thandi@company.co.za *', type: 'email', required: true, auto: 'email' },
  { id: 'company', label: "What's the name of your organisation?", placeholder: 'Company or team', type: 'text', required: false, auto: 'organization' }
];

export default function ContactForm({ linkedin }: { linkedin?: string }) {
  const [state, setState] = useState<State>('idle');
  const [err, setErr] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    setErr('');
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    try {
      if (data.website) { setState('sent'); return; } // honeypot
      if (!ACCESS_KEY) throw new Error('The form is not connected yet.');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${data.topic || 'New message'} — ${data.name}`,
          from_name: 'kagisomodika.github.io',
          name: data.name, email: data.email, organisation: data.company || '—', topic: data.topic, message: data.message,
          botcheck: ''
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error('Your message could not be sent.');
      setState('sent');
      form.reset();
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Something went wrong.');
      setState('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      {questions.map((q, i) => (
        <div className="q" key={q.id}>
          <span className="q-no">{String(i + 1).padStart(2, '0')}</span>
          <div className="q-body">
            <label htmlFor={q.id}>{q.label}</label>
            <input id={q.id} name={q.id} type={q.type} placeholder={q.placeholder} required={q.required} autoComplete={q.auto} maxLength={200} />
          </div>
        </div>
      ))}
      <div className="q">
        <span className="q-no">04</span>
        <div className="q-body">
          <label htmlFor="topic">What are you reaching out about?</label>
          <select id="topic" name="topic" defaultValue="A role or job opportunity">
            <option>A role or job opportunity</option>
            <option>A website or redesign</option>
            <option>A web app or business system</option>
            <option>SEO, AEO or AI visibility</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div className="q">
        <span className="q-no">05</span>
        <div className="q-body">
          <label htmlFor="message">Your message</label>
          <textarea id="message" name="message" placeholder="Hi Kagiso, I'd like to talk about… *" required maxLength={5000} />
        </div>
      </div>
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="send-row">
        <button className="send-btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send it!'}</button>
      </div>
      <p className={`form-note ${state === 'sent' ? 'ok' : state === 'error' ? 'err' : ''}`} role="status" aria-live="polite">
        {state === 'sent' && "Thanks, your message is in. I'll reply within two working days."}
        {state === 'error' && <>{err} You can also message me on <a href={linkedin} target="_blank" rel="noopener">LinkedIn</a>.</>}
      </p>
    </form>
  );
}
