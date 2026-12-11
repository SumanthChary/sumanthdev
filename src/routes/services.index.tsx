import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/Pill";
import { LuffyPet } from "@/components/LuffyPet";
import {
  FaqList,
  PromiseGrid,
  SectionHead,
  ServiceCards,
  TrustBlock,
} from "@/components/services/ServicePage";
import { CALENDLY, SiteFooter, SiteNav, whatsappLink } from "@/components/SiteChrome";
import { services, type Service } from "@/data/services";
import { ClientSpotlight } from "@/components/biz/ClientSpotlight";
import { LeakQuiz } from "@/components/biz/LeakQuiz";
import { TalkToIt } from "@/components/biz/TalkToIt";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { SITE_URL } from "@/lib/site-url";

const TITLE = "Services: websites, AI chatbots, voice agents & systems · Sumanth Chary";
const DESCRIPTION =
  "Four fixed-price services for local businesses: high-converting websites, AI chatbots and WhatsApp, AI voice agents, and connected AI operating systems. Prices in USD and INR, 50/50 payment.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/services` },
      { property: "og:image", content: `${SITE_URL}/og-cover.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@SumanthChary07" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services by Sumanth Chary",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/services/${s.slug}`,
            name: s.name,
          })),
        }),
      },
    ],
  }),
  component: ServicesIndex,
});

const ctaPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-background transition-colors duration-300 hover:bg-primary";
const ctaGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-background/60 px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary";

const faqs: [string, string][] = [
  [
    "Which one should I start with?",
    "If you have no site, or a site that doesn't get calls, start with the website. If you already have customers calling and some are slipping through, start with the chatbot or the voice agent. If you want the whole flow connected, that is the operating system. On a free call I'll tell you which one pays back fastest for you, even if it's the cheapest.",
  ],
  [
    "Why is there a launch price?",
    "These services are new, so the first three clients of each get a lower price in exchange for a fair chance to show what I can do. After that the standard price applies. It is written into your quote, so there is no surprise.",
  ],
  [
    "How does payment work?",
    "Half to start, half when it goes live. Monthly plans are month-to-month, so you can stop whenever the value stops being there.",
  ],
  [
    "What if I don't like it?",
    "Then you don't pay the second half. You also keep what has been built so far. The promise is simple: you only complete the project if you love it.",
  ],
  [
    "Can I see proof before I commit?",
    "Yes. Every claim on these pages links to something you can open: LegalDeep AI (built and sold), Galley Resume (live), a real client storefront and the code on GitHub. The demos on each page are labelled samples, not real client results.",
  ],
];

const monthly: Record<Service["slug"], string> = {
  websites: "None, one-time price",
  chatbots: "$149/mo (₹4,000/mo) at launch",
  "voice-agents": "$399/mo (₹8,000/mo) at launch",
  "operating-systems": "Optional upkeep $249-499/mo (₹6,000-12,000/mo)",
};

const rows: { label: string; get: (s: Service) => string }[] = [
  { label: "Best for", get: (s) => s.short },
  { label: "Launch price", get: (s) => `${s.from.usd} (${s.from.inr})` },
  { label: "Monthly cost", get: (s) => monthly[s.slug] },
  { label: "Timing", get: (s) => s.timing ?? "Agreed in your written quote" },
];

function ServicesIndex() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="relative overflow-hidden pb-[clamp(48px,7vw,88px)] pt-28 sm:pt-36">
          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <p className="animate-fade-rise mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
                Services · for local businesses
              </p>
              <h1
                className="animate-fade-rise mt-5 max-w-[14ch] text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[1.03]"
                style={{ animationDelay: "0.06s" }}
              >
                Never miss a customer <em className="italic text-primary">again.</em>
              </h1>
              <p
                className="animate-fade-rise mt-6 max-w-[56ch] text-[clamp(1rem,1.5vw,1.14rem)] leading-[1.65] text-brown"
                style={{ animationDelay: "0.12s" }}
              >
                Four things I build for businesses that live on the phone: a site that makes it
                ring, a chatbot and an AI receptionist that answer it, and one system that ties it
                all together. Fixed prices, in dollars and rupees, written down before we start.
              </p>
              <div
                className="animate-fade-rise mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "0.18s" }}
              >
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={ctaPrimary}>
                  Book a free 30-min call <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={whatsappLink(
                    "Hi Sumanth, I'd like to know which service fits my business.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaGhost}
                >
                  Ask on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="animate-fade-rise min-w-0" style={{ animationDelay: "0.24s" }}>
              <p className="m-0 mb-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
                Not sure which one? Three taps.
              </p>
              <LeakQuiz />
            </div>
          </div>
        </section>

        <section className="border-t border-border-strong py-[clamp(48px,7vw,88px)]">
          <div className="wrap">
            <Reveal>
              <SectionHead label="The four services">
                Pick the one that <Pill emoji="📞">fixes your leak</Pill>
              </SectionHead>
            </Reveal>
            <ServiceCards list={services} />
          </div>
        </section>

        <section className="border-t border-border-strong py-[clamp(48px,7vw,88px)]">
          <div className="wrap">
            <Reveal>
              <SectionHead label="Side by side">
                Prices, <em className="italic text-primary">no decoding.</em>
              </SectionHead>
            </Reveal>
            <div className="overflow-x-auto rounded-2xl border border-border-strong bg-card/60">
              <table className="w-full min-w-[760px] border-collapse text-left text-[0.9rem]">
                <thead>
                  <tr className="border-b border-border-strong">
                    <th className="p-4 font-mono text-[0.6rem] font-normal uppercase tracking-[0.12em] text-brown-soft" />
                    {services.map((s) => (
                      <th key={s.slug} className="p-4 align-top">
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="font-serif text-[1.25rem] font-normal leading-tight hover:text-primary"
                        >
                          {s.emoji} {s.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="border-t border-border align-top">
                      <th className="p-4 font-mono text-[0.6rem] font-normal uppercase tracking-[0.12em] text-brown-soft">
                        {r.label}
                      </th>
                      {services.map((s) => (
                        <td key={s.slug} className="p-4 leading-snug text-brown">
                          {r.get(s)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="m-0 mt-3 text-[0.78rem] text-brown-soft">
              Launch prices are for the first 3 clients of each service. Standard prices are on each
              page.
            </p>
          </div>
        </section>

        <TalkToIt label="Try two of them yourself" />

        <ClientSpotlight />

        <TrustBlock />

        <section className="border-t border-border-strong py-[clamp(48px,7vw,88px)]">
          <div className="wrap">
            <Reveal>
              <SectionHead label="Why it's safe to say yes">
                Built so you can't get <em className="italic text-primary">burned.</em>
              </SectionHead>
            </Reveal>
            <PromiseGrid />
          </div>
        </section>

        <section className="border-t border-border-strong py-[clamp(48px,7vw,88px)]">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <Reveal>
              <SectionHead label="Questions">
                Asked before, <em className="italic text-primary">answered.</em>
              </SectionHead>
            </Reveal>
            <Reveal delay={80}>
              <FaqList faqs={faqs} />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileCtaBar message="Hi Sumanth, I'm looking at your services. Can we talk?" />
      <LuffyPet />
    </>
  );
}
