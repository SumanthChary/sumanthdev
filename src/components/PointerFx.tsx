import { useEffect, useRef } from "react";

/**
 * A hairline progress bar at the very top that tracks how far you've read, free of React state
 */
export function PointerFx() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Chromium/Safari run the bar from a CSS scroll timeline (no JavaScript at all while scrolling)
    if (typeof CSS !== "undefined" && CSS.supports?.("animation-timeline: scroll()")) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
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

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-primary"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
