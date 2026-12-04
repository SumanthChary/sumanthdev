/**
 * Live GitHub data for the portfolio: every public repo and the contribution calendar.
 * Pure parsing lives here so it can be tested; fetching happens only on the server (/api/github),
 * and the edge caches the result so visitors never touch GitHub's rate limit.
 */
export const GITHUB_USER = "SumanthChary";

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  topics: string[];
};

export type Day = { date: string; count: number; level: number };

export type GithubData = {
  repos: Repo[];
  days: Day[];
  /** GitHub's own "N contributions in the last year" when available */
  total: number | null;
  fetchedAt: string;
  live: boolean;
};

type ApiRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  private?: boolean;
  topics?: string[];
};

export function mapRepos(api: ApiRepo[]): Repo[] {
  return api
    .filter((r) => !r.private)
    .map((r) => ({
      name: r.name,
      description: r.description?.trim() || null,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
      url: r.html_url,
      homepage: r.homepage?.trim() || null,
      fork: r.fork,
      archived: r.archived,
      topics: r.topics ?? [],
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

const levelFromCount = (n: number) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 4 ? 2 : n <= 7 ? 3 : 4);

/**
 * Parses github.com/users/<user>/contributions. Supports the current markup
 * (<td data-date data-level id> + <tool-tip for=id>"N contributions on …") and the older
 * one (<rect data-date data-count data-level>). Returns null if nothing usable is found.
 */
export function parseContributions(html: string): { days: Day[]; total: number | null } | null {
  const countsById = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const text = m[2]!.trim();
    const n = /^No contributions?/i.test(text)
      ? 0
      : Number(/^([\d,]+)\s+contributions?/i.exec(text)?.[1]?.replace(/,/g, ""));
    if (Number.isFinite(n)) countsById.set(m[1]!, n);
  }

  const days: Day[] = [];
  for (const m of html.matchAll(/<(?:td|rect)\b([^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*)>/g)) {
    const attrs = m[1]!;
    const date = m[2]!;
    const level = Number(/\bdata-level="(\d)"/.exec(attrs)?.[1] ?? NaN);
    const id = /\bid="([^"]+)"/.exec(attrs)?.[1];
    const dataCount = /\bdata-count="(\d+)"/.exec(attrs)?.[1];
    let count = dataCount !== undefined ? Number(dataCount) : id ? countsById.get(id) : undefined;
    if (count === undefined) count = Number.isFinite(level) && level > 0 ? level : 0; // level-only fallback
    days.push({ date, count, level: Number.isFinite(level) ? level : levelFromCount(count) });
  }
  if (days.length < 7) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));
  const dedup = days.filter((d, i) => i === 0 || d.date !== days[i - 1]!.date);

  const totalMatch = /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i.exec(
    html.replace(/\s+/g, " "),
  );
  const total = totalMatch ? Number(totalMatch[1]!.replace(/,/g, "")) : null;
  return { days: dedup, total };
}

export type GithubStats = {
  total: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  busiest: Day | null;
  publicRepos: number;
  languages: { name: string; count: number }[];
  lastPush: string | null;
};

export function computeStats(data: Pick<GithubData, "days" | "repos" | "total">): GithubStats {
  const { days, repos } = data;
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // current streak: count back from the last day; today with zero yet doesn't break it
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i]!.count > 0) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  const busiest = days.reduce<Day | null>((b, d) => (!b || d.count > b.count ? d : b), null);
  const langs = new Map<string, number>();
  for (const r of repos) if (r.language) langs.set(r.language, (langs.get(r.language) ?? 0) + 1);
  return {
    total: data.total ?? days.reduce((s, d) => s + d.count, 0),
    activeDays: days.filter((d) => d.count > 0).length,
    currentStreak: current,
    longestStreak: longest,
    busiest: busiest && busiest.count > 0 ? busiest : null,
    publicRepos: repos.length,
    languages: [...langs.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    lastPush: repos[0]?.pushedAt ?? null,
  };
}
