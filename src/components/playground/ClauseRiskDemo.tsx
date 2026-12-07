import { useState } from "react";

/**
 * A code-built illustration of LegalDeep AI's clause-risk view: tap a highlighted clause and the
 * product explains it in plain words. Sample contract and sample output, no analysis runs here.
 */
const CLAUSES = [
  {
    quote: "The Supplier shall be liable for all indirect and consequential losses without limit",
    level: "High risk",
    tag: "Uncapped liability",
    plain: "You could owe far more than the contract is worth.",
    fix: "Ask for a cap at the fees paid.",
    tone: "bg-primary/15 border-primary",
  },
  {
    quote: "renews automatically for 12 months unless cancelled 90 days before the end of the term",
    level: "Medium risk",
    tag: "Auto-renewal",
    plain: "Miss the window and you are locked in for another year.",
    fix: "Ask for 30 days notice, or a reminder before it renews.",
    tone: "bg-[oklch(0.85_0.12_85/0.35)] border-[oklch(0.7_0.14_80)]",
  },
  {
    quote: "Payment is due within 7 days of invoice",
    level: "Low risk",
    tag: "Short payment window",
    plain: "Tight, but common. Check you can pay that fast.",
    fix: "Net 30 is easier to live with if you can get it.",
    tone: "bg-[oklch(0.88_0.08_145/0.4)] border-[oklch(0.65_0.14_145)]",
  },
] as const;

export function ClauseRiskDemo() {
  const [active, setActive] = useState(0);
  const c = CLAUSES[active]!;

  const mark = (i: number) => (
    <span
      role="button"
      tabIndex={0}
      onClick={() => setActive(i)}
      onMouseEnter={() => setActive(i)}
      onFocus={() => setActive(i)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive(i);
        }
      }}
      aria-pressed={active === i}
      className={`cursor-pointer rounded-[3px] border-b-2 px-0.5 transition-all duration-300 [box-decoration-break:clone] ${CLAUSES[i]!.tone} ${
        active === i
          ? "shadow-[0_0_0_3px_oklch(0.618_0.203_34/0.15)]"
          : "opacity-80 hover:opacity-100"
      }`}
    >
      {CLAUSES[i]!.quote}
    </span>
  );

  return (
    <div className="relative flex h-full flex-col rounded-[26px] border border-border-strong bg-card p-6 shadow-[0_20px_40px_-28px_oklch(0.3_0.04_50/0.35)] sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="mono-label m-0 text-[0.62rem] text-brown-soft">LegalDeep AI · clause risk</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[oklch(0.5_0.15_145)]">
          <span className="size-1.5 rounded-full bg-[oklch(0.7_0.18_145)]" />
          Tap a clause
        </span>
      </div>
      <h3 className="mt-4 text-[clamp(1.7rem,3vw,2.1rem)] font-normal leading-[1.1] tracking-[-0.01em]">
        Find the clause that <em>bites.</em>
      </h3>
      <p className="m-0 mt-2 text-[0.92rem] leading-relaxed text-brown">
        Tap a highlight. This is how the product explains a risk in plain words.
      </p>

      <div className="mt-5 text-[0.9rem] leading-[1.85] text-brown">
        <p className="m-0">
          12.3 Either party may terminate this Agreement with thirty days written notice. {mark(0)},
          arising from any breach.
        </p>
        <p className="m-0 mt-2">
          12.4 This Agreement {mark(1)}. {mark(2)}.
        </p>
      </div>

      <div
        key={active}
        aria-live="polite"
        className="animate-fade-rise mt-6 rounded-2xl bg-foreground p-4 pt-4 text-[0.9rem] leading-relaxed text-background shadow-[0_24px_40px_-24px_oklch(0_0_0/0.6)]"
      >
        <p className="mono-label m-0 mb-1.5 text-[0.58rem] text-[oklch(0.78_0.14_45)]">
          {c.level} · {c.tag}
        </p>
        <p className="m-0">
          {c.plain} <em className="font-serif text-[1.1rem] text-background">{c.fix}</em>
        </p>
      </div>
      <p className="m-0 mt-4 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-brown-soft">
        Sample contract and output. The real product reads your own file.
      </p>
    </div>
  );
}
