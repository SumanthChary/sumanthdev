import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

/**
 * The visitor's country, read from the CDN's geo header on the server — so the page is already
 * rendered in the right currency on first paint. Vercel sets `x-vercel-ip-country`, Cloudflare
 * (Lovable's preview host) sets `cf-ipcountry`. Both are ISO-3166 alpha-2 codes; anything else
 * (missing, "XX", "T1" = Tor) is treated as unknown.
 */
export const getVisitorCountry = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ country: string | null }> => {
    const raw = getRequestHeader("x-vercel-ip-country") ?? getRequestHeader("cf-ipcountry") ?? "";
    const code = raw.trim().toUpperCase();
    return { country: /^[A-Z]{2}$/.test(code) && code !== "XX" ? code : null };
  },
);
