/**
 * The one public address of the site. Every canonical tag, share image, sitemap entry and
 * structured-data URL is built from it, so search engines see exactly one site.
 *
 * Set VITE_SITE_URL in Vercel (e.g. https://sumanthdev.me) once that domain's DNS points at
 * Vercel; until then the working Vercel address is used.
 */
export const SITE_URL: string =
  ((import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "").trim().replace(/\/+$/, "") ||
  "https://sumanthchary.vercel.app";

export const BUILD_DATE = new Date().toISOString().slice(0, 10);
