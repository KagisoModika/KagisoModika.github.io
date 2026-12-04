import { site } from './content';

export type Contrib = { total: number; repos: number; levels: number[]; live: boolean };

// Last 26 weeks as levels 0–3, ordered row by row (weekday) for a 26-column grid.
export async function getContributions(): Promise<Contrib> {
  const token = process.env.GITHUB_TOKEN;
  const fallback: Contrib = { total: site.github.fallbackContributions, repos: site.github.fallbackRepos, levels: Array(182).fill(0), live: false };
  if (!token) return fallback;
  const query = `query($login:String!){ user(login:$login){ repositories(ownerAffiliations:OWNER){ totalCount }
    contributionsCollection{ contributionCalendar{ totalContributions weeks{ contributionDays{ contributionCount } } } } } }`;
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: site.github.user } }),
      cache: 'force-cache'
    });
    if (!res.ok) return fallback;
    const json = await res.json();
    const user = json?.data?.user;
    const cal = user?.contributionsCollection?.contributionCalendar;
    if (!cal) return fallback;
    const weeks: number[][] = cal.weeks.slice(-26).map((w: { contributionDays: { contributionCount: number }[] }) => w.contributionDays.map((d) => d.contributionCount));
    const max = Math.max(1, ...weeks.flat());
    const level = (c: number) => (c === 0 ? 0 : c / max > 0.66 ? 3 : c / max > 0.33 ? 2 : 1);
    const levels: number[] = [];
    for (let day = 0; day < 7; day++) for (let wk = 0; wk < 26; wk++) levels.push(level(weeks[wk]?.[day] ?? 0));
    return { total: cal.totalContributions, repos: user.repositories.totalCount, levels, live: true };
  } catch {
    return fallback;
  }
}
