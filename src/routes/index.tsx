import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState } from "react";
import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";
import { MagneticLink } from "@/components/MagneticLink";
import {
  CALENDLY,
  ContactSection,
  SiteFooter,
  SiteNav,
  WHATSAPP,
  whatsappLink,
} from "@/components/SiteChrome";
import { getProject, projects } from "@/data/projects";
import { AVAILABILITY } from "@/data/site";
import { BuiltInPublic } from "@/components/github/BuiltInPublic";
import { SmoothingDemo } from "@/components/SmoothingDemo";
import { GITHUB_URL } from "@/data/github";
import { SITE_URL } from "@/lib/site-url";
import { OpenSource, PlayShelf } from "@/components/Shelves";
import face from "@/assets/media/sumanth-face.webp";
import { LuffyPet } from "@/components/LuffyPet";
import { PhoneWall } from "@/components/PhoneWall";
import { Voices } from "@/components/Voices";
import { Pill } from "@/components/Pill";
import { Hatch, PageFrame } from "@/components/PageFrame";
import { FounderNote } from "@/components/FounderNote";
import { VoiceMatchDemo } from "@/components/playground/VoiceMatchDemo";
import { ClauseRiskDemo } from "@/components/playground/ClauseRiskDemo";
import { TryIt } from "@/components/biz/TryIt";
import { TalkToIt } from "@/components/biz/TalkToIt";
import { IntroVideo } from "@/components/IntroVideo";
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
              email: "mailto:sumanthcharyy@gmail.com",
              telephone: "+918125228079",
              alternateName: ["Sumanth Dev", "Sumanth"],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+918125228079",
                email: "sumanthcharyy@gmail.com",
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

