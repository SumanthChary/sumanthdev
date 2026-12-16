/**
 * The one public address of the site. Every canonical tag, share image, sitemap entry and
 * structured-data URL is built from it, so search engines see exactly one site.
 *
 * Set VITE_SITE_URL to override it (for example on a preview); otherwise the custom
 * domain is used.
 */
export const SITE_URL: string =
  ((import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "").trim().replace(/\/+$/, "") ||
  "https://sumanthchary.com";

export const BUILD_DATE = new Date().toISOString().slice(0, 10);
