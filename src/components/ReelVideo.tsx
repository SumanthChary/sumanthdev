import { useEffect, useRef } from "react";

/** A muted demo loop: plays only while on screen, never for reduced-motion visitors. */
export function ReelVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster?: string | undefined;
  label: string;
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
      { threshold: 0.25 },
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
      className="block h-auto w-full rounded-lg border border-border bg-frame"
    />
  );
}
