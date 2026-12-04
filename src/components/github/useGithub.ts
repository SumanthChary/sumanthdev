import { useQuery } from "@tanstack/react-query";
import { githubSnapshot } from "@/data/github-snapshot";
import type { GithubData } from "@/lib/github";

/** Snapshot first (so the server render and first paint are instant), then live data from /api/github. */
export function useGithub(): GithubData {
  const { data } = useQuery({
    queryKey: ["github"],
    queryFn: async (): Promise<GithubData | null> => {
      const res = await fetch("/api/github");
      if (!res.ok) return null;
      const json = (await res.json()) as GithubData | null;
      return json && (json.days.length || json.repos.length) ? json : null;
    },
    staleTime: 60 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
  if (!data) return githubSnapshot;
  // fill any part GitHub didn't return from the snapshot, never show an empty section
  return {
    ...data,
    repos: data.repos.length ? data.repos : githubSnapshot.repos,
    days: data.days.length ? data.days : githubSnapshot.days,
    total: data.days.length ? data.total : githubSnapshot.total,
  };
}
