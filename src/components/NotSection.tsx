import { useEffect, useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/Pill";
import sheet from "@/assets/media/luffy-sheet.webp";

const FRAME_W = 96;
const FRAME_H = 104;
const FLEX_ROW = 8;
const FLEX_FRAMES = 6;

/** Luffy flexing in the corner. Plays only while visible; still frame for reduced motion. */
function LuffyFlex({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let timer = 0;
    const tick = () => {
      frame = (frame + 1) % FLEX_FRAMES;
      el.style.backgroundPosition = `${-frame * FRAME_W}px ${-FLEX_ROW * FRAME_H}px`;
    };
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting) timer = window.setInterval(tick, 1000 / 6);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <span aria-hidden="true" className={className}>
      <span
        ref={ref}
        className="block origin-top-left"
        style={{
          width: FRAME_W,
          height: FRAME_H,
          backgroundImage: `url(${sheet})`,
          backgroundSize: "768px 936px",
          backgroundPosition: `0px ${-FLEX_ROW * FRAME_H}px`,
          imageRendering: "pixelated",
          transform: "scale(var(--luffy-scale, 1.8))",
        }}
      />
    </span>
  );
}

const cards = [
  {
    emoji: "📄",
    title: "Not a template.",
    body: "Built from scratch in code, and the source is public on GitHub. You can read every line.",
  },
  {
    emoji: "🏢",
    title: "Not an agency.",
    body: "One person. No account manager and no handoffs. Whoever you message is who builds it.",
  },
  {
    emoji: "🎬",
    title: "Not a hype reel.",
    body: "Real products you can open and try. Anything that is only a concept says so.",
  },
];

export function NotSection() {
  return (
    <section
      id="not"
      aria-labelledby="not-title"
      className="relative overflow-hidden bg-foreground py-[clamp(72px,10vw,112px)] text-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(520px 340px at 90% 0%, oklch(0.618 0.203 34 / 0.34), transparent 70%), radial-gradient(520px 340px at 0% 100%, oklch(0.5 0.12 340 / 0.2), transparent 70%)",
        }}
      />
      <div className="wrap relative">
        <Reveal>
          <p className="mono-label flex items-center gap-2.5 text-primary before:h-px before:w-3.5 before:bg-primary before:content-['']">
            What this site is not
          </p>
          <h2
            id="not-title"
            className="mt-5 max-w-[14ch] text-[clamp(2.6rem,7vw,4.9rem)] leading-[1.04] tracking-[-0.025em] sm:max-w-none"
          >
            What this is{" "}
            <Pill emoji="🚫" tone="danger">
              not.
            </Pill>
          </h2>
        </Reveal>

        <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:mt-12 md:grid-cols-3 md:gap-5">
          {cards.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full rounded-[22px] border border-background/15 bg-background/[0.04] p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-[14px] border border-background/15 bg-background/[0.07] text-2xl"
                  >
                    {c.emoji}
                  </span>
                  <p className="mono-label mb-2.5 mt-5 text-[0.62rem] text-background/45 line-through">
                    Not this
                  </p>
                  <h3 className="m-0 font-serif text-[clamp(1.7rem,3vw,1.95rem)] font-normal leading-[1.12] tracking-[-0.01em]">
                    {c.title}
                  </h3>
                  <p className="m-0 mt-3 text-[0.97rem] leading-relaxed text-background/65">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-6 border-t border-background/15 pt-8">
            <p className="m-0 font-serif text-[clamp(1.5rem,3vw,1.9rem)] tracking-[-0.01em]">
              One person. Real products. <em className="text-primary">A real sale.</em>
            </p>
            <a
              href="#contact"
              className="tap-area inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Say hello →
            </a>
          </div>
        </Reveal>
      </div>

      <LuffyFlex className="pointer-events-none absolute right-5 top-6 block h-[120px] w-[110px] [--luffy-scale:1.1] sm:right-14 sm:top-8 sm:h-[187px] sm:w-[173px] sm:[--luffy-scale:1.8]" />
    </section>
  );
}
