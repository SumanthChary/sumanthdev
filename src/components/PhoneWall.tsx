import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { LuffySprite } from "@/components/LuffySprite";

/**
 * The hero's work wall. On desktop (lg up) it is a row of browser windows showing each product's
 * full desktop screenshot, uncropped, lifting one on hover. Below that it is a swipeable rail of phones that use
 * the portrait `mobileCover` where there is one and otherwise crop the wide screenshot.
 */
const WALL: {
  slug: string;
  /** crop focus for the phone (narrow) crop */
  focus: string;
}[] = [
  { slug: "flipscan-ai", focus: "50% 0%" },
  { slug: "galley-resume", focus: "50% 0%" },
  { slug: "sri-vastrika", focus: "50% 0%" },
];

const phones = WALL.flatMap((w) => {
  const p = projects.find((x) => x.slug === w.slug);
  return p ? [{ ...w, project: p }] : [];
});

/** The desktop row: full desktop-format screenshots, in this order. */
const DESKTOP: { slug: string; y: number; r: number; focus: string }[] = [
  { slug: "postpro-ai", y: 20, r: -1.2, focus: "50% 0%" },
  { slug: "galley-resume", y: 0, r: -0.4, focus: "50% 0%" },
  { slug: "flipscan-ai", y: 0, r: 0.4, focus: "55% 22%" },
  { slug: "legaldeep-ai", y: 20, r: 1.2, focus: "50% 0%" },
];
const desktopCards = DESKTOP.flatMap((d) => {
  const project = projects.find((x) => x.slug === d.slug);
  return project ? [{ ...d, project }] : [];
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
      className="relative mt-10 [--bw:clamp(215px,min(21vw,280px),280px)] sm:mt-12 lg:h-[calc(var(--bw)*0.56+130px)]"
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

      {/* lg up: a row of browser windows showing each full desktop screenshot, uncropped */}
      <ul className="absolute inset-x-0 bottom-0 m-0 hidden list-none items-end justify-center gap-[18px] p-0 pb-7 lg:flex">
        {desktopCards.map(({ project: p, y, r, focus }) => {
          const src = p.hero ?? p.concept?.src;
          return (
            <li
              key={p.slug}
              className="relative hover:z-10"
              style={{ "--y": `${y}px`, "--r": `${r}deg` } as React.CSSProperties}
            >
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                aria-label={`${p.title}: open the case study`}
                className="group block w-[var(--bw)] overflow-hidden rounded-[14px] border border-border-strong bg-card shadow-[0_40px_60px_-30px_oklch(0.3_0.04_50/0.5),0_10px_20px_-10px_oklch(0.3_0.04_50/0.3)] transition-transform duration-[600ms] ease-[var(--ease-out-soft)] [transform:translateY(var(--y))_rotate(var(--r))] hover:[transform:translateY(calc(var(--y)_-_14px))_rotate(0deg)]"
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
                {p.video && src ? (
                  <PhoneVideo
                    src={p.video}
                    poster={src}
                    label={`${p.title} demo`}
                    className="block aspect-[15/8] w-full object-cover"
                  />
                ) : (
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="block aspect-[15/8] w-full object-cover"
                    style={{ objectPosition: focus }}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Luffy stands beside the column on wide screens, never on top of a screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-14px] right-[max(0px,calc(50%-760px))] z-[8] hidden min-[1500px]:block"
      >
        <span className="absolute bottom-[196px] right-[40px] whitespace-nowrap rounded-[16px_16px_4px_16px] border border-border-strong bg-card px-3.5 py-2.5 font-serif text-[1.2rem] italic shadow-[0_14px_26px_-16px_oklch(0.3_0.04_50/0.5)]">
          psst, open one
        </span>
        <LuffySprite row={3} frames={4} className="block h-[208px] w-[192px]" />
      </div>
    </div>
  );
}
