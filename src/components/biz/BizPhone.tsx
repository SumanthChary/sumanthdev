import type { CSSProperties, ReactNode } from "react";
import { hueColor, initials, useBiz } from "@/components/biz/biz";

export type Scene = "site" | "missed" | "text" | "booked" | "review" | "report";

/** Staggered entrance for anything inside a scene. */
const enter = (i: number): CSSProperties => ({ animationDelay: `${0.12 + i * 0.32}s` });
const rise = "animate-fade-rise [animation-fill-mode:both]";

function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-5 pb-1 pt-2.5 font-mono text-[0.58rem] ${dark ? "text-white/80" : "text-foreground/70"}`}
    >
      <span>9:41</span>
      <span className="h-[16px] w-[64px] rounded-full bg-black" aria-hidden="true" />
      <span aria-hidden="true">●●● ▮</span>
    </div>
  );
}

function Bubble({
  me,
  i,
  children,
  tone,
}: {
  me?: boolean;
  i: number;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <div
      className={`${rise} max-w-[82%] rounded-[14px] px-3 py-2 text-[0.72rem] leading-snug shadow-sm ${me ? "ml-auto rounded-br-[4px] bg-[#d9fdd3] text-[#111]" : "rounded-bl-[4px] bg-white text-[#111]"}`}
      style={{ ...enter(i), ...(tone ? { borderLeft: `3px solid ${tone}` } : {}) }}
    >
      {children}
    </div>
  );
}

function SiteScene() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  return (
    <div className="flex h-full flex-col bg-white text-[#1b1b1b]">
      <StatusBar />
      <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-2">
          <span
            className="grid size-7 shrink-0 place-items-center rounded-lg font-mono text-[0.6rem] font-bold text-white"
            style={{ background: accent }}
          >
            {initials(b.name)}
          </span>
          <span className="truncate font-serif text-[0.95rem] italic">{b.name}</span>
        </span>
        <span className="shrink-0 rounded-full bg-[#e7f8ec] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.08em] text-[#1d7a3c]">
          Open now
        </span>
      </div>
      <div
        className="px-4 pb-5 pt-5"
        style={{ background: `linear-gradient(180deg, ${hueColor(b.t.hue, 0.95, 0.04)}, white)` }}
      >
        <p className={`${rise} m-0 font-serif text-[1.55rem] leading-[1.05]`} style={enter(0)}>
          {b.t.tagline[0]}{" "}
          <em className="italic" style={{ color: accent }}>
            {b.t.tagline[1]}
          </em>
        </p>
        <p className={`${rise} m-0 mt-2 text-[0.66rem] text-black/60`} style={enter(1)}>
          {b.t.label} in {b.city || "your city"} · {b.t.hours.split(",")[0]}
        </p>
        <div className={`${rise} mt-4 grid grid-cols-2 gap-2`} style={enter(2)}>
          <span
            className="rounded-full py-2.5 text-center font-mono text-[0.58rem] uppercase tracking-[0.06em] text-white shadow-[0_8px_16px_-8px_rgba(0,0,0,0.5)]"
            style={{ background: accent }}
          >
            📞 Call now
          </span>
          <span className="rounded-full bg-[#1b1b1b] py-2.5 text-center font-mono text-[0.58rem] uppercase tracking-[0.06em] text-white">
            Book online
          </span>
        </div>
      </div>
      <div className="flex-1 space-y-2 px-4">
        {b.t.offers.map((o, i) => (
          <div
            key={o}
            className={`${rise} flex items-center justify-between rounded-xl border border-black/8 px-3 py-2.5 text-[0.7rem]`}
            style={enter(3 + i)}
          >
            {o}
            <span style={{ color: accent }}>→</span>
          </div>
        ))}
        <div
          className={`${rise} rounded-xl bg-[#fafafa] px-3 py-2.5 text-[0.64rem] leading-snug text-black/70`}
          style={enter(6)}
        >
          <span className="text-[#f5a623]">★★★★★</span> “Exactly what I wanted, so easy to book.”
          <span className="mt-0.5 block text-[0.54rem] text-black/40">Sample review</span>
        </div>
      </div>
    </div>
  );
}

