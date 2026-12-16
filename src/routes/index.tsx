import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { MagneticLink } from "@/components/MagneticLink";
import { ContactSection, SiteFooter, SiteNav } from "@/components/SiteChrome";
import { projects } from "@/data/projects";
import { AVAILABILITY } from "@/data/site";
import { BuiltInPublic } from "@/components/github/BuiltInPublic";
import { GITHUB_URL } from "@/data/github";
import { SITE_URL } from "@/lib/site-url";
import { OpenSource } from "@/components/Shelves";
import face from "@/assets/media/sumanth-face.webp";
import { LuffyPet } from "@/components/LuffyPet";
import { PhoneWall } from "@/components/PhoneWall";
import { MoneyIcon, RocketIcon } from "@/components/HeroIcons";
import { Pill } from "@/components/Pill";
import { Hatch, PageFrame } from "@/components/PageFrame";
import { Highlights, LuffyBand, Skills, WorkShowcase } from "@/components/home/HomeSections";
import { MobileCtaBar } from "@/components/MobileCtaBar";

const SITE = SITE_URL;
const OG_IMAGE = `${SITE}/og-cover.jpg`;
const TITLE = "Sumanth Chary · Indie Hacker & AI Product Builder";
const DESCRIPTION =
  "Indie hacker and AI product builder. I design, build and ship AI products and MVPs end to end. Sold LegalDeep AI; Galley Resume is live and still being built.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Sumanth Chary, Sumanth Dev, sumanthdev, indie hacker, AI product builder, hire AI developer, AI MVP developer, AI agent developer, freelance AI developer, SaaS developer for hire, Claude skills, PostPro AI, Galley Resume, LegalDeep AI, AirWrite",
      },
      { name: "author", content: "Sumanth Chary" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:site_name", content: "Sumanth Chary" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Sumanth Chary · Indie Hacker & AI Product Builder" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@SumanthChary07" },
      { name: "twitter:creator", content: "@SumanthChary07" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${SITE}/#person`,
              name: "Sumanth Chary",
              url: `${SITE}/`,
              image: OG_IMAGE,
              email: "mailto:hello@sumanthchary.com",
              telephone: "+918125228079",
              alternateName: ["Sumanth Dev", "Sumanth"],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+918125228079",
                email: "hello@sumanthchary.com",
                contactType: "business enquiries",
                areaServed: "IN",
                availableLanguage: ["English", "Telugu", "Hindi"],
              },
              jobTitle: "Indie hacker & AI product builder",
              description: DESCRIPTION,
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
              worksFor: { "@type": "Organization", name: "Independent" },
              homeLocation: { "@type": "Place", name: "India" },
              knowsAbout: [
                "AI product development",
                "MVP development",
                "AI agents and automations",
                "Claude skills",
                "UI/UX design",
                "Full-stack web development",
                "SaaS",
                "Hand tracking and computer vision (MediaPipe)",
                "three.js and WebGL",
                "Shopify storefronts",
                "SEO",
              ],
              sameAs: [
                "https://x.com/SumanthChary07",
                "https://www.instagram.com/sumanth.devv/",
                "https://www.linkedin.com/in/sumanthchary",
                GITHUB_URL,
                "https://peerlist.io/sumanthdev",
              ],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE}/#website`,
              url: `${SITE}/`,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: "en",
              publisher: { "@id": `${SITE}/#person` },
            },
            {
              "@type": "ItemList",
              "@id": `${SITE}/#work`,
              name: "Selected work by Sumanth Chary",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: `${SITE}/work/${p.slug}`,
              })),
            },
            {
              "@type": "ProfilePage",
              "@id": `${SITE}/#profilepage`,
              url: `${SITE}/`,
              name: TITLE,
              about: { "@id": `${SITE}/#person` },
              isPartOf: { "@id": `${SITE}/#website` },
              primaryImageOfPage: OG_IMAGE,
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

const heroWords = ["I", "build", "the"];
const heroWords2 = ["Then", "I", "make", "it"];

/** the cartoon face, used as a small friendly accent throughout */
function FaceBadge({ className }: { className?: string }) {
  return (
    <img
      src={face}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`select-none rounded-full border border-border bg-background object-cover ${className ?? ""}`}
    />
  );
}

function Home() {
  return (
    <>
      <PageFrame />
      <SiteNav />
      <main id="main">
        <Hero />
        <Hatch />
        <Highlights />
        <WorkShowcase />
        <Hatch />
        <OpenSource />
        <BuiltInPublic />
        <Skills />
        <LuffyBand />
        <ContactSection />
      </main>

      <SiteFooter />
      <MobileCtaBar />
      <LuffyPet />
    </>
  );
}

/** Live local time, tells a client in another timezone exactly when you're around. */
function IstClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ? `${time} IST now` : "IST"}</span>;
}

