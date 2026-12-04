import { createFileRoute } from "@tanstack/react-router";
import { fetchGithub } from "@/lib/github.server";

/** GET /api/github — live repos + contribution calendar, cached at the edge for an hour. */
export const Route = createFileRoute("/api/github")({
  server: {
    handlers: {
      GET: async () => {
        const data = await fetchGithub();
        return new Response(JSON.stringify(data), {
          status: data ? 200 : 503,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": !data
              ? "no-store"
              : data.repos.length && data.days.length
                ? "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
                : "public, max-age=60, s-maxage=120",
          },
        });
      },
    },
  },
});
