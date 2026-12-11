import { useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * Instrument Serif, drawn in pixels. The real text stays in the page (selectable, read by screen
 * readers and search engines, holding the exact layout) with its fill made transparent; a canvas on
 * top renders the same glyphs at 1/`px` resolution with hard edges, then scales them up.
 * On hover it resolves, block size stepping down to sharp text and back.
 */
export function PixelText({
  children,
  px,
  res = 15,
  as: Tag = "span",
  className,
  sharpen = true,
}: {
  children: string;
  /** fixed size of one pixel block, in CSS px (overrides res) */
  px?: number;
  /** pixel rows per em: the block size follows the font size, so it reads the same on any screen */
  res?: number;
  as?: ElementType;
  className?: string;
  /** resolve to sharp text on hover */
  sharpen?: boolean;
}) {
  const wrap = useRef<HTMLElement | null>(null);
  const src = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const level = useRef(0);
  const basePx = useRef(0);
  const anim = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    const el = wrap.current;
    const s = src.current;
    const c = canvas.current;
    if (!el || !s || !c) return;
    let alive = true;

    const off = document.createElement("canvas");
    const draw = (p: number) => {
      const w = s.offsetWidth;
      const h = s.offsetHeight;
      if (!w || !h || !probe.current) return;
      if (p <= 1) {
        el.classList.remove("is-pixel");
        c.style.visibility = "hidden";
        return;
      }
      const cs = getComputedStyle(s);
      const size = parseFloat(cs.fontSize);
      const tt = cs.textTransform;
      const raw = s.textContent ?? "";
      const text =
        tt === "uppercase" ? raw.toUpperCase() : tt === "lowercase" ? raw.toLowerCase() : raw;
      // the real baseline, read from the layout itself (an empty inline-block sits on it)
      const base = probe.current.offsetTop - s.offsetTop + probe.current.offsetHeight;
      const pad = Math.ceil(size * 0.25);
      const fw = w + pad * 2;
      const fh = h + pad * 2;
      // 1. draw the text sharp, at full size, exactly where the browser put it
      off.width = fw;
      off.height = fh;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.clearRect(0, 0, fw, fh);
      o.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      if ("letterSpacing" in o && cs.letterSpacing !== "normal")
        (o as unknown as { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      o.fillStyle = "#000";
      o.textBaseline = "alphabetic";
      o.fillText(text, pad, pad + base);
      const src = o.getImageData(0, 0, fw, fh).data;
      // 2. average each p×p block; a block is ink when enough of it is covered
      const cw = Math.ceil(fw / p);
      const ch = Math.ceil(fh / p);
      c.width = cw;
      c.height = ch;
      c.style.width = `${cw * p}px`;
      c.style.height = `${ch * p}px`;
      c.style.top = `${s.offsetTop - pad}px`;
      c.style.left = `${s.offsetLeft - pad}px`;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const out = ctx.createImageData(cw, ch);
      const d = out.data;
      for (let by = 0; by < ch; by++) {
        for (let bx = 0; bx < cw; bx++) {
          let sum = 0;
          let n = 0;
          const y1 = Math.min(fh, (by + 1) * p);
          const x1 = Math.min(fw, (bx + 1) * p);
          for (let y = by * p; y < y1; y++)
            for (let x = bx * p; x < x1; x++) {
              sum += src[(y * fw + x) * 4 + 3] ?? 0;
              n++;
            }
          if (n && sum / n > 255 * 0.26) d[(by * cw + bx) * 4 + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
      // 3. paint the mask in the text's own colour, alpha included (faint text stays faint)
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = cs.color;
      ctx.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "source-over";
      c.style.visibility = "visible";
      el.classList.add("is-pixel");
    };

    const redraw = () => {
      if (!alive) return;
      const size = parseFloat(getComputedStyle(s).fontSize) || 16;
      const next = px ?? Math.max(2, Math.round(size / res));
      if (!level.current || level.current === basePx.current) level.current = next;
      basePx.current = next;
      draw(level.current);
    };
    const fontSpec = () => {
      const cs = getComputedStyle(s);
      return `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    };
    void (document.fonts?.load(fontSpec(), s.textContent ?? "") ?? Promise.resolve())
      .catch(() => undefined)
      .then(() => document.fonts?.ready)
      .then(redraw);
    const ro = new ResizeObserver(redraw);
    ro.observe(s);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepTo = (target: number) => {
      clearInterval(anim.current);
      anim.current = setInterval(() => {
        const cur = level.current;
        if (cur === target) return clearInterval(anim.current);
        level.current = cur > target ? cur - 1 : cur + 1;
        draw(level.current);
      }, 55);
    };
    const enter = () => sharpen && !reduced && stepTo(1);
    const leave = () => sharpen && !reduced && stepTo(basePx.current);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      alive = false;
      ro.disconnect();
      clearInterval(anim.current);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [px, res, sharpen, children]);

  return (
    <Tag ref={wrap} className={cn("pixel-text", className)}>
      <span ref={src} className="pixel-text-src">
        {children}
        <span ref={probe} className="pixel-text-probe" aria-hidden="true" />
      </span>
      <canvas ref={canvas} aria-hidden="true" style={{ visibility: "hidden" }} />
    </Tag>
  );
}
