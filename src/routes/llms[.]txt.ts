import { createFileRoute } from "@tanstack/react-router";
import { llmsTxt } from "@/lib/llms";

/** GET /llms.txt: a plain-text brief for AI assistants and AI search. */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsTxt, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
