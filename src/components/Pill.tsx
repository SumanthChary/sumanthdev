import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The key idea of a headline sits in a soft, tinted shape with an emoji, so a skimmer reads the
 * point without reading the sentence. Sizes with the surrounding text (everything is in em).
 */
const tones = {
  warm: "border-primary/30 bg-gradient-to-b from-[oklch(0.965_0.035_70)] to-[oklch(0.925_0.06_58)] text-primary shadow-[0_0.08em_0.25em_-0.05em_oklch(0.618_0.203_34/0.35),inset_0_1px_0_oklch(1_0_0/0.7)]",
  ink: "border-black bg-gradient-to-b from-[oklch(0.27_0.015_55)] to-foreground text-background shadow-[0_0.08em_0.25em_-0.05em_oklch(0_0_0/0.45)]",
  danger:
    "border-primary/50 bg-gradient-to-b from-[oklch(0.3_0.06_35)] to-[oklch(0.23_0.05_35)] text-[oklch(0.78_0.14_45)] shadow-[0_0_1em_-0.2em_oklch(0.618_0.203_34/0.6)]",
  glass: "border-background/20 bg-background/10 text-background not-italic shadow-none",
} as const;

export function Pill({
  emoji,
  icon,
  tone = "warm",
  children,
  className,
}: {
  emoji?: string;
  /** a drawn mark instead of an emoji */
  icon?: ReactNode;
  tone?: keyof typeof tones;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.22em] rounded-[0.42em] border px-[0.28em] pb-[0.06em] pt-[0.02em] align-baseline italic",
        tones[tone],
        className,
      )}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="inline-flex translate-y-[0.04em] text-[0.86em] not-italic"
        >
          {icon}
        </span>
      )}
      {!icon && emoji && (
        <span aria-hidden="true" className="translate-y-[0.02em] text-[0.78em] not-italic">
          {emoji}
        </span>
      )}
      {children}
    </span>
  );
}