function Dot({ live }: { live: boolean }) {
  return (
    <span
      className={
        live
          ? "size-[5px] shrink-0 rounded-full bg-primary"
          : "size-[5px] shrink-0 rounded-full border border-brown-soft"
      }
    />
  );
}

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
        <TryIt />
        <TalkToIt />
        <Hatch />
        <Receipts />
        <Work />
        <ClientWork />
        <Voices />
        <Hatch />
        <Playground />
        <OpenSource />
        <BuiltInPublic />
        <Hatch />
        <About />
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

  const pill = (w: string, emoji: string, tone: "warm" | "ink") => {
    const delay = 0.12 + i * 0.055;
    i += 1;
    return (
      <span
        key={w}
        className="animate-fade-rise inline-block align-baseline"
        style={{ animationDelay: `${delay}s` }}
      >
        <Pill emoji={emoji} tone={tone}>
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
          {pill("product.", "🚀", "warm")}
          <br />
          {heroWords2.map((w) => word(w))}
          {pill("sell.", "💸", "ink")}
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
          href="#try"
          className="animate-fade-rise group mt-6 inline-flex items-center gap-3 rounded-full border border-primary/30 bg-gradient-to-r from-[oklch(0.975_0.025_70)] to-[oklch(0.95_0.045_55)] py-1.5 pl-1.5 pr-5 text-[0.92rem] text-foreground shadow-[var(--shadow-float)] transition-transform hover:-translate-y-0.5"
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

/** Proof within the first scroll: every cell is something a visitor can open and check. */
function Receipts() {
  const items: {
    label: string;
    title: string;
    note: string;
    cta: string;
    href?: string | undefined;
    to?: string;
    live: boolean;
  }[] = [
    {
      label: "Live product",
      title: "Galley Resume",
      note: "A resume builder you can try free with no account. Live, and still being built.",
      cta: "galleyresume.com",
      href: getProject("galley-resume")?.liveUrl,
      live: true,
    },
    {
      label: "Live client store",
      title: "Sri Vastrika",
      note: "Custom storefront for a real label, taking real orders.",
      cta: "srivastrika.store",
      href: getProject("sri-vastrika")?.liveUrl,
      live: true,
    },
    {
      label: "Open source",
      title: "Open source",
      note: "Claude skills, browser games and experiments, all readable.",
      cta: "github.com/SumanthChary",
      href: GITHUB_URL,
      live: true,
    },
    {
      label: "Founded & sold",
      title: "LegalDeep AI",
      note: "Built from zero, sold in October 2026. The public posts are linked in the case study.",
      cta: "See the public record",
      to: "legaldeep-ai",
      live: false,
    },
  ];

  const linkClass =
    "mt-4 inline-block w-fit border-b border-border-strong pb-1 font-mono text-[0.66rem] uppercase tracking-[0.05em] text-foreground transition-colors group-hover:border-primary group-hover:text-primary";

  return (
    <section aria-label="Proof you can check" className="pb-0 pt-[clamp(36px,5vw,64px)]">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <p className="mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            Receipts
          </p>
          <p className="m-0 font-serif text-[1.25rem] italic text-brown">
            I'd rather be verified than believed.
          </p>
        </div>
        <ul className="m-0 grid list-none overflow-hidden rounded-[20px] border border-border-strong bg-card/50 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => {
            const inner = (
              <>
                <span className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brown-soft">
                    <Dot live={it.live} />
                    {it.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.9rem] text-brown-soft transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  >
                    ↗
                  </span>
                </span>
                <span className="mt-5 block font-serif text-[1.7rem] leading-none text-foreground">
                  {it.title}
                </span>
                <span className="mt-3 block flex-1 text-[0.9rem] leading-snug text-brown">
                  {it.note}
                </span>
                <span className="mt-6 block font-mono text-[0.64rem] uppercase tracking-[0.06em] text-foreground transition-colors group-hover:text-primary">
                  {it.cta}
                </span>
              </>
            );
            const cls =
              "group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-background/70";
            return (
              <li
                key={it.title}
                className="border-b border-border-strong last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                {it.to ? (
                  <Link
                    to="/work/$slug"
                    params={{ slug: it.to }}
                    hash="public-record"
                    className={cls}
                  >
                    {inner}
                  </Link>
                ) : (
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Work() {
  const [preview, setPreview] = useState<{
    tint: string;
    label: string;
    src: string | null;
  } | null>(null);

  const pos = useRef({ x: 0, y: 0 });
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const active = preview !== null;

  // The cursor-follow preview only animates while a row is hovered, and never on touch devices.
  useEffect(() => {
    if (!active || !window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14;
      pos.current.y += (target.current.y - pos.current.y) * 0.14;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  return (
    <section id="work" className="py-[clamp(80px,10vw,120px)]">
      <div className="wrap">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Selected work
            </p>
            <h2 className="mt-3.5 text-[clamp(2rem,4vw,3rem)]">Work</h2>
          </div>
          <p className="m-0 max-w-[34ch] text-[0.95rem] leading-relaxed text-brown">
            {projects.length} things I've built recently. Click a project to open its case study.
          </p>
        </Reveal>

        <Reveal className="border-t border-border-strong">
          {projects.map((p) => (
            <Link
              key={p.slug}
              to="/work/$slug"
              params={{ slug: p.slug }}
              onMouseEnter={(e) => {
                target.current = { x: e.clientX, y: e.clientY };
                pos.current = { x: e.clientX, y: e.clientY };
                setPreview({
                  tint: p.tint,
                  label: p.concept && !p.hero ? `${p.title} · concept` : p.title,
                  src: p.hero ?? p.concept?.src ?? null,
                });
              }}
              onMouseLeave={() => setPreview(null)}
              className="group grid grid-cols-[76px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-border py-5 transition-[padding-left] duration-500 ease-[var(--ease-out-soft)] hover:pl-3.5 md:grid-cols-[64px_88px_1fr_auto_auto] md:gap-x-5 md:py-6"
            >
              <span className="hidden font-mono text-[0.78rem] text-brown-soft md:block">
                {p.index}
              </span>
              <ImageFrame
                label={p.title}
                tint={p.tint}
                src={p.hero ?? p.concept?.src}
                alt={`${p.title} ${p.hero ? "preview" : "concept illustration"}`}
                concept={!p.hero && !!p.concept}
                compact
                className="h-14 w-[76px] max-w-full shrink-0 rounded-md md:h-16 md:w-[88px]"
              />
              <div className="min-w-0">
                <h3 className="mb-1 text-[clamp(1.2rem,5vw,2.1rem)] leading-tight transition-colors duration-300 group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="m-0 hidden max-w-[46ch] text-[0.87rem] leading-snug text-brown sm:block">
                  {p.description}
                </p>
              </div>
              <span className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.64rem] uppercase tracking-[0.06em] text-brown-soft md:col-span-1 md:col-auto md:whitespace-nowrap">
                {p.tag}
                <span className="flex items-center gap-2 text-brown md:hidden">
                  <span aria-hidden="true">·</span>
                  <Dot live={p.live} />
                  {p.status}
                </span>
              </span>
              <span className="hidden items-center gap-2 whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.05em] text-brown md:flex">
                <Dot live={p.live} />
                {p.status}
              </span>
              <span
                aria-hidden="true"
                className="col-start-2 -mt-1 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-primary md:hidden"
              >
                Read case study →
              </span>
            </Link>
          ))}
        </Reveal>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-[150px] w-[230px] overflow-hidden rounded-md bg-cover bg-top shadow-[var(--shadow-float)] transition-opacity duration-300 [@media(hover:hover)]:block ${
          preview ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: preview
            ? preview.src
              ? `url(${preview.src})`
              : `var(${preview.tint})`
            : undefined,
        }}
      >
        <div className="flex h-full w-full items-end bg-gradient-to-t from-foreground/70 to-transparent p-3.5">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.05em] text-on-dark">
            {preview?.label}
          </span>
        </div>
      </div>
    </section>
  );
}

/** Minimal Shopify bag mark, drawn in Shopify brand green. */
function ShopifyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="oklch(0.63 0.14 145)"
        d="M15.3 3.4a.5.5 0 0 0-.45-.4c-.2 0-1.6.1-1.6.1l-1.1-1.1a.5.5 0 0 0-.55-.1L10.9 2.3C10.5 1.2 9.8.5 8.9.5c-1.6 0-2.9 1.9-3.4 4.3l-1.4.4c-.7.2-.75.25-.85 1L2 20.6l12.1 2.3 5.2-1.3S15.35 3.7 15.3 3.4ZM10.1 2.6l-1.4.45C8.8 1.9 9.2 1.4 9.6 1.4c.3.2.45.7.5 1.2Zm-2 .65-2 .6c.35-1.5 1.1-2.7 1.9-3.1-.1.5-.15 1.35 0 2.5Z"
      />
      <path
        fill="oklch(0.98 0 0)"
        d="M13.4 10.6l-.7 2.1s-.7-.35-1.5-.3c-1.2.05-1.2.8-1.2.95.05.9 2.5 1.15 2.65 3.35.1 1.7-.9 2.9-2.4 3-1.8.1-2.8-.95-2.8-.95l.4-1.6s1 .75 1.8.7c.5-.05.7-.45.7-.75-.1-1.2-2.05-1.1-2.2-3.1-.1-1.7 1-3.4 3.4-3.55 1-.05 1.85.15 1.85.15Z"
      />
    </svg>
  );
}

/** Client engagements, framed for people deciding whether to hire me. */
function ClientWork() {
  const clientProjects = projects.filter((p) => p.client);
  return (
    <section id="client-work" className="border-t border-border-strong py-[clamp(72px,10vw,120px)]">
      <div className="wrap">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Client work
            </p>
            <h2 className="mt-3.5 text-[clamp(2rem,4vw,3rem)]">Businesses I've shipped for</h2>
          </div>
          <p className="m-0 max-w-[38ch] text-[0.95rem] leading-relaxed text-brown">
            Not mockups. Real businesses with real customers. Here's exactly what they got and what
            changed for them.
          </p>
        </Reveal>

        <div className="grid gap-5">
          {clientProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <article className="glow-card grid h-full gap-7 rounded-xl border border-border bg-frame/50 p-6 transition-colors duration-300 hover:border-primary sm:p-8 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-10">
                <div className="flex flex-col gap-4">
                  {p.hero && (
                    <div className="overflow-hidden rounded-lg border border-border bg-frame">
                      <img
                        src={p.hero}
                        alt={`${p.title} storefront homepage`}
                        loading="lazy"
                        decoding="async"
                        className="h-52 w-full object-cover object-top lg:h-64"
                      />
                    </div>
                  )}
                  {p.client!.platform === "Shopify" && (
                    <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3.5">
                      <ShopifyMark className="size-7 shrink-0" />
                      <span className="font-mono text-[0.66rem] uppercase leading-tight tracking-[0.1em] text-brown">
                        Shopify backend
                        <small className="mt-1 block text-[0.92em] normal-case tracking-[0.02em] text-brown-soft">
                          Front end designed &amp; built by me
                        </small>
                      </span>
                    </div>
                  )}

                  {p.client!.platform && p.client!.platform !== "Shopify" && (
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
                      Built on {p.client!.platform}
                    </span>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-area w-fit border-b border-border-strong pb-1 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Visit the live store ↗
                    </a>
                  )}
                </div>

                <div className="flex min-w-0 flex-col">
                  <p className="mono-label mb-3 text-brown-soft">{p.client!.serviceLine}</p>
                  <h3 className="mb-4 text-[clamp(1.5rem,3vw,2rem)] leading-tight">{p.title}</h3>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="mb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">
                        Delivered
                      </h4>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.9rem] leading-snug text-brown">
                        {p.client!.delivered.map((d) => (
                          <li
                            key={d}
                            className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-brown-soft before:content-['']"
                          >
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">
                        What changed
                      </h4>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.9rem] leading-snug text-foreground">
                        {p.client!.outcomes.map((o) => (
                          <li
                            key={o}
                            className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-primary before:content-['']"
                          >
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {p.testimonial && (
                    <figure className="m-0 mt-7 border-l-2 border-primary pl-5">
                      <blockquote className="m-0 font-serif text-[clamp(1.4rem,2.6vw,1.9rem)] italic leading-snug text-foreground">
                        “{p.testimonial.quote}”
                      </blockquote>
                      <figcaption className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brown-soft">
                        {p.testimonial.by}
                      </figcaption>
                    </figure>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
                    <Link
                      to="/work/$slug"
                      params={{ slug: p.slug }}
                      className="tap-area border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Read the case study
                    </Link>
                    <span className="flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.05em] text-brown">
                      <Dot live={p.live} />
                      {p.status}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The "touch it" moment: a live piece of AirWrite's engine, right on the home page. */
function Playground() {
  return (
    <section id="playground" className="border-t border-border-strong py-[clamp(64px,9vw,110px)]">
      <div className="wrap">
        <Reveal>
          <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            Playground
          </p>
          <h2 className="mt-5 text-[clamp(2.6rem,7vw,5rem)] leading-[1.04] tracking-[-0.025em]">
            Don't read about it. <Pill emoji="👆">Touch it.</Pill>
          </h2>
          <p className="mb-0 mt-5 max-w-[44ch] text-[1.05rem] leading-relaxed text-brown">
            Small versions of real products, running right here. No video, no sign-up. Poke them.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="h-full">
            <VoiceMatchDemo />
          </Reveal>
          <Reveal className="h-full" delay={90}>
            <ClauseRiskDemo />
          </Reveal>
        </div>

        <div className="mt-14">
          <SmoothingDemo />
          <Reveal className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="m-0 max-w-[60ch] text-[0.95rem] leading-relaxed text-brown">
              This is the heart of <span className="text-foreground">AirWrite</span>, a drawing app
              you control by pointing at your webcam. Same filter, same numbers, running in your
              browser.
            </p>
            <Link
              to="/work/$slug"
              params={{ slug: "airwrite" }}
              className="tap-area border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              See how AirWrite works →
            </Link>
          </Reveal>
        </div>
        <PlayShelf />
      </div>
    </section>
  );
}

const achievements = [
  { title: "Prompt Design in Vertex AI", by: "Google · certificate" },
  { title: "Machine Learning & AI", by: "Google · certificate, Sep 2026" },
  { title: "Outlier AI Frontend Hackathon", by: "Finalist · Apr 2025" },
  { title: "100xEngineers Generative AI Buildathon", by: "Semi-finalist · Jun 2025" },
];

function About() {
  return (
    <section id="about" className="border-t border-border-strong py-[clamp(80px,10vw,130px)]">
      <div className="wrap">
        <Reveal>
          <p className="mono-label mb-6 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            A note from the builder
          </p>
        </Reveal>
        <FounderNote />

        <Reveal className="mt-10 max-w-[760px]" delay={60}>
          <IntroVideo />
        </Reveal>

        <Reveal className="mt-10" delay={80}>
          <p className="mono-label mb-3 text-brown-soft">Recognition</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {achievements.map((a) => (
              <li
                key={a.title}
                className="rounded-full border border-border-strong px-4 py-2 text-[0.86rem] leading-snug text-foreground"
              >
                {a.title}
                <span className="ml-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
                  {a.by}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
