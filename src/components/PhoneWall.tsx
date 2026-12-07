import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { LuffySprite } from "@/components/LuffySprite";

/**
 * The hero's work wall. On desktop (lg up) it is a fan of browser windows showing each product's
 * desktop screenshot, lifting one on hover. Below that it is a swipeable rail of phones that use
 * the portrait `mobileCover` where there is one and otherwise crop the wide screenshot.
 */
const WALL: {
  slug: string;
  /** a different project to show in the desktop wall (FlipScan is mobile-only) */
  dslug?: string;
  /** crop focus for the phone (narrow) crop */
  focus: string;
  /** crop focus for the browser (desktop) crop */
  dfocus: string;
  y: number;
  r: number;
}[] = [
  { slug: "flipscan-ai", dslug: "airwrite", focus: "50% 0%", dfocus: "50% 0%", y: 44, r: -3 },
  { slug: "postpro-ai", focus: "8% 20%", dfocus: "20% 0%", y: 18, r: -1.4 },
  { slug: "galley-resume", focus: "50% 0%", dfocus: "50% 0%", y: -8, r: 0 },
  { slug: "sri-vastrika", focus: "50% 0%", dfocus: "50% 0%", y: 18, r: 1.4 },
  { slug: "legaldeep-ai", focus: "50% 0%", dfocus: "30% 0%", y: 44, r: 3 },
];

const phones = WALL.flatMap((w) => {
  const p = projects.find((x) => x.slug === w.slug);
  const d = projects.find((x) => x.slug === (w.dslug ?? w.slug));
  return p && d ? [{ ...w, project: p, desktop: d }] : [];
});

/** A muted demo loop inside the phone: plays only while on screen, never for reduced motion. */
function PhoneVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className: string;
}) {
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
      className={className}
    />
  );
}

export function PhoneWall() {
  return (
    <div
      role="group"
      aria-label="Selected work, open a case study"
      className="relative mt-10 [--bw:clamp(260px,24vw,350px)] sm:mt-12 lg:h-[calc(var(--bw)*0.8+92px)] lg:overflow-hidden"
    >
      {/* below lg: swipeable rail of phones */}
      <div className="lg:hidden">
        <p className="mb-3 px-[clamp(20px,4vw,56px)] font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft">
          Swipe →
        </p>
        <ul className="m-0 flex list-none snap-x snap-mandatory items-end gap-3.5 overflow-x-auto px-[clamp(20px,4vw,56px)] pb-8 pt-1 [scrollbar-width:none] [scroll-padding-inline:clamp(20px,4vw,56px)] [&::-webkit-scrollbar]:hidden">
          {phones.map(({ project: p, focus }) => {
            const src = p.mobileCover ?? p.hero ?? p.concept?.src;
            return (
              <li key={p.slug} className="shrink-0 snap-start">
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  aria-label={`${p.title}: open the case study`}
                  className="relative block aspect-[222/480] w-[66vw] max-w-[270px] rounded-[34px] bg-foreground p-2 shadow-[0_40px_60px_-28px_oklch(0.3_0.04_50/0.55),0_10px_20px_-10px_oklch(0.3_0.04_50/0.3)]"
                >
                  {p.video && src ? (
                    <PhoneVideo
                      src={p.video}
                      poster={src}
                      label={`${p.title} demo`}
                      className="block h-full w-full rounded-[27px] object-cover"
                    />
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
      </div>

      {/* lg up: a fan of browser windows with the desktop screenshots */}
      <ul className="absolute inset-x-0 bottom-0 m-0 hidden list-none items-end justify-center p-0 lg:flex">
        {phones.map(({ desktop: p, dfocus, y, r }, i) => {
          const src = p.hero ?? p.concept?.src;
          const mid = Math.abs(i - 2);
          return (
            <li
              key={p.slug}
              className="relative -ml-[calc(var(--bw)*0.38)] first:ml-0 hover:!z-20"
              style={
                {
                  zIndex: 5 - mid,
                  "--y": `${y}px`,
                  "--r": `${r}deg`,
                } as React.CSSProperties
              }
            >
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                aria-label={`${p.title}: open the case study`}
                className="group block w-[var(--bw)] overflow-hidden rounded-[14px] border border-border-strong bg-card shadow-[0_40px_60px_-30px_oklch(0.3_0.04_50/0.55),0_10px_20px_-10px_oklch(0.3_0.04_50/0.3)] transition-transform duration-[600ms] ease-[var(--ease-out-soft)] [transform:translateY(var(--y))_rotate(var(--r))] hover:[transform:translateY(calc(var(--y)_-_16px))_rotate(0deg)]"
              >
                <span className="flex items-center gap-2 border-b border-border bg-background px-3 py-2">
                  <span className="flex gap-1" aria-hidden="true">
                    <i className="size-[7px] rounded-full bg-foreground/15" />
                    <i className="size-[7px] rounded-full bg-foreground/15" />
                    <i className="size-[7px] rounded-full bg-foreground/15" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-center font-mono text-[0.6rem] uppercase tracking-[0.08em] text-brown">
                    {p.title}
                  </span>
                  <em className="font-mono text-[0.54rem] not-italic uppercase tracking-[0.1em] text-primary">
                    {p.status}
                  </em>
                </span>
                <span className="block aspect-[4/3] overflow-hidden bg-card">
                  {p.video && src ? (
                    <PhoneVideo
                      src={p.video}
                      poster={src}
                      label={`${p.title} demo`}
                      className="block h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="block h-full w-full object-cover"
                      style={{ objectPosition: dfocus }}
                    />
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] hidden h-[70px] bg-gradient-to-b from-transparent to-background lg:block"
      />
      {/* Luffy stands beside the column, not on top of a screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-14px] right-[max(0px,calc(50%-740px))] z-[8] hidden min-[1280px]:block"
      >
        <span className="absolute bottom-[196px] right-[40px] hidden whitespace-nowrap min-[1500px]:block rounded-[16px_16px_4px_16px] border border-border-strong bg-card px-3.5 py-2.5 font-serif text-[1.2rem] italic shadow-[0_14px_26px_-16px_oklch(0.3_0.04_50/0.5)]">
          psst, open one
        </span>
        <LuffySprite row={3} frames={4} className="block h-[208px] w-[192px]" />
      </div>
    </div>
  );
}
