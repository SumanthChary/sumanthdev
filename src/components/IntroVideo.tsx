import face from "@/assets/media/sumanth-face.webp";
import { whatsappLink } from "@/components/SiteChrome";

/**
 * Drop a file in src/assets/media and it appears here, no code change:
 *  - intro.mp4         the 30-60 second "who I am and how I work" video
 *  - intro-poster.webp optional still for before it plays
 * Until then a placeholder holds the spot.
 */
const vids = import.meta.glob("/src/assets/media/intro.{mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const posters = import.meta.glob("/src/assets/media/intro-poster.{webp,jpg,png}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const src = Object.values(vids)[0];
const poster = Object.values(posters)[0];

export function IntroVideo({ className }: { className?: string }) {
  if (src) {
    return (
      <figure
        className={`m-0 overflow-hidden rounded-[24px] border border-border-strong bg-foreground ${className ?? ""}`}
      >
        <video
          src={src}
          poster={poster ?? face}
          controls
          playsInline
          preload="metadata"
          className="block aspect-video w-full object-cover"
        >
          <track kind="captions" />
        </video>
        <figcaption className="px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-on-dark/70">
          60 seconds with Sumanth · how I work
        </figcaption>
      </figure>
    );
  }
  return (
    <figure
      className={`m-0 overflow-hidden rounded-[24px] border border-border-strong ${className ?? ""}`}
    >
      <div className="grid aspect-[16/8] place-items-center bg-[radial-gradient(circle_at_30%_30%,oklch(0.96_0.04_60),oklch(0.88_0.06_45))] sm:aspect-video">
        <span className="relative block size-[clamp(96px,24%,190px)]">
          <img
            src={face}
            alt=""
            width={512}
            height={512}
            loading="lazy"
            className="size-full rounded-full border border-primary/25 bg-background shadow-[0_24px_50px_-26px_oklch(0.45_0.12_40/0.55)]"
          />
          <span className="absolute -bottom-1 -right-1 grid size-[38%] place-items-center rounded-full bg-foreground text-[clamp(0.85rem,2vw,1.2rem)] text-background shadow-[var(--shadow-float)]">
            ▶
          </span>
        </span>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 bg-foreground px-5 py-4 text-on-dark">
        <span>
          <span className="block font-serif text-[1.3rem] leading-tight">
            60 seconds with Sumanth
          </span>
          <span className="block font-mono text-[0.56rem] uppercase tracking-[0.1em] opacity-70">
            Video being recorded · say hi meanwhile
          </span>
        </span>
        <a
          href={whatsappLink("Hi Sumanth! Saw your site, wanted to say hi.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-background px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-foreground"
        >
          WhatsApp ↗
        </a>
      </figcaption>
    </figure>
  );
}