function MissedScene() {
  const b = useBiz();
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#1c1c22,#0d0d10)] text-white">
      <StatusBar dark />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/50">
          Incoming call · {b.name}
        </span>
        <span className="relative grid size-20 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#ff4d4d]/30" />
          <span className="relative grid size-16 place-items-center rounded-full bg-white/10 text-2xl">
            {b.t.customer[0]}
          </span>
        </span>
        <span className="font-serif text-[1.6rem] leading-none">{b.t.customer}</span>
        <span className="text-[0.7rem] text-white/60">You're busy with a customer…</span>
        <span
          className={`${rise} mt-3 rounded-full bg-[#ff3b30] px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.08em]`}
          style={enter(3)}
        >
          ✕ Missed call
        </span>
        <span
          className={`${rise} max-w-[22ch] text-[0.68rem] leading-snug text-white/70`}
          style={enter(4)}
        >
          Normally this customer calls the next {b.t.label.toLowerCase()} on Google.
        </span>
      </div>
    </div>
  );
}

function ChatScene() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      <div className="bg-[#075e54] text-white">
        <StatusBar dark />
        <div className="flex items-center gap-2.5 px-3.5 pb-2.5">
          <span
            className="grid size-8 place-items-center rounded-full font-mono text-[0.6rem] font-bold"
            style={{ background: accent }}
          >
            {initials(b.name)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[0.78rem] font-medium">{b.name}</span>
            <span className="block text-[0.56rem] text-white/70">
              business account · replies instantly
            </span>
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className="mx-auto rounded-md bg-white/70 px-2 py-0.5 text-[0.52rem] text-black/50">
          Sent 41 seconds after the missed call
        </span>
        <Bubble i={0} tone={accent}>
          Hi {b.t.customer}! Sorry we missed your call at {b.name}. How can we help? 🙂
        </Bubble>
        <Bubble me i={1}>
          {b.t.ask.replace(/^Hi,?\s*/i, "")}
        </Bubble>
        <Bubble i={2} tone={accent}>
          We can do {b.t.slot}. Shall I book that {b.t.booking} for you?
        </Bubble>
        <Bubble me i={3}>
          Yes please!
        </Bubble>
        <Bubble i={4} tone={accent}>
          Booked ✅ See you {b.t.slot}. I'll send a reminder the day before.
        </Bubble>
      </div>
    </div>
  );
}

function BookedScene() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(160deg,#f6efe9,#eadfd5)]">
      <StatusBar />
      <p className="m-0 mt-6 text-center font-serif text-[2.6rem] leading-none text-[#1b1b1b]">
        9:42
      </p>
      <p className="m-0 text-center text-[0.66rem] text-black/50">Owner's phone</p>
      <div className="mt-6 space-y-2.5 px-3">
        <div
          className={`${rise} rounded-2xl bg-white/90 p-3 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.4)] backdrop-blur`}
          style={enter(0)}
        >
          <p className="m-0 flex items-center justify-between font-mono text-[0.52rem] uppercase tracking-[0.08em] text-black/45">
            <span>💬 WhatsApp · {b.name}</span>
            <span>now</span>
          </p>
          <p className="m-0 mt-1 text-[0.74rem] font-medium text-[#1b1b1b]">
            New {b.t.booking} booked 🎉
          </p>
          <p className="m-0 text-[0.68rem] text-black/65">
            {b.t.customer}, {b.t.slot}. From a missed call.
          </p>
        </div>
        <div
          className={`${rise} rounded-2xl bg-white/90 p-3 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.4)]`}
          style={enter(1)}
        >
          <p className="m-0 font-mono text-[0.52rem] uppercase tracking-[0.08em] text-black/45">
            📅 Calendar
          </p>
          <div className="mt-1.5 flex items-center gap-2.5">
            <span className="h-9 w-1 rounded-full" style={{ background: accent }} />
            <span>
              <span className="block text-[0.72rem] font-medium text-[#1b1b1b]">
                {b.t.customer} · {b.t.offers[0]}
              </span>
              <span className="block text-[0.64rem] text-black/55">{b.t.slot}</span>
            </span>
          </div>
        </div>
        <div className={`${rise} rounded-2xl bg-[#1b1b1b] p-3 text-white`} style={enter(2)}>
          <p className="m-0 text-[0.7rem] leading-snug">
            You didn't touch your phone. The customer is still yours.
          </p>
        </div>
      </div>
    </div>
  );
}

