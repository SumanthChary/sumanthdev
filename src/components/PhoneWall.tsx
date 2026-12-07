import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { LuffySprite } from "@/components/LuffySprite";

/**
 * The hero's phone wall: each product in a phone frame. From lg up it is a fanned row that
 * lifts a phone on hover; below that it is a swipeable scroll-snap rail. Phones with a portrait
 * `mobileCover` use it; the rest crop their wide screenshot at a chosen focal point.
 */
const WALL: { slug: string; focus: string; y: number; r: number }[] = [
  { slug: "flipscan-ai", focus: "50% 0%", y: 54, r: -3 },
  { slug: "postpro-ai", focus: "8% 20%", y: 22, r: -1.4 },
  { slug: "galley-resume", focus: "50% 0%", y: -6, r: 0 },
  { slug: "sri-vastrika", focus: "50% 0%", y: 22, r: 1.4 },
  { slug: "legaldeep-ai", focus: "50% 0%", y: 54, r: 3 },
];

const phones = WALL.flatMap((w) => {
  const p = projects.find((x) => x.slug === w.slug);
  return p ? [{ ...w, project: p }] : [];
});

/** A muted demo loop inside the phone: plays only while on screen, never for reduced motion. */
function PhoneVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="block h-full w-full rounded-[27px] object-cover"
    />
  );
}

export function PhoneWall() {
  return (
    <div
      role="group"
      aria-label="Selected work, tap a phone to open the case study"
      className="relative mt-10 [--pw:clamp(150px,15.4vw,222px)] sm:mt-12 lg:h-[calc(var(--pw)*2.16+72px)] lg:overflow-hidden"
    >
      <p className="mb-3 px-[clamp(20px,4vw,56px)] font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft lg:hidden">
        Swipe →
      </p>

      <ul className="m-0 flex list-none snap-x snap-mandatory items-end gap-3.5 overflow-x-auto px-[clamp(20px,4vw,56px)] pb-8 pt-1 [scrollbar-width:none] [scroll-padding-inline:clamp(20px,4vw,56px)] [&::-webkit-scrollbar]:hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:justify-center lg:gap-[calc(var(--pw)*0.1)] lg:overflow-visible lg:p-0">
        {phones.map(({ project: p, focus, y, r }) => {
          const src = p.mobileCover ?? p.hero ?? p.concept?.src;
          return (
            <li
              key={p.slug}
              className="shrink-0 snap-start lg:snap-align-none lg:hover:z-10"
              style={{ "--y": `${y}px`, "--r": `${r}deg` } as React.CSSProperties}
            >
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                aria-label={`${p.title}: open the case study`}
                className="group relative block aspect-[222/480] w-[66vw] max-w-[270px] rounded-[34px] bg-foreground p-2 shadow-[0_40px_60px_-28px_oklch(0.3_0.04_50/0.55),0_10px_20px_-10px_oklch(0.3_0.04_50/0.3)] transition-transform duration-[600ms] ease-[var(--ease-out-soft)] lg:w-[var(--pw)] lg:max-w-none lg:[transform:translateY(var(--y))_rotate(var(--r))] lg:hover:[transform:translateY(calc(var(--y)_-_18px))_rotate(0deg)]"
              >
                {p.video && src ? (
                  <PhoneVideo src={p.video} poster={src} label={`${p.title} demo`} />
                ) : (
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="block h-full w-full rounded-[27px] object-cover"
                    style={{ objectPosition: p.mobileCover ? "50% 0%" : focus }}
                  />
                )}
                <span className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-[14px] bg-foreground/80 px-3 py-2 text-[0.7rem] font-medium text-background backdrop-blur-md">
                  <span className="truncate">{p.title}</span>
                  <em className="shrink-0 font-mono text-[0.56rem] font-medium not-italic uppercase tracking-[0.1em] text-[oklch(0.82_0.1_55)]">
                    {p.status}
                  </em>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] hidden h-[90px] bg-gradient-to-b from-transparent to-background lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-6px] right-[3%] z-[8] hidden lg:block"
      >
        <span className="absolute bottom-[196px] right-[120px] whitespace-nowrap rounded-[16px_16px_4px_16px] border border-border-strong bg-card px-3.5 py-2.5 font-serif text-[1.2rem] italic shadow-[0_14px_26px_-16px_oklch(0.3_0.04_50/0.5)]">
          psst, tap a phone
        </span>
        <LuffySprite row={3} frames={4} className="block h-[208px] w-[192px]" />
      </div>
    </div>
  );
}
