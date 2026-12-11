import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/Pill";
import { LuffySprite } from "@/components/LuffySprite";
import face from "@/assets/media/sumanth-face.webp";

type Seg = { t: string } | { pill: string; emoji: string };

/** Draft copy built only from facts on this site. Replace with your own story when you like. */
const NOTE: Seg[] = [
  { t: "I got tired of products that look finished and go nowhere. So I build things people can" },
  { pill: "open", emoji: "🖐️" },
  { t: ", try and keep. I shipped LegalDeep AI and" },
  { pill: "sold it", emoji: "🏷️" },
  { t: ". Galley Resume is live and I'm still building it, and you can" },
  { pill: "check", emoji: "👀" },
  { t: "all of it. I'd rather ship something real than plan something perfect." },
];

type Word = { kind: "w"; w: string } | { kind: "p"; w: string; emoji: string };

const words: Word[] = NOTE.flatMap((seg): Word[] =>
  "t" in seg
    ? seg.t
        .split(" ")
        .filter(Boolean)
        .map((w): Word => ({ kind: "w", w }))
    : [{ kind: "p", w: seg.pill, emoji: seg.emoji }],
);

/**
 * Founder note: the words light up as you scroll, so people read at your pace.
 * One CSS variable (--p, 0..1) drives every word, no per-word JS.
 */
export function FounderNote() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.85)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const n = words.length;
  const wordStyle = (i: number): CSSProperties => ({ "--w": (i / n).toFixed(3) }) as CSSProperties;

  return (
    <Reveal>
      <div
        ref={ref}
        style={{ "--p": 0 } as CSSProperties}
        className="relative grid gap-8 overflow-hidden rounded-[30px] bg-ink px-6 pb-10 pt-12 text-on-dark dark:ring-1 dark:ring-border-strong sm:px-12 sm:pt-14 lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-[72px] lg:pb-14 lg:pt-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(500px 300px at 100% 100%, oklch(0.618 0.203 34 / 0.35), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 h-[3px] bg-primary"
          style={{ width: "calc(var(--p) * 100%)" }}
        />

        <div className="relative">
          <p className="m-0 font-serif text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.18] tracking-[-0.018em]">
            {words.map((w, i) => {
              const lit = {
                opacity: "clamp(0.28, calc(0.28 + (var(--p) - var(--w)) * 14), 1)",
              };
              return w.kind === "w" ? (
                <span key={i} style={{ ...wordStyle(i), ...lit }}>
                  {w.w}{" "}
                </span>
              ) : (
                <Fragment key={i}>
                  <span className="inline-block" style={{ ...wordStyle(i), ...lit }}>
                    <Pill emoji={w.emoji} tone="glass">
                      {w.w}
                    </Pill>
                  </span>
                  {/^[,.]/.test(words[i + 1]?.w ?? "") ? "" : " "}
                </Fragment>
              );
            })}
          </p>
          <div className="mt-9 flex items-center gap-3.5">
            <img
              src={face}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-12 rounded-full border border-on-dark/30 bg-on-dark object-cover"
            />
            <p className="m-0 text-[0.98rem] font-medium">
              Sumanth Chary
              <span className="mt-0.5 block text-[0.8rem] font-normal text-on-dark/55">
                Indie hacker · 19
              </span>
            </p>
          </div>
        </div>

        <LuffySprite
          row={1}
          frames={8}
          fps={12}
          className="relative hidden h-[187px] w-[173px] self-end justify-self-center lg:block"
        />
      </div>
    </Reveal>
  );
}
