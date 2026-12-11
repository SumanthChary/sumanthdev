import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { whatsappLink } from "@/components/SiteChrome";
import { getService, type ServiceSlug } from "@/data/services";

/** Three taps to the one service that pays back first, with the answers ready to send. */
const Q = [
  {
    q: "What hurts most right now?",
    a: [
      ["calls", "📵", "I miss calls when I'm busy"],
      ["nosite", "🌐", "No proper website"],
      ["nobook", "🙈", "People find me but don't book"],
      ["manual", "🌀", "Too much manual follow-up"],
    ],
  },
  {
    q: "How many calls or enquiries a week?",
    a: [
      ["low", "🌱", "Under 10"],
      ["mid", "📈", "10 to 50"],
      ["high", "🔥", "More than 50"],
    ],
  },
  {
    q: "Do customers message you on WhatsApp?",
    a: [
      ["wa", "💬", "Yes, all the time"],
      ["nowa", "☎️", "Mostly phone calls"],
    ],
  },
] as const;

function recommend(ans: string[]): { slug: ServiceSlug; why: string } {
  const [pain, vol, wa] = ans;
  if (pain === "nosite" || pain === "nobook")
    return {
      slug: "websites",
      why: "Every other fix needs a page that turns a visitor into a call. Start here, it's the cheapest and pays back fastest.",
    };
  if (pain === "manual")
    return {
      slug: "operating-systems",
      why: "You don't need another tool, you need the ones you have connected: enquiry, reply, follow-up, review and a weekly report.",
    };
  if (wa === "wa" && vol !== "high")
    return {
      slug: "chatbots",
      why: "Your customers already live on WhatsApp. A text back within a minute catches most missed calls for the lowest monthly cost.",
    };
  return {
    slug: "voice-agents",
    why: "With this many calls, people want a voice, not a text. An AI receptionist picks up every one and books it.",
  };
}

export function LeakQuiz() {
  const [ans, setAns] = useState<string[]>([]);
  const step = ans.length;
  const done = step >= Q.length;
  const rec = done ? recommend(ans) : null;
  const svc = rec ? getService(rec.slug) : null;
  const labels = ans.map((k, i) => Q[i]?.a.find((x) => x[0] === k)?.[2] ?? k);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-border-strong bg-card p-6 shadow-[var(--shadow-float)] sm:p-8">
      <div className="flex items-center justify-between">
        <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-primary">
          {done ? "Your answer" : `Question ${step + 1} of ${Q.length}`}
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {Q.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${i < step ? "w-6 bg-primary" : i === step ? "w-6 bg-foreground" : "w-1.5 bg-border-strong"}`}
            />
          ))}
        </div>
      </div>

      {!done && (
        <div key={step} className="animate-fade-rise">
          <p className="m-0 mt-4 font-serif text-[clamp(1.7rem,3.2vw,2.3rem)] leading-tight">
            {Q[step]!.q}
          </p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {Q[step]!.a.map(([k, e, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setAns((a) => [...a, k])}
                className="flex items-center gap-3 rounded-2xl border border-border-strong bg-background px-4 py-3.5 text-left text-[0.98rem] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_12px_24px_-16px_oklch(0.4_0.1_40/0.6)] active:scale-[0.98]"
              >
                <span className="text-xl" aria-hidden="true">
                  {e}
                </span>
                {label}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setAns((a) => a.slice(0, -1))}
              className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-brown-soft hover:text-primary"
            >
              ← Back
            </button>
          )}
        </div>
      )}

      {done && rec && svc && (
        <div className="animate-fade-rise">
          <p className="m-0 mt-4 font-serif text-[clamp(1.8rem,3.4vw,2.5rem)] leading-tight">
            Start with <em className="italic text-primary">{svc.name}.</em>
          </p>
          <p className="m-0 mt-3 max-w-[52ch] text-[0.98rem] leading-relaxed text-brown">
            {rec.why}
          </p>
          <p className="m-0 mt-4 inline-flex items-baseline gap-2 rounded-xl bg-background px-4 py-2.5">
            <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-brown-soft">
              Launch price
            </span>
            <span className="font-serif text-[1.4rem]">{svc.from.usd}</span>
            <span className="text-[0.85rem] text-brown-soft">({svc.from.inr})</span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLink(
                `Hi Sumanth, I took your 3-question check. ${labels.join(" · ")}. It suggested ${svc.name}. Can we talk?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-background transition-colors hover:bg-primary"
            >
              Send my answers on WhatsApp ↗
            </a>
            <Link
              to="/services/$slug"
              params={{ slug: svc.slug }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              See how it works →
            </Link>
            <button
              type="button"
              onClick={() => setAns([])}
              className="px-2 py-3.5 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-brown-soft hover:text-primary"
            >
              ↻ Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
