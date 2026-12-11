import { useCallback, useEffect, useRef, useState } from "react";
import { hueColor, useBiz } from "@/components/biz/biz";

/**
 * "Call" a sample AI receptionist for the visitor's business. It speaks out loud with the
 * browser's own voice (Web Speech API), the visitor answers by tapping replies, and it ends with
 * the summary the owner would get. Nothing is recorded or sent anywhere.
 */
type Line = { who: "ai" | "you"; text: string };
type Node = {
  say: (b: ReturnType<typeof useBiz>) => string;
  replies: [string, string][];
  end?: "booked" | "urgent" | "info";
};

const script: Record<string, Node> = {
  start: {
    say: (b) =>
      `Thanks for calling ${b.name}, this is the virtual receptionist. How can I help you today?`,
    replies: [
      ["book", "I'd like to book"],
      ["urgent", "It's urgent"],
      ["price", "How much does it cost?"],
    ],
  },
  book: {
    say: (b) => `Happy to help. I have ${b.t.slot} free. Shall I book that ${b.t.booking} for you?`,
    replies: [
      ["confirm", "Yes, book it"],
      ["later", "Anything later?"],
    ],
  },
  later: {
    say: (b) => `No problem. I can also do ${b.t.slot2}. Does that work?`,
    replies: [
      ["confirm2", "Perfect, book it"],
      ["human", "I'd rather speak to someone"],
    ],
  },
  confirm: {
    say: (b) =>
      `Done. You're booked for ${b.t.slot}. I've sent the details to your WhatsApp. Thanks for calling ${b.name}, have a lovely day!`,
    replies: [],
    end: "booked",
  },
  confirm2: {
    say: (b) =>
      `Done. You're booked for ${b.t.slot2}. I've sent the details to your WhatsApp. Thanks for calling ${b.name}!`,
    replies: [],
    end: "booked",
  },
  urgent: {
    say: () =>
      "I'm sorry to hear that. I'm putting you through to the owner right now, and I've sent them your number and what's happening, so they can call you back within minutes if they're on another line.",
    replies: [],
    end: "urgent",
  },
  human: {
    say: (b) =>
      `Of course. I've let the team at ${b.name} know, and someone will call you back shortly. Is this the best number to reach you?`,
    replies: [],
    end: "info",
  },
  price: {
    say: (b) =>
      `It depends on what you need, so I'll send the full price list for ${b.t.offers.join(", ")} to your WhatsApp right now. Would you like to book while we're talking?`,
    replies: [
      ["book", "Yes, let's book"],
      ["bye", "No thanks, just looking"],
    ],
  },
  bye: {
    say: (b) => `No problem at all. The price list is on its way. Thanks for calling ${b.name}!`,
    replies: [],
    end: "info",
  },
};

/** Two-tone ring (UK/India style) from an oscillator, so no audio file is needed. */
function ring(ctx: AudioContext, times: number) {
  const now = ctx.currentTime;
  for (let r = 0; r < times; r++) {
    for (const f of [400, 450]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = f;
      o.connect(g).connect(ctx.destination);
      const t0 = now + r * 1.6;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.05, t0 + 0.02);
      g.gain.setValueAtTime(0.05, t0 + 0.4);
      g.gain.linearRampToValueAtTime(0, t0 + 0.42);
      g.gain.setValueAtTime(0, t0 + 0.6);
      g.gain.linearRampToValueAtTime(0.05, t0 + 0.62);
      g.gain.setValueAtTime(0.05, t0 + 1.0);
      g.gain.linearRampToValueAtTime(0, t0 + 1.02);
      o.start(t0);
      o.stop(t0 + 1.1);
    }
  }
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const vs = window.speechSynthesis?.getVoices() ?? [];
  const pref = ["en-IN", "en-GB", "en-US"];
  for (const lang of pref) {
    const v =
      vs.find(
        (x) => x.lang === lang && /female|samantha|google|natural|aria|jenny/i.test(x.name),
      ) ?? vs.find((x) => x.lang === lang);
    if (v) return v;
  }
  return vs.find((x) => x.lang.startsWith("en"));
}

