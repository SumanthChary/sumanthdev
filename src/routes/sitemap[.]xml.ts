import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { BUILD_DATE, SITE_URL } from "@/lib/site-url";

/** GET /sitemap.xml, generated from the routes and projects so new case studies are never missed. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = [
          { loc: `${SITE_URL}/`, priority: "1.0", freq: "weekly" },
          { loc: `${SITE_URL}/services`, priority: "0.9", freq: "monthly" },
          { loc: `${SITE_URL}/demos`, priority: "0.8", freq: "monthly" },
          { loc: `${SITE_URL}/about`, priority: "0.7", freq: "monthly" },
          ...services.map((s) => ({
            loc: `${SITE_URL}/services/${s.slug}`,
            priority: "0.9",
            freq: "monthly",
          })),
          ...projects.map((p) => ({
            loc: `${SITE_URL}/work/${p.slug}`,
            priority: "0.8",
            freq: "monthly",
          })),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
        return new Response(body, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
