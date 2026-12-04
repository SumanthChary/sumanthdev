import { createFileRoute, Link } from "@tanstack/react-router";
import { PricingSection } from "@/components/PricingSection";
import { ContactSection, SiteFooter, SiteNav } from "@/components/SiteChrome";
import { LuffyPet } from "@/components/LuffyPet";
import { getVisitorCountry } from "@/lib/country.functions";
import { SITE_URL } from "@/lib/site-url";
import { offers } from "@/data/site";
import { startingAmount } from "@/lib/currency";

const SITE = SITE_URL;
const TITLE = "Websites & AI receptionists for local businesses · Sumanth Chary";
const DESCRIPTION =
  "Fixed-price websites, an AI phone receptionist, missed-call text back and Google review automation for local businesses. Free Leak Report first, month-to-month.";

export const Route = createFileRoute("/services")({
  loader: () => getVisitorCountry(),
  staleTime: Infinity,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}/services` },
      { property: "og:image", content: `${SITE}/og-cover.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@SumanthChary07" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
    ],
    links: [{ rel: "canonical", href: `${SITE}/services` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Sumanth Chary · websites and AI front desks for local businesses",
          url: `${SITE}/services`,
          description: DESCRIPTION,
          areaServed: ["US", "IN", "GB", "AE"],
          provider: { "@type": "Person", "@id": `${SITE}/#person`, name: "Sumanth Chary" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Fixed-price services",
            itemListElement: offers.map((o) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: o.name, description: o.tagline },
              priceSpecification: (["USD", "INR"] as const)
                .filter((cur) => startingAmount(o, cur) > 0)
                .map((cur) => ({
                  "@type": "PriceSpecification",
                  minPrice: startingAmount(o, cur),
                  priceCurrency: cur,
                })),
            })),
          },
        }),
      },
    ],
  }),
  component: Services,
});

function Services() {
  const { country } = Route.useLoaderData();
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="relative overflow-hidden pb-4 pt-32 sm:pt-40">
          <div
            className="hero-aurora pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />
          <div className="wrap relative">
            <p className="animate-fade-rise mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Services · for local businesses
            </p>
            <h1
              className="animate-fade-rise mt-5 max-w-[16ch] text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.05]"
              style={{ animationDelay: "0.08s" }}
            >
              Never miss a customer <em className="italic text-primary">again.</em>
            </h1>
            <p
              className="animate-fade-rise mt-6 max-w-[52ch] text-[clamp(1rem,1.5vw,1.12rem)] leading-[1.65] text-brown"
              style={{ animationDelay: "0.16s" }}
            >
              A website that brings calls. Missed calls answered by text within a minute. Happy
              customers asked for reviews, old ones invited back. Built by the person behind{" "}
              <Link
                to="/"
                className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary"
              >
                these products
              </Link>
              , priced before we start.
            </p>
          </div>
        </section>
        <PricingSection country={country} />
        <ContactSection />
      </main>
      <SiteFooter />
      <LuffyPet />
    </>
  );
}
