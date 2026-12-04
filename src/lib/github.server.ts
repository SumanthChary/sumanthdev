import { GITHUB_USER, mapRepos, parseContributions, type GithubData } from "./github";

let cache: { at: number; ttl: number; data: GithubData } | null = null;
const FULL_TTL = 60 * 60 * 1000; // both parts fetched
const PARTIAL_TTL = 2 * 60 * 1000; // one part failed: try again soon

async function get(url: string, accept: string): Promise<Response | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: accept, "User-Agent": "sumanthdev-portfolio" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.warn(`[github] ${url} -> HTTP ${res.status}`);
    return res.ok ? res : null;
  } catch (e) {
    console.warn(`[github] ${url} failed: ${(e as Error).message}`);
    return null;
  }
}

/**
 * Fetches repos + contribution calendar. Never throws. A part that fails keeps its previous
 * value (or stays empty, and the page fills it from the snapshot); partial results are only
 * cached briefly so one hiccup doesn't stick for an hour.
 */
export async function fetchGithub(): Promise<GithubData | null> {
  if (cache && Date.now() - cache.at < cache.ttl) return cache.data;
  const [reposRes, calRes] = await Promise.all([
    get(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`,
      "application/vnd.github+json",
    ),
    get(`https://github.com/users/${GITHUB_USER}/contributions`, "text/html"),
  ]);
  let repos: GithubData["repos"] | null = null;
  let cal: ReturnType<typeof parseContributions> = null;
  try {
    repos = reposRes ? mapRepos(await reposRes.json()) : null;
  } catch {
    repos = null;
  }
  try {
    cal = calRes ? parseContributions(await calRes.text()) : null;
  } catch {
    cal = null;
  }
  if (!repos && !cal) return cache?.data ?? null;

  const data: GithubData = {
    repos: repos ?? cache?.data.repos ?? [],
    days: cal?.days ?? cache?.data.days ?? [],
    total: cal?.total ?? cache?.data.total ?? null,
    fetchedAt: new Date().toISOString(),
    live: true,
  };
  cache = { at: Date.now(), ttl: repos && cal ? FULL_TTL : PARTIAL_TTL, data };
  return data;
}
