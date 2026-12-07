import { useEffect, useRef } from "react";
import sheet from "@/assets/media/luffy-sheet.webp";

const FRAME_W = 96;
const FRAME_H = 104;

/**
 * One looping row of the Luffy sprite sheet (8 columns × 9 rows of 96 × 104 frames).
 * Plays only while it is on screen; a still frame for visitors who prefer reduced motion.
 * Size it from the outside: the wrapper is sized by `className`, the sprite scales with
 * the `--luffy-scale` custom property (default 1.8).
 */
export function LuffySprite({
  row,
  frames,
  fps = 6,
  className,
}: {
  row: number;
  frames: number;
  fps?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let timer = 0;
    const tick = () => {
      frame = (frame + 1) % frames;
      el.style.backgroundPosition = `${-frame * FRAME_W}px ${-row * FRAME_H}px`;
    };
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting) timer = window.setInterval(tick, 1000 / fps);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [row, frames, fps]);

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
          backgroundPosition: `0px ${-row * FRAME_H}px`,
          imageRendering: "pixelated",
          transform: "scale(var(--luffy-scale, 1.8))",
        }}
      />
    </span>
  );
}
