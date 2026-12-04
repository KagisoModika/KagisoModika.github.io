// Title Case for headings: capitalise main words, keep short joining words lower case,
// and leave words that already have capitals (Syspro, SEO, ZINFI, iPhone) alone.
const minor = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'of', 'off', 'on', 'or', 'over', 'per', 'the', 'to', 'up', 'via', 'vs', 'with']);

export function titleCase(s: string): string {
  const words = s.split(' ');
  let startOfPhrase = true;
  return words
    .map((w, i) => {
      const bare = w.replace(/^[^A-Za-z]+/, '');
      const lead = w.slice(0, w.length - bare.length);
      const isLast = i === words.length - 1;
      let out = w;
      if (bare && bare === bare.toLowerCase()) {
        const keepLower = minor.has(bare.replace(/[^a-z]/g, '')) && !startOfPhrase && !isLast;
        if (!keepLower) out = lead + bare.charAt(0).toUpperCase() + bare.slice(1).replace(/-([a-z])/g, (_m, c) => '-' + c.toUpperCase());
      }
      startOfPhrase = /[:—–]$/.test(w) || w === '—' || w === '–';
      return out;
    })
    .join(' ');
}
