import { useEffect, useRef, useState } from "react";
import { hueColor, initials, useBiz, withArticle } from "@/components/biz/biz";

/**
 * A WhatsApp-style assistant the visitor can type to. It answers from the business info the way
 * the real one does from the owner's own details. Rule-based in the browser: no AI call, no data sent.
 */
type Msg = { me: boolean; text: string };
type B = ReturnType<typeof useBiz>;

function answer(q: string, b: B, offered: boolean): { text: string; offered?: boolean } {
  const s = q.toLowerCase();
  const has = (...w: string[]) => w.some((x) => s.includes(x));
  if (offered && has("yes", "ok", "sure", "book it", "please", "done", "haan", "great", "perfect"))
    return {
      text: `Booked ✅ You're down for ${b.t.slot}. I'll send a reminder the day before. Anything else?`,
      offered: false,
    };
  if (has("hour", "open", "close", "timing", "time", "when"))
    return { text: `We're open ${b.t.hours}. Want me to book you in?`, offered: true };
  if (has("where", "address", "location", "map", "direction", "parking"))
    return {
      text: `We're in ${b.city || "the city centre"}. I'll send you the map pin right after this. 📍`,
    };
  if (has("price", "cost", "rate", "charge", "how much", "fee", "₹", "$"))
    return {
      text: `Prices depend on what you need. I'm sending the full list for ${b.t.offers.join(", ")} now. Would you like to book too?`,
      offered: true,
    };
  if (has("urgent", "emergency", "asap", "pain", "leak", "flood", "swelling"))
    return {
      text: "That sounds urgent. I've alerted the owner right now and they'll call you back within minutes. 🙏",
    };
  if (has("human", "person", "owner", "call me", "talk", "speak"))
    return { text: "Of course. I've asked the owner to call you back shortly. 🙂" };
  if (
    has(
      "book",
      "appointment",
      "slot",
      "available",
      "table",
      "visit",
      "trial",
      "tomorrow",
      "today",
      "come",
    )
  )
    return {
      text: `I can do ${b.t.slot}, or ${b.t.slot2}. Shall I book the first one?`,
      offered: true,
    };
  if (has("hi", "hello", "hey", "namaste", "hii"))
    return {
      text: `Hi! 👋 Welcome to ${b.name}. I can book ${withArticle(b.t.booking)}, share prices or timings. What do you need?`,
    };
  if (has("thank", "thanks", "bye")) return { text: `Anytime! See you at ${b.name}. 💛` };
  return {
    text: `Good question. I've passed it to the owner, who'll reply here soon. Meanwhile, want me to book ${withArticle(b.t.booking)}?`,
    offered: true,
  };
}

export function ChatPlayground() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [offered, setOffered] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setMsgs([
      {
        me: false,
        text: `Hi! 👋 This is ${b.name}'s assistant. Ask me anything: timings, prices, or book ${withArticle(b.t.booking)}.`,
      },
    ]);
    setOffered(false);
  }, [b.name, b.t.booking]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { me: true, text: t }]);
    setInput("");
    setTyping(true);
    const a = answer(t, b, offered);
    timers.current.push(
      setTimeout(
        () => {
          setTyping(false);
          setMsgs((m) => [...m, { me: false, text: a.text }]);
          if (a.offered !== undefined) setOffered(a.offered);
        },
        700 + Math.min(900, a.text.length * 8),
      ),
    );
  };

  const chips = offered
    ? ["Yes please", "Anything later?"]
    : [b.t.ask, "What are your timings?", "How much does it cost?", "It's urgent"];

  return (
    <div className="overflow-hidden rounded-[28px] border border-border-strong bg-[#efeae2] shadow-[var(--shadow-float)]">
      <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
        <span
          className="grid size-9 place-items-center rounded-full font-mono text-[0.66rem] font-bold"
          style={{ background: accent }}
        >
          {initials(b.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.95rem] font-medium">{b.name}</span>
          <span className="block text-[0.66rem] text-white/75">
            {typing ? "typing…" : "online · replies instantly"}
          </span>
        </span>
        <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.1em]">
          Live demo
        </span>
      </div>
      <div
        ref={log}
        className="flex h-[340px] flex-col gap-2 overflow-y-auto p-4"
        aria-live="polite"
      >
        {msgs.map((m, i) => (
          <p
            key={i}
            className={`animate-fade-rise m-0 max-w-[82%] rounded-[14px] px-3 py-2 text-[0.9rem] leading-snug text-[#111] shadow-sm ${m.me ? "ml-auto rounded-br-[4px] bg-[#d9fdd3]" : "rounded-bl-[4px] bg-white"}`}
          >
            {m.text}
          </p>
        ))}
        {typing && (
          <p className="m-0 flex w-fit gap-1 rounded-[14px] rounded-bl-[4px] bg-white px-3 py-3 shadow-sm">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="size-1.5 animate-bounce rounded-full bg-black/40"
                style={{ animationDelay: `${d * 0.15}s` }}
              />
            ))}
          </p>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto px-3 pb-2 [scrollbar-width:none]">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => send(c)}
            className="shrink-0 rounded-full border border-[#075e54]/30 bg-white px-3 py-1.5 text-[0.78rem] text-[#075e54] transition-colors hover:bg-[#075e54] hover:text-white"
          >
            {c}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 bg-[#f0f0f0] p-2.5"
      >
        <label className="sr-only" htmlFor="chat-demo-input">
          Message
        </label>
        <input
          id="chat-demo-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type like a customer would…"
          maxLength={140}
          className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-[0.9rem] text-[#111] outline-none"
        />
        <button
          type="submit"
          aria-label="Send"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition-transform active:scale-90"
        >
          ➤
        </button>
      </form>
    </div>
  );
}