function ReviewScene() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      <div className="bg-[#075e54] text-white">
        <StatusBar dark />
        <p className="m-0 px-4 pb-2.5 text-[0.74rem] font-medium">{b.name}</p>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <span className="mx-auto rounded-md bg-white/70 px-2 py-0.5 text-[0.52rem] text-black/50">
          The evening after the visit
        </span>
        <Bubble i={0} tone={accent}>
          Thanks for coming in, {b.t.customer}! If you loved it, would you leave us a quick review?
          It takes 20 seconds. ⭐
        </Bubble>
        <div
          className={`${rise} mt-1 rounded-2xl bg-white p-3.5 text-center shadow-sm`}
          style={enter(1)}
        >
          <p className="m-0 text-[0.62rem] text-black/50">Google review</p>
          <p className="m-0 mt-1 text-[1.5rem] tracking-[0.1em]">
            {[0, 1, 2, 3, 4].map((s) => (
              <span
                key={s}
                className={`${rise} inline-block text-[#f5a623]`}
                style={{ animationDelay: `${0.9 + s * 0.14}s` }}
              >
                ★
              </span>
            ))}
          </p>
          <p
            className={`${rise} m-0 mt-1 text-[0.68rem] text-[#1b1b1b]`}
            style={{ animationDelay: "1.8s" }}
          >
            “Lovely place, booked in seconds.”
          </p>
        </div>
        <Bubble i={6} tone={accent}>
          Thank you so much! 💛 See you next time.
        </Bubble>
      </div>
    </div>
  );
}

function ReportScene() {
  const b = useBiz();
  const accent = hueColor(b.t.hue);
  const rows: [string, string][] = [
    ["Calls answered", "38"],
    ["Missed calls texted back", "11"],
    [`${b.t.booking[0]?.toUpperCase()}${b.t.booking.slice(1)}s booked`, "24"],
    ["New Google reviews", "6"],
  ];
  return (
    <div className="flex h-full flex-col bg-white text-[#1b1b1b]">
      <StatusBar />
      <div className="px-4 pt-3">
        <p className="m-0 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-black/45">
          Monday, 8:00 am · weekly report
        </p>
        <p className="m-0 mt-1 font-serif text-[1.45rem] leading-tight">
          Your week at <em style={{ color: accent }}>{b.name}</em>
        </p>
      </div>
      <div className="mt-4 space-y-2 px-4">
        {rows.map(([k, v], i) => (
          <div
            key={k}
            className={`${rise} flex items-center justify-between rounded-xl border border-black/8 px-3 py-2.5`}
            style={enter(i)}
          >
            <span className="text-[0.7rem] text-black/70">{k}</span>
            <span className="font-serif text-[1.2rem]">{v}</span>
          </div>
        ))}
        <div className={`${rise} flex h-16 items-end gap-1.5 px-1 pt-2`} style={enter(4)}>
          {[40, 55, 48, 70, 62, 88, 76].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                background: i === 5 ? accent : hueColor(b.t.hue, 0.9, 0.05),
              }}
            />
          ))}
        </div>
        <p className="m-0 text-center font-mono text-[0.5rem] uppercase tracking-[0.1em] text-black/35">
          Sample numbers for illustration
        </p>
      </div>
    </div>
  );
}

const SCENES: Record<Scene, () => ReactNode> = {
  site: SiteScene,
  missed: MissedScene,
  text: ChatScene,
  booked: BookedScene,
  review: ReviewScene,
  report: ReportScene,
};

/** A phone showing one scene; re-keyed on change so each scene replays its entrance. */
export function BizPhone({ scene, className }: { scene: Scene; className?: string }) {
  const b = useBiz();
  const Comp = SCENES[scene];
  return (
    <div
      className={`relative aspect-[9/17.6] w-full rounded-[44px] bg-[#111] p-[9px] shadow-[0_50px_80px_-40px_oklch(0.3_0.04_50/0.7),0_14px_30px_-14px_oklch(0.3_0.04_50/0.4)] ring-1 ring-black/10 ${className ?? ""}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-white">
        <div key={`${scene}-${b.name}-${b.type}`} className="absolute inset-0 animate-fade-rise">
          <Comp />
        </div>
      </div>
    </div>
  );
}
