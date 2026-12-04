import { useEffect } from "react";

/**
 * Lenis smooth scrolling, tuned for response as much as for glide:
 * a 0.9 s ease-out-quart reaches half of a mouse-wheel tick in ~130 ms (the old 1.15 s cubic
 * took ~230 ms and felt floaty), while staying continuous when ticks arrive back to back.
 * Off for reduced motion. Touch keeps native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let cancelled = false;
    let cleanup = () => {};

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 0.9,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        // in-page links glide under the fixed header instead of jumping
        anchors: true,
      });
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      // While a dialog or the mobile menu locks the body, the page behind must not scroll.
      const sync = () => {
        const locked =
          document.body.hasAttribute("data-scroll-locked") ||
          document.body.style.overflow === "hidden";
        if (locked) lenis.stop();
        else lenis.start();
      };
      const mo = new MutationObserver(sync);
      mo.observe(document.body, {
        attributes: true,
        attributeFilter: ["style", "data-scroll-locked"],
      });
      sync();

      cleanup = () => {
        mo.disconnect();
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  return null;
}
