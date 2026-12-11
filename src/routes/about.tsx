import { createFileRoute } from "@tanstack/react-router";
import face from "@/assets/media/sumanth-face.webp";
import { FounderNote } from "@/components/FounderNote";
import { IntroVideo } from "@/components/IntroVideo";
import { LuffyPet } from "@/components/LuffyPet";
import { PageFrame } from "@/components/PageFrame";
import { PixelText } from "@/components/PixelText";
import { Reveal } from "@/components/Reveal";
import { ContactSection, SiteFooter, SiteNav } from "@/components/SiteChrome";
import { achievements } from "@/data/site";
import { SITE_URL } from "@/lib/site-url";

const TITLE = "About Sumanth Chary · Indie hacker & AI product builder";
const DESCRIPTION =
  "Who I am and how I work: a 19-year-old indie hacker from Hyderabad who designs, builds and ships AI products, and sold LegalDeep AI in October 2026.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:image", content: `${SITE_URL}/og-cover.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageFrame />
      <SiteNav />
      <main id="main">
        <section className="pb-[clamp(40px,6vw,72px)] pt-28 sm:pt-36">
          <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="animate-fade-rise mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
                About
              </p>
              <h1
                className="animate-fade-rise mt-5 text-[clamp(2.8rem,7vw,5.6rem)] leading-[1.02] tracking-[-0.025em]"
                style={{ animationDelay: "0.06s" }}
              >
                Hi, I'm <PixelText>Sumanth.</PixelText>
              </h1>
              <p
                className="animate-fade-rise m-0 mt-6 max-w-[50ch] text-[clamp(1rem,1.5vw,1.14rem)] leading-[1.65] text-brown"
                style={{ animationDelay: "0.12s" }}
              >
                19, from Hyderabad. I design, build and ship AI products end to end, and I sold my
                first one. Here's who you'd be working with, in my own words and soon on video.
              </p>
            </div>
            <img
              src={face}
              alt="Illustration of Sumanth"
              width={512}
              height={512}
              className="animate-fade-rise mx-auto size-[clamp(180px,30vw,320px)] rounded-full border border-border-strong bg-card shadow-[var(--shadow-float)]"
            />
          </div>
        </section>

        <section className="border-t border-border-strong py-[clamp(56px,8vw,96px)]">
          <div className="wrap">
            <Reveal className="mx-auto max-w-[900px]">
              <IntroVideo />
            </Reveal>
          </div>
        </section>

        <section className="border-t border-border-strong py-[clamp(64px,9vw,110px)]">
          <div className="wrap">
            <Reveal>
              <p className="mono-label mb-6 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
                A note from the builder
              </p>
            </Reveal>
            <FounderNote />
            <Reveal className="mt-12">
              <p className="mono-label mb-4 text-brown-soft">Recognition</p>
              <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
                {achievements.map((a) => (
                  <li key={a.title} className="border-l-2 border-primary pl-3">
                    <span className="block text-[0.95rem] leading-snug">{a.title}</span>
                    <span className="mt-1 block font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
                      {a.by}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter />
      <LuffyPet />
    </>
  );
}
