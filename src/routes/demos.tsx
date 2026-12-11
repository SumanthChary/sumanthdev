import { createFileRoute, Link } from "@tanstack/react-router";
import { TalkToIt } from "@/components/biz/TalkToIt";
import { TryIt } from "@/components/biz/TryIt";
import { LuffyPet } from "@/components/LuffyPet";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Hatch, PageFrame } from "@/components/PageFrame";
import { PixelText } from "@/components/PixelText";
import { ClauseRiskDemo } from "@/components/playground/ClauseRiskDemo";
import { VoiceMatchDemo } from "@/components/playground/VoiceMatchDemo";
import { Reveal } from "@/components/Reveal";
import { PlayShelf } from "@/components/Shelves";
import { ContactSection, SiteFooter, SiteNav } from "@/components/SiteChrome";
import { SmoothingDemo } from "@/components/SmoothingDemo";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/site-url";

const TITLE = "Demos: try it yourself · Sumanth Chary";
const DESCRIPTION =
  "Live demos you can touch: see a website, missed-call text back and bookings on your own business, call a sample AI receptionist, text a WhatsApp assistant, and play with pieces of real products.";

export const Route = createFileRoute("/demos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/demos` },
      { property: "og:image", content: `${SITE_URL}/og-cover.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/demos` }],
  }),
  component: Demos,
});

const label =
  "mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']";

const doors = [
  ["#business", "🏪", "For businesses", "Your business, a live AI receptionist and a WhatsApp bot"],
  [
    "#experiments",
    "🧪",
    "Product experiments",
    "Real pieces of my products, running in your browser",
  ],
  ["#videos", "🎬", "Walkthroughs", "Short videos of each product in action"],
] as const;

function Demos() {
  const reels = projects;
  return (
    <>
      <PageFrame />
      <SiteNav />
      <main id="main">
        <section className="relative overflow-hidden pb-[clamp(40px,6vw,72px)] pt-28 sm:pt-36">
          <div className="wrap">
            <p className={`animate-fade-rise ${label}`}>Demos</p>
            <h1
              className="animate-fade-rise mt-5 max-w-[16ch] text-[clamp(2.8rem,7vw,5.6rem)] leading-[1.02] tracking-[-0.025em]"
              style={{ animationDelay: "0.06s" }}
            >
              Don't read about it. <PixelText>Try it.</PixelText>
            </h1>
            <p
              className="animate-fade-rise m-0 mt-6 max-w-[54ch] text-[clamp(1rem,1.5vw,1.14rem)] leading-[1.65] text-brown"
              style={{ animationDelay: "0.12s" }}
            >
              Everything here runs in your browser. No sign-up, nothing recorded. Pick the door that
              fits you.
            </p>
            <ul
              className="animate-fade-rise m-0 mt-10 grid list-none gap-3 p-0 md:grid-cols-3"
              style={{ animationDelay: "0.18s" }}
            >
              {doors.map(([href, e, t, d]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group flex h-full items-start gap-4 rounded-[22px] border border-border-strong bg-card/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-card"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border-strong bg-background text-2xl transition-transform duration-500 group-hover:-rotate-6">
                      {e}
                    </span>
                    <span>
                      <span className="block font-serif text-[1.45rem] leading-tight transition-colors group-hover:text-primary">
                        {t} ↓
                      </span>
                      <span className="mt-1 block text-[0.88rem] leading-snug text-brown">{d}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div id="business" className="scroll-mt-20">
          <TryIt />
          <TalkToIt />
        </div>

        <Hatch />

        <section id="experiments" className="scroll-mt-20 py-[clamp(64px,9vw,110px)]">
          <div className="wrap">
            <Reveal>
              <p className={label}>Product experiments</p>
              <h2 className="m-0 mt-4 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.04] tracking-[-0.02em]">
                Pieces of real products. <PixelText>Poke them.</PixelText>
              </h2>
              <p className="m-0 mt-4 max-w-[48ch] text-[1.02rem] leading-relaxed text-brown">
                Small working versions of what's inside PostPro AI, LegalDeep AI and AirWrite.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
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
                  This is the heart of <span className="text-foreground">AirWrite</span>, a drawing
                  app you control by pointing at your webcam. Same filter, same numbers.
                </p>
                <Link
                  to="/work/$slug"
                  params={{ slug: "airwrite" }}
                  className="border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  See how AirWrite works →
                </Link>
              </Reveal>
            </div>
            <PlayShelf />
          </div>
        </section>

        <section
          id="videos"
          className="scroll-mt-20 border-t border-border-strong py-[clamp(64px,9vw,110px)]"
        >
          <div className="wrap">
            <Reveal>
              <p className={label}>Walkthroughs</p>
              <h2 className="m-0 mt-4 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.04] tracking-[-0.02em]">
                Watch them <PixelText>work.</PixelText>
              </h2>
              <p className="m-0 mt-4 max-w-[48ch] text-[1.02rem] leading-relaxed text-brown">
                Short screen recordings of each product. More are being recorded.
              </p>
            </Reveal>
            <ul className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {reels.map((p, i) => {
                const poster = p.hero ?? p.concept?.src;
                return (
                  <Reveal as="li" key={p.slug} delay={(i % 3) * 70}>
                    <figure className="m-0 overflow-hidden rounded-[20px] border border-border-strong bg-card">
                      <div className="relative aspect-video overflow-hidden bg-foreground">
                        {p.video ? (
                          <video
                            src={p.video}
                            poster={poster}
                            controls
                            playsInline
                            preload="metadata"
                            className="size-full object-cover"
                          />
                        ) : (
                          <>
                            {poster && (
                              <img
                                src={poster}
                                alt=""
                                loading="lazy"
                                className="size-full object-cover object-top opacity-45 blur-[1px] grayscale-[30%]"
                              />
                            )}
                            <span className="absolute inset-0 grid place-items-center">
                              <span className="flex flex-col items-center gap-2 text-center">
                                <span className="grid size-12 place-items-center rounded-full bg-background/90 text-foreground">
                                  ▶
                                </span>
                                <span className="rounded-full bg-foreground/80 px-3 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-background">
                                  Recording soon
                                </span>
                              </span>
                            </span>
                          </>
                        )}
                      </div>
                      <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
                        <span className="font-serif text-[1.25rem]">{p.title}</span>
                        <Link
                          to="/work/$slug"
                          params={{ slug: p.slug }}
                          className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-brown hover:text-primary"
                        >
                          Case study →
                        </Link>
                      </figcaption>
                    </figure>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
      <MobileCtaBar message="Hi Sumanth, I tried your demos. Can we talk?" />
      <LuffyPet />
    </>
  );
}
