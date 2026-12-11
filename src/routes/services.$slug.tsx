import { createFileRoute, notFound } from "@tanstack/react-router";
import { LuffyPet } from "@/components/LuffyPet";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { ServicePage } from "@/components/services/ServicePage";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import { getService } from "@/data/services";
import { SITE_URL } from "@/lib/site-url";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ params, loaderData }) => {
    const url = `${SITE_URL}/services/${params.slug}`;
    const title = loaderData
      ? `${loaderData.seoTitle} · Sumanth Chary`
      : "Services · Sumanth Chary";
    const description = loaderData?.seoDescription ?? "Services by Sumanth Chary.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "Sumanth Chary" },
        { property: "og:image", content: `${SITE_URL}/og-cover.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@SumanthChary07" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: loaderData
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Service",
                    name: loaderData.name,
                    description,
                    url,
                    serviceType: loaderData.name,
                    provider: {
                      "@type": "Person",
                      "@id": `${SITE_URL}/#person`,
                      name: "Sumanth Chary",
                      url: `${SITE_URL}/`,
                    },
                    areaServed: "Worldwide",
                  },
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Services",
                        item: `${SITE_URL}/services`,
                      },
                      { "@type": "ListItem", position: 3, name: loaderData.name, item: url },
                    ],
                  },
                  {
                    "@type": "FAQPage",
                    mainEntity: loaderData.faqs.map(([q, a]) => ({
                      "@type": "Question",
                      name: q,
                      acceptedAnswer: { "@type": "Answer", text: a },
                    })),
                  },
                ],
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <main className="wrap grid min-h-[60vh] place-items-center py-32 text-center">
      <p className="font-serif text-3xl">That service doesn't exist.</p>
    </main>
  ),
  component: ServiceRoute,
});

function ServiceRoute() {
  const service = Route.useLoaderData();
  return (
    <>
      <SiteNav />
      <main id="main">
        <ServicePage s={service} />
      </main>
      <SiteFooter />
      <MobileCtaBar message={`Hi Sumanth, I'm interested in ${service.name}. Can we talk?`} />
      <LuffyPet />
    </>
  );
}
