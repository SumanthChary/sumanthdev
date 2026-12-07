import { useId, useState } from "react";

/**
 * A code-built illustration of what PostPro AI does: the same idea in a generic AI voice and in
 * a voice learned from someone's real posts. The slider is the "voice match" strength.
 * Sample text only, no model runs here, and the card says so.
 */
const GENERIC =
  "Excited to announce that I'm thrilled to share a game-changing update. Let's unlock synergy together.";
const STEPS = [
  { upTo: 33, text: GENERIC },
  {
    upTo: 66,
    text: "Excited to share an update: it's live. It broke twice, and I fixed it twice.",
  },
  {
    upTo: 100,
    text: "Shipped it last night. It broke twice, I fixed it twice, and now it's live.",
  },
];

export function VoiceMatchDemo() {
  const [v, setV] = useState(72);
  const id = useId();
  const step = STEPS.find((s) => v <= s.upTo) ?? STEPS[2]!;
  const stage = STEPS.indexOf(step);

  return (
    <div className="relative flex h-full flex-col rounded-[26px] border border-border-strong bg-card p-6 shadow-[0_20px_40px_-28px_oklch(0.3_0.04_50/0.35)] sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="mono-label m-0 text-[0.62rem] text-brown-soft">PostPro AI · voice match</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[oklch(0.5_0.15_145)]">
          <span className="size-1.5 rounded-full bg-[oklch(0.7_0.18_145)]" />
          Runs in your browser
        </span>
      </div>
      <h3 className="mt-4 text-[clamp(1.7rem,3vw,2.1rem)] font-normal leading-[1.1] tracking-[-0.01em]">
        Same idea. <em>Your</em> voice.
      </h3>
      <p className="m-0 mt-2 text-[0.92rem] leading-relaxed text-brown">
        Slide from generic AI to a voice learned from someone's real posts.
      </p>

      <div className="mt-5 rounded-2xl border border-border-strong bg-background/70 p-4 text-[0.95rem] leading-relaxed">
        <p className="mono-label m-0 mb-2 text-[0.58rem] text-brown-soft">Generic AI</p>
        <p
          className={`m-0 transition-colors duration-500 ${
            stage > 0 ? "text-brown-soft line-through decoration-primary/70" : "text-foreground"
          }`}
        >
          {GENERIC}
        </p>
      </div>

      <p aria-hidden="true" className="my-2 text-center text-primary">
        ↓
      </p>

      <div
        className={`rounded-2xl border p-4 text-[0.95rem] leading-relaxed transition-colors duration-500 ${
          stage === 2
            ? "border-primary/45 bg-primary/[0.06]"
            : "border-border-strong bg-background/70"
        }`}
      >
        <p
          className={`mono-label m-0 mb-2 text-[0.58rem] ${stage === 2 ? "text-primary" : "text-brown-soft"}`}
        >
          Matched to your writing · {v}% voice
        </p>
        <p
          key={stage}
          className="animate-fade-rise m-0 min-h-[3.2em] text-foreground"
          aria-live="polite"
        >
          {step.text}
        </p>
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        <label htmlFor={id} className="mono-label shrink-0 text-[0.58rem] text-brown-soft">
          Generic
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(Number(e.target.value))}
          aria-label="Voice match strength"
          className="h-2 w-full cursor-pointer accent-[var(--primary)]"
        />
        <span aria-hidden="true" className="mono-label shrink-0 text-[0.58rem] text-primary">
          You
        </span>
      </div>
      <p className="m-0 mt-4 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-brown-soft">
        Sample text. The real product learns from your own posts.
      </p>
    </div>
  );
}