export function CallDemo({ compact }: { compact?: boolean }) {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  const [state, setState] = useState<"idle" | "ringing" | "live" | "ended">("idle");
  const [lines, setLines] = useState<Line[]>([]);
  const [node, setNode] = useState("start");
  const [speaking, setSpeaking] = useState(false);
  const [sound, setSound] = useState(true);
  const [secs, setSecs] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* ignore */
    }
  };
  useEffect(() => clear, []);

  useEffect(() => {
    if (state !== "live") return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [state]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const speak = useCallback((text: string, done: () => void) => {
    setSpeaking(true);
    const finish = () => {
      setSpeaking(false);
      done();
    };
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!soundRef.current || !synth) {
      timers.current.push(setTimeout(finish, Math.min(4200, 900 + text.length * 38)));
      return;
    }
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice();
      if (v) u.voice = v;
      u.rate = 1.02;
      u.pitch = 1.05;
      let ended = false;
      const once = () => {
        if (ended) return;
        ended = true;
        finish();
      };
      u.onend = once;
      u.onerror = once;
      // some browsers never fire onend: fall back to a timer
      timers.current.push(setTimeout(once, 2500 + text.length * 90));
      synth.speak(u);
    } catch {
      timers.current.push(setTimeout(finish, 900 + text.length * 38));
    }
  }, []);

  const goTo = useCallback(
    (key: string) => {
      const n = script[key]!;
      setNode(key);
      const text = n.say(b);
      setLines((l) => [...l, { who: "ai", text }]);
      speak(text, () => {
        if (n.end) timers.current.push(setTimeout(() => setState("ended"), 700));
      });
    },
    [b, speak],
  );

  const start = () => {
    clear();
    setLines([]);
    setSecs(0);
    setNode("start");
    setState("ringing");
    try {
      // warm up voices list (Chrome loads them lazily)
      window.speechSynthesis?.getVoices();
      if (soundRef.current) {
        const AC =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AC();
        ring(ctx, 2);
        timers.current.push(setTimeout(() => void ctx.close(), 3600));
      }
    } catch {
      /* no audio: still works silently */
    }
    timers.current.push(
      setTimeout(() => {
        setState("live");
        goTo("start");
      }, 3000),
    );
  };

  const reply = (key: string, label: string) => {
    if (speaking) {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        /* ignore */
      }
    }
    setLines((l) => [...l, { who: "you", text: label }]);
    timers.current.push(setTimeout(() => goTo(key), 450));
  };

  const hangUp = () => {
    clear();
    setSpeaking(false);
    setState(lines.length > 1 ? "ended" : "idle");
  };

  const current = script[node]!;
  const mm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div
      className={`relative overflow-hidden rounded-[30px] bg-[linear-gradient(170deg,#1d1b20,#0c0b0d)] text-white shadow-[0_50px_90px_-40px_oklch(0.3_0.04_50/0.8)] ${compact ? "" : "min-h-[520px]"}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-colors duration-700"
        style={{ background: accent }}
      />
      <div className="relative flex items-center justify-between px-5 pt-4 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-white/50">
        <span>Sample · AI receptionist demo</span>
        <button
          type="button"
          onClick={() => setSound((s) => !s)}
          className="rounded-full border border-white/15 px-2.5 py-1 text-white/70 transition-colors hover:text-white"
          aria-pressed={sound}
        >
          {sound ? "🔊 Sound on" : "🔇 Sound off"}
        </button>
      </div>

      {state === "idle" && (
        <div className="relative flex flex-col items-center px-6 pb-10 pt-10 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-white/10 text-3xl">
            {b.t.emoji}
          </span>
          <p className="m-0 mt-5 font-serif text-[clamp(1.8rem,3.4vw,2.4rem)] leading-tight">
            Call {b.name}'s
            <br />
            <em className="italic" style={{ color: hueColor(b.t.hue, 0.78, 0.14) }}>
              AI receptionist.
            </em>
          </p>
          <p className="m-0 mt-3 max-w-[34ch] text-[0.9rem] leading-relaxed text-white/65">
            It picks up, talks, books and forwards emergencies. Turn your sound on and play the
            caller.
          </p>
          <button
            type="button"
            onClick={start}
            className="group mt-8 flex items-center gap-3 rounded-full bg-[#22c55e] py-2 pl-2 pr-6 font-mono text-[0.76rem] uppercase tracking-[0.08em] text-[#052e14] shadow-[0_16px_40px_-12px_rgba(34,197,94,0.7)] transition-transform active:scale-95"
          >
            <span className="grid size-11 place-items-center rounded-full bg-[#052e14] text-lg text-[#22c55e] transition-transform group-hover:rotate-12">
              📞
            </span>
            Call now
          </button>
        </div>
      )}

      {state === "ringing" && (
        <div className="relative flex flex-col items-center px-6 pb-12 pt-12 text-center">
          <span className="relative grid size-24 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]/25" />
            <span className="absolute inset-3 animate-ping rounded-full bg-[#22c55e]/25 [animation-delay:0.4s]" />
            <span className="relative grid size-20 place-items-center rounded-full bg-white/10 text-3xl">
              {b.t.emoji}
            </span>
          </span>
          <p className="m-0 mt-6 font-serif text-[2rem]">{b.name}</p>
          <p className="m-0 mt-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/55">
            Ringing…
          </p>
          <button
            type="button"
            onClick={hangUp}
            className="mt-10 grid size-14 place-items-center rounded-full bg-[#ef4444] text-xl"
            aria-label="Hang up"
          >
            ✕
          </button>
        </div>
      )}

      {state === "live" && (
        <div className="relative flex flex-col px-5 pb-5 pt-4">
          <div className="flex items-center justify-between">
            <span>
              <span className="block font-serif text-[1.4rem] leading-tight">{b.name}</span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#4ade80]">
                ● Connected · {mm}
              </span>
            </span>
            <span className="flex h-9 items-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  className={`w-[3px] rounded-full bg-white transition-transform duration-300 ${speaking ? "svc-wave" : ""}`}
                  style={
                    speaking
                      ? { height: "100%", animationDelay: `${(i % 7) * 0.08}s` }
                      : { height: "100%", transform: "scaleY(0.18)" }
                  }
                />
              ))}
            </span>
          </div>
          <div
            ref={logRef}
            className="mt-4 flex max-h-[260px] min-h-[180px] flex-col gap-2.5 overflow-y-auto pr-1 [scrollbar-width:thin]"
            aria-live="polite"
          >
            {lines.map((l, i) => (
              <p
                key={i}
                className={`animate-fade-rise m-0 max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-snug ${l.who === "ai" ? "rounded-bl-[6px] bg-white/10" : "ml-auto rounded-br-[6px] bg-white text-[#111]"}`}
              >
                <span className="mb-0.5 block font-mono text-[0.52rem] uppercase tracking-[0.12em] opacity-55">
                  {l.who === "ai" ? "AI receptionist" : "You"}
                </span>
                {l.text}
              </p>
            ))}
          </div>
          <div className="mt-4 flex min-h-[44px] flex-wrap gap-2">
            {current.replies.map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => reply(k, label)}
                className="animate-fade-rise rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-[0.85rem] transition-all hover:border-white hover:bg-white hover:text-[#111] active:scale-95"
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={hangUp}
            className="mx-auto mt-4 grid size-12 place-items-center rounded-full bg-[#ef4444] text-lg"
            aria-label="Hang up"
          >
            ✕
          </button>
        </div>
      )}

      {state === "ended" && (
        <div className="relative px-5 pb-6 pt-6">
          <p className="m-0 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/55">
            Call ended · {mm}
          </p>
          <div className="animate-fade-rise mx-auto mt-5 max-w-[400px] rounded-2xl bg-white p-4 text-[#111]">
            <p className="m-0 flex items-center justify-between font-mono text-[0.54rem] uppercase tracking-[0.1em] text-black/45">
              <span>💬 What the owner gets on WhatsApp</span>
              <span>now</span>
            </p>
            <p className="m-0 mt-2 text-[0.95rem] font-medium">
              {script[node]?.end === "urgent"
                ? "🚨 Urgent call, forwarded to you"
                : script[node]?.end === "booked"
                  ? `✅ New ${b.t.booking} booked`
                  : "📋 Call summary"}
            </p>
            <ul className="m-0 mt-2 list-none space-y-1 p-0 text-[0.82rem] text-black/70">
              <li>Caller: you (demo), +91 ••••• ••321</li>
              <li>
                {script[node]?.end === "booked"
                  ? `When: ${node === "confirm2" ? b.t.slot2 : b.t.slot}`
                  : script[node]?.end === "urgent"
                    ? "Needs a call back now"
                    : "Asked for prices, list sent"}
              </li>
              <li>Full transcript and recording attached</li>
            </ul>
          </div>
          <p className="mx-auto mt-5 max-w-[36ch] text-center text-[0.9rem] leading-relaxed text-white/70">
            That call took {mm}. Nobody at {b.name} had to stop what they were doing.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="/services/voice-agents"
              className="rounded-full bg-white px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#111] transition-colors hover:bg-[#22c55e]"
            >
              Get this for your business →
            </a>
            <button
              type="button"
              onClick={start}
              className="rounded-full border border-white/25 px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] transition-colors hover:bg-white hover:text-[#111]"
            >
              ↻ Call again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