function Hero() {
  let i = 0;
  const word = (w: string, accent = false) => {
    const delay = 0.12 + i * 0.055;
    i += 1;
    return (
      <Fragment key={`${w}-${delay}`}>
        <span className="inline-block overflow-hidden align-top">
          <span
            className={`animate-word-rise inline-block${accent ? " italic text-primary" : ""}`}
            style={{ animationDelay: `${delay}s` }}
          >
            {w}
          </span>
        </span>{" "}
      </Fragment>
    );
  };

  const pill = (w: string, icon: React.ReactNode, tone: "warm" | "ink") => {
    const delay = 0.12 + i * 0.055;
    i += 1;
    return (
      <span
        key={w}
        className="animate-fade-rise inline-block align-baseline"
        style={{ animationDelay: `${delay}s` }}
      >
        <Pill icon={icon} tone={tone}>
          {w}
        </Pill>
      </span>
    );
  };

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* a still, soft warm light behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(620px circle at 50% 34%, oklch(0.618 0.203 34 / 0.1), transparent 62%)",
        }}
      />
      <div className="wrap relative text-left sm:text-center">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="animate-fade-rise mono-label m-0 flex items-center gap-2.5 text-left text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']"
            style={{ animationDelay: "0.05s" }}
          >
            Indie hacker · Designer · 19
          </h1>
          <div className="hidden items-center gap-2.5 sm:flex">
            <FaceBadge className="size-7 shrink-0" />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft">
              <IstClock />
            </span>
          </div>
        </div>

        <p
          className="animate-fade-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-brown sm:mx-auto sm:mt-10 sm:w-fit sm:rounded-full sm:border sm:border-border-strong sm:bg-card sm:py-2 sm:pl-2.5 sm:pr-5 sm:shadow-[var(--shadow-float)]"
          style={{ animationDelay: "0.1s" }}
        >
          {AVAILABILITY.open && (
            <span className="flex items-center gap-2 text-foreground">
              <span className="size-2 rounded-full bg-primary" />
              {AVAILABILITY.label}
            </span>
          )}
          <span className="text-brown-soft">
            {projects.length} shipped · {projects.filter((p) => p.live && p.liveUrl).length} live ·
            1 sold
          </span>
        </p>

        <p className="mx-auto mb-6 mt-6 max-w-[17ch] font-serif text-[clamp(2.6rem,7.4vw,5.6rem)] leading-[1.06] tracking-[-0.025em] text-foreground sm:mt-7 sm:max-w-none">
          {heroWords.map((w) => word(w))}
          {pill("product.", <RocketIcon />, "warm")}
          <br />
          {heroWords2.map((w) => word(w))}
          {pill("sell.", <MoneyIcon />, "ink")}
        </p>
        <p
          className="animate-fade-rise m-0 max-w-[48ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.65] text-brown sm:mx-auto"
          style={{ animationDelay: "0.5s" }}
        >
          I design, build and ship AI products end to end: the interface, the backend, payments and
          the first users.{" "}
          <strong className="font-medium text-foreground">
            I built LegalDeep AI and sold it in October 2026.
          </strong>{" "}
          Galley Resume is live and still being built. Open any project to see how it works.
        </p>
        <div
          className="animate-fade-rise mt-8 flex flex-wrap items-center gap-3 sm:justify-center"
          style={{ animationDelay: "0.62s" }}
        >
          <MagneticLink href="#contact" className="btn-shine">
            Say hello
          </MagneticLink>
          <a
            href="#work"
            className="tap-area inline-flex items-center rounded-full border border-border-strong px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            See all the work
          </a>
        </div>
        <p
          className="animate-fade-rise m-0 mt-5 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-brown-soft"
          style={{ animationDelay: "0.7s" }}
        >
          Real products · real code · real sale on the record
        </p>
        <a
          href="/demos#business"
          className="animate-fade-rise group mt-6 inline-flex items-center gap-3 rounded-full border border-primary/30 bg-gradient-to-r from-[oklch(0.975_0.025_70)] to-[oklch(0.95_0.045_55)] dark:from-[oklch(0.27_0.045_48)] dark:to-[oklch(0.22_0.03_45)] py-1.5 pl-1.5 pr-5 text-[0.92rem] text-foreground shadow-[var(--shadow-float)] transition-transform hover:-translate-y-0.5"
          style={{ animationDelay: "0.78s" }}
        >
          <span className="grid size-8 place-items-center rounded-full bg-background text-base">
            🏪
          </span>
          <span className="text-left">
            Own a business? <strong className="font-medium">See it working on yours</strong>
          </span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
            ↓
          </span>
        </a>
      </div>

      <Reveal delay={150} className="min-w-0">
        <PhoneWall />
      </Reveal>
    </section>
  );
}
