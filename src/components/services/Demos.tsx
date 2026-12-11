import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The "aha" demos, one per service. Every one is a labelled sample built in code: a made-up
 * business, no real customer, no audio. They show what the service does, step by step, and
 * respect reduced motion by starting on the finished state.
 */

function useSteps(len: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(len - 1);
      setPlaying(false);
    }
  }, [len]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => setStep((s) => Math.min(len - 1, s + 1)), ms);
    return () => window.clearInterval(id);
  }, [playing, visible, len, ms]);

  const replay = useCallback(() => {
    setStep(0);
    setPlaying(true);
  }, []);
  return { ref, step, setStep, playing, setPlaying, replay, done: step >= len - 1 };
}

function DemoShell({
  label,
  children,
  footer,
}: {
  label: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-border-strong bg-card shadow-[var(--shadow-float)]">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-background px-4 py-2.5">
        <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {label}
        </span>
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-brown-soft">
          Sample, not a real client
        </span>
      </div>
      {children}
      {footer && <div className="border-t border-border bg-background px-4 py-3">{footer}</div>}
    </div>
  );
}

function ReplayBar({
  done,
  playing,
  onReplay,
  onToggle,
  hint,
}: {
  done: boolean;
  playing: boolean;
  onReplay: () => void;
  onToggle: () => void;
  hint: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="m-0 text-[0.8rem] text-brown">{hint}</p>
      <button
        type="button"
        onClick={done ? onReplay : onToggle}
        className="shrink-0 rounded-full border border-border-strong px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        {done ? "Replay ↺" : playing ? "Pause ❚❚" : "Play ▶"}
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------- 01 website */

export function WebsiteDemo() {
  const [good, setGood] = useState(true);
  const [calling, setCalling] = useState(false);
  useEffect(() => {
    if (!calling) return;
    const id = window.setTimeout(() => setCalling(false), 2200);
    return () => window.clearTimeout(id);
  }, [calling]);

  return (
    <DemoShell
      label="Same salon, two websites"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="m-0 text-[0.8rem] text-brown">
            {good ? "Tap the call button." : "Try finding the phone number."}
          </p>
          <div className="flex rounded-full border border-border-strong p-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
            {[
              [false, "Typical"],
              [true, "Built to convert"],
            ].map(([v, l]) => (
              <button
                key={String(l)}
                type="button"
                aria-pressed={good === v}
                onClick={() => setGood(v as boolean)}
                className={cn(
                  "rounded-full px-3 py-1.5 transition-colors",
                  good === v ? "bg-foreground text-background" : "text-brown hover:text-foreground",
                )}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="grid place-items-center bg-[oklch(0.955_0.02_80)] dark:bg-[oklch(0.2_0.012_80)] px-4 py-7">
        <div className="relative h-[430px] w-[220px] overflow-hidden rounded-[30px] border-[7px] border-foreground bg-background shadow-[0_30px_50px_-28px_oklch(0.3_0.04_50/0.6)]">
          {good ? (
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-border px-3 py-2">
                <span className="font-serif text-[0.95rem] italic">Bloom Salon</span>
                <span className="rounded-full bg-[oklch(0.93_0.07_150)] px-2 py-0.5 font-mono text-[0.5rem] uppercase text-[oklch(0.4_0.1_150)]">
                  Open now
                </span>
              </div>
              <div className="bloom-peach px-3 pb-4 pt-5">
                <p className="m-0 font-serif text-[1.35rem] leading-[1.1]">
                  Hair you love, <em className="text-primary">booked in 30 seconds.</em>
                </p>
                <p className="m-0 mt-2 text-[0.62rem] leading-snug text-brown">
                  Walk-ins welcome. Same-day slots most days.
                </p>
              </div>
              <div className="space-y-1.5 px-3 py-3">
                <div className="flex items-center gap-1.5 text-[0.62rem]">
                  <span className="text-[oklch(0.75_0.16_75)]" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="text-brown">"Best cut I've had." (sample review)</span>
                </div>
                <div className="rounded-lg border border-border bg-card px-2.5 py-2 text-[0.6rem] text-brown">
                  Cut and style · from a clear, visible price
                </div>
              </div>
              <div className="mt-auto grid grid-cols-2 gap-2 border-t border-border bg-background p-2.5">
                <button
                  type="button"
                  onClick={() => setCalling(true)}
                  className="rounded-full bg-primary px-2 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.06em] text-primary-foreground"
                >
                  📞 Call now
                </button>
                <button
                  type="button"
                  className="rounded-full bg-foreground px-2 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.06em] text-background"
                >
                  Book online
                </button>
              </div>
              {calling && (
                <div className="absolute inset-0 grid place-items-center bg-foreground/90 text-center text-background">
                  <div>
                    <p className="m-0 text-3xl">📞</p>
                    <p className="m-0 mt-2 font-serif text-lg">Calling Bloom Salon…</p>
                    <p className="m-0 mt-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] opacity-70">
                      One tap. No hunting.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full bg-white px-3 pt-4 text-[0.58rem] leading-relaxed text-[oklch(0.5_0_0)]">
              <p className="m-0 text-center text-[0.8rem] font-bold text-[oklch(0.35_0.1_250)]">
                Welcome to Bloom Salon
              </p>
              <div className="mx-auto mt-3 h-16 w-full bg-[oklch(0.88_0.01_250)]" />
              <p className="m-0 mt-3">
                We are a full service salon dedicated to providing quality services to all of our
                valued clients since many years. Our team of professionals is committed to
                excellence in everything we do and strives to exceed expectations always.
              </p>
              <p className="m-0 mt-2">About us | Services | Gallery | Blog | Links | Contact</p>
              <p className="m-0 mt-2 text-[0.5rem] opacity-60">
                © Bloom Salon. All rights reserved. Tel: 555-0142 (tiny, in the footer)
              </p>
            </div>
          )}
        </div>
      </div>
    </DemoShell>
  );
}

/* ----------------------------------------------------------------- 02 chat */

type Msg = { from: "system" | "customer" | "bot" | "owner"; text: string };
const CHAT: Msg[] = [
  { from: "system", text: "Missed call · 9:14 pm" },
  {
    from: "bot",
    text: "Hi, sorry we missed your call at Fresh Cuts. I can help right here. What do you need?",
  },
  { from: "customer", text: "Can I book a trim tomorrow morning?" },
  { from: "bot", text: "Yes. 9:30 or 11:00 are free. Which suits you?" },
  { from: "customer", text: "9:30 please" },
  { from: "bot", text: "Booked for 9:30 tomorrow. I'll send a reminder. See you then." },
  { from: "owner", text: "New booking: trim, tomorrow 9:30. No reply needed from you." },
];

export function ChatDemo() {
  const s = useSteps(CHAT.length, 1500);
  return (
    <div ref={s.ref}>
      <DemoShell
        label="Missed call to booked, on WhatsApp"
        footer={
          <ReplayBar
            done={s.done}
            playing={s.playing}
            onReplay={s.replay}
            onToggle={() => s.setPlaying((p) => !p)}
            hint="From missed call to booking, while the owner sleeps."
          />
        }
      >
        <div className="flex h-[400px] flex-col justify-end gap-2 bg-[oklch(0.955_0.02_100)] dark:bg-[oklch(0.2_0.012_100)] px-4 py-4">
          {CHAT.slice(0, s.step + 1).map((m, i) => {
            if (m.from === "system")
              return (
                <p
                  key={i}
                  className="animate-fade-rise m-0 self-center rounded-full bg-background px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-[oklch(0.5_0.18_27)] shadow-sm"
                >
                  📵 {m.text}
                </p>
              );
            if (m.from === "owner")
              return (
                <div
                  key={i}
                  className="animate-fade-rise mt-1 rounded-xl border border-primary/30 bg-background px-3 py-2.5 shadow-sm"
                >
                  <p className="m-0 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-primary">
                    🔔 Alert to the owner
                  </p>
                  <p className="m-0 mt-1 text-[0.8rem] leading-snug">{m.text}</p>
                </div>
              );
            const bot = m.from === "bot";
            return (
              <p
                key={i}
                className={cn(
                  "animate-fade-rise m-0 max-w-[82%] rounded-2xl px-3.5 py-2 text-[0.84rem] leading-snug shadow-sm",
                  bot
                    ? "self-end rounded-br-sm bg-[oklch(0.9_0.09_150)] text-[oklch(0.25_0.05_150)]"
                    : "self-start rounded-bl-sm bg-background text-foreground",
                )}
              >
                {m.text}
              </p>
            );
          })}
        </div>
      </DemoShell>
    </div>
  );
}

/* ------------------------------------------------------------------ 03 voice */

type Line = { who: "ai" | "caller"; text: string };
const CALLS: { key: string; tab: string; lines: Line[]; result: { tag: string; body: string } }[] =
  [
    {
      key: "emergency",
      tab: "Emergency",
      lines: [
        {
          who: "ai",
          text: "Thanks for calling Metro Plumbing. I'm the virtual receptionist. How can I help?",
        },
        { who: "caller", text: "My kitchen sink is leaking badly." },
        { who: "ai", text: "I'm sorry. Is water flooding right now, or is it a slow drip?" },
        { who: "caller", text: "It's flooding, it's all over the floor." },
        { who: "ai", text: "That's an emergency. I'm connecting you to the on-call plumber now." },
      ],
      result: {
        tag: "🚨 Emergency · forwarded to the owner",
        body: "Summary sent: kitchen sink flooding, caller waiting on the line.",
      },
    },
    {
      key: "booking",
      tab: "Routine booking",
      lines: [
        {
          who: "ai",
          text: "Thanks for calling Metro Plumbing. I'm the virtual receptionist. How can I help?",
        },
        { who: "caller", text: "I'd like a quote to replace a water heater." },
        { who: "ai", text: "Happy to help. Is this a house or a flat, and what day suits you?" },
        { who: "caller", text: "A house. Thursday afternoon." },
        {
          who: "ai",
          text: "Thursday at 2 pm is free. I've booked it and I'll text you to confirm.",
        },
      ],
      result: {
        tag: "📅 Booked · Thursday 2 pm",
        body: "Summary sent: water heater quote, house, confirmation text queued.",
      },
    },
  ];

export function VoiceDemo() {
  const [which, setWhich] = useState(0);
  const call = CALLS[which]!;
  const s = useSteps(call.lines.length + 1, 1900);
  const switchTo = (i: number) => {
    setWhich(i);
    s.replay();
  };
  const last = s.step < call.lines.length ? call.lines[s.step] : undefined;
  const speaking = !s.done && last?.who === "ai";

  return (
    <div ref={s.ref}>
      <DemoShell
        label="An AI receptionist on a live call"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-full border border-border-strong p-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
              {CALLS.map((c, i) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={which === i}
                  onClick={() => switchTo(i)}
                  className={cn(
                    "rounded-full px-3 py-1.5 transition-colors",
                    which === i
                      ? "bg-foreground text-background"
                      : "text-brown hover:text-foreground",
                  )}
                >
                  {c.tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={s.done ? s.replay : () => s.setPlaying((p) => !p)}
              className="rounded-full border border-border-strong px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.done ? "Replay ↺" : s.playing ? "Pause ❚❚" : "Play ▶"}
            </button>
          </div>
        }
      >
        <div className="flex h-[400px] flex-col bg-foreground text-background">
          <div className="flex items-center justify-between border-b border-background/15 px-4 py-3">
            <div>
              <p className="m-0 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-background/60">
                Incoming call · after hours
              </p>
              <p className="m-0 mt-0.5 font-serif text-[1.1rem]">Metro Plumbing</p>
            </div>
            <div className="flex h-8 items-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, i) => (
                <i
                  key={i}
                  className={`block w-[3px] rounded-full bg-primary ${speaking ? "svc-wave" : ""}`}
                  style={
                    speaking
                      ? { height: "100%", animationDelay: `${i * 0.09}s` }
                      : { height: "100%", transform: "scaleY(0.2)" }
                  }
                />
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 py-4">
            {call.lines.slice(0, s.step + 1).map((l, i) => (
              <p
                key={`${call.key}-${i}`}
                className={cn(
                  "animate-fade-rise m-0 max-w-[88%] rounded-2xl px-3.5 py-2 text-[0.84rem] leading-snug",
                  l.who === "ai"
                    ? "self-start rounded-bl-sm bg-primary/90 text-primary-foreground"
                    : "self-end rounded-br-sm bg-background/12 text-background",
                )}
              >
                <span className="mb-0.5 block font-mono text-[0.5rem] uppercase tracking-[0.12em] opacity-70">
                  {l.who === "ai" ? "AI receptionist" : "Caller"}
                </span>
                {l.text}
              </p>
            ))}
            {s.step >= call.lines.length && (
              <div className="animate-fade-rise rounded-xl border border-background/25 bg-background/10 px-3.5 py-3">
                <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[oklch(0.82_0.1_55)]">
                  {call.result.tag}
                </p>
                <p className="m-0 mt-1 text-[0.82rem] leading-snug text-background/85">
                  {call.result.body}
                </p>
              </div>
            )}
          </div>
        </div>
      </DemoShell>
    </div>
  );
}

/* ---------------------------------------------------------------- 04 system */

const PATH = [
  {
    emoji: "📥",
    title: "Enquiry captured",
    when: "The moment it arrives",
    msg: 'New enquiry from your website form: Priya, "I need a quote for bridal makeup." Saved with its source and the time.',
  },
  {
    emoji: "⚡",
    title: "Instant reply",
    when: "Within seconds",
    msg: '"Hi Priya, thanks for reaching out. Here are our packages, and a link to book a call." Sent while you are with another customer.',
  },
  {
    emoji: "🔁",
    title: "Follow-ups",
    when: "Day 2 and day 5",
    msg: "No reply yet? A friendly nudge goes out on day 2, a last check-in on day 5. It stops the moment she answers.",
  },
  {
    emoji: "⭐",
    title: "Review request",
    when: "After the job",
    msg: '"Thanks for choosing us, Priya. Would you leave a quick Google review?" Asked at the right moment, only after a finished job.',
  },
  {
    emoji: "📊",
    title: "Weekly report",
    when: "Every week",
    msg: "A short report: enquiries in, replies sent, bookings made, reviews asked. Plain language, no dashboards to learn.",
  },
];

export function SystemDemo() {
  const s = useSteps(PATH.length, 2600);
  const cur = PATH[s.step]!;
  return (
    <div ref={s.ref}>
      <DemoShell
        label="One enquiry, followed all the way"
        footer={
          <ReplayBar
            done={s.done}
            playing={s.playing}
            onReplay={s.replay}
            onToggle={() => s.setPlaying((p) => !p)}
            hint="Tap any step to see what happens there."
          />
        }
      >
        <div className="bg-background px-4 py-5">
          <ol className="m-0 flex list-none items-start justify-between p-0">
            {PATH.map((p, i) => (
              <li key={p.title} className="relative flex flex-1 flex-col items-center">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute right-1/2 top-[19px] h-px w-full transition-colors duration-500",
                      i <= s.step ? "bg-primary" : "bg-border-strong",
                    )}
                  />
                )}
                <button
                  type="button"
                  onClick={() => {
                    s.setPlaying(false);
                    s.setStep(i);
                  }}
                  aria-label={p.title}
                  aria-current={i === s.step ? "step" : undefined}
                  className={cn(
                    "relative z-10 grid size-10 place-items-center rounded-full border text-[1.05rem] transition-all duration-500",
                    i === s.step
                      ? "scale-110 border-primary bg-primary/10 shadow-[0_8px_18px_-8px_oklch(0.618_0.203_34/0.6)]"
                      : i < s.step
                        ? "border-primary bg-card"
                        : "border-border-strong bg-card opacity-70",
                  )}
                >
                  {p.emoji}
                </button>
                <span
                  className={cn(
                    "mt-2 hidden text-center font-mono text-[0.52rem] uppercase leading-tight tracking-[0.06em] sm:block",
                    i === s.step ? "text-primary" : "text-brown-soft",
                  )}
                >
                  {p.title}
                </span>
              </li>
            ))}
          </ol>
          <div
            key={s.step}
            className="animate-fade-rise mt-6 min-h-[210px] rounded-2xl border border-border-strong bg-card p-5"
          >
            <p className="m-0 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-primary">
              Step {s.step + 1} of {PATH.length} · {cur.when}
            </p>
            <p className="m-0 mt-2 font-serif text-[1.6rem] leading-tight">
              {cur.emoji} {cur.title}
            </p>
            <p className="m-0 mt-3 text-[0.92rem] leading-relaxed text-brown">{cur.msg}</p>
          </div>
        </div>
      </DemoShell>
    </div>
  );
}
