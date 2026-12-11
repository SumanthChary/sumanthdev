import { useEffect, useMemo, useState } from "react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

type Cur = "USD" | "INR";

const fmt = (cur: Cur, n: number) =>
  new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency: cur,
    maximumFractionDigits: 0,
  }).format(Math.round(n));

const WEEKS_PER_MONTH = 4.33;

/**
 * "Do the maths first": the owner types in their own numbers and sees plain arithmetic. It is an
 * illustration, labelled as one, and it says so when the numbers do not add up.
 */
export function PaybackCalc({ service }: { service: Service }) {
  const [cur, setCur] = useState<Cur>("USD");
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") setCur("INR");
    } catch {
      /* keep USD */
    }
  }, []);

  const inr = cur === "INR";
  const [valueUsd, setValueUsd] = useState(200);
  const [valueInr, setValueInr] = useState(8000);
  const value = inr ? valueInr : valueUsd;
  const setValue = inr ? setValueInr : setValueUsd;

  const calc = service.calc;
  const [volume, setVolume] = useState(calc.kind === "leak" ? calc.volumeDefault : 0);
  const [share, setShare] = useState(calc.kind === "leak" ? calc.shareDefault : 0);

  const setup = inr ? service.cost.setup.inr : service.cost.setup.usd;
  const monthly = inr ? service.cost.monthly.inr : service.cost.monthly.usd;

  const out = useMemo(() => {
    if (calc.kind === "payback") {
      const need = Math.max(1, Math.ceil(setup / Math.max(1, value)));
      return { kind: "payback" as const, need };
    }
    const perMonth = volume * (calc.volumeUnit === "week" ? WEEKS_PER_MONTH : 1);
    const won = (perMonth * share) / 100;
    const worth = won * value;
    const cost = monthly + setup / 12;
    const breakEven = value > 0 ? cost / value : 0;
    return { kind: "leak" as const, won, worth, cost, net: worth - cost, breakEven };
  }, [calc, setup, monthly, value, volume, share]);

  const range = inr ? { min: 1000, max: 100000, step: 500 } : { min: 50, max: 2000, step: 10 };

  return (
    <div className="rounded-[22px] border border-border-strong bg-card p-5 shadow-[var(--shadow-float)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
          Do the maths first
        </p>
        <div className="flex rounded-full border border-border-strong p-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em]">
          {(["USD", "INR"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cur === c}
              onClick={() => setCur(c)}
              className={cn(
                "rounded-full px-3 py-1 transition-colors",
                cur === c ? "bg-foreground text-background" : "text-brown hover:text-foreground",
              )}
            >
              {c === "USD" ? "$ USD" : "₹ INR"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5">
        <Slider
          label={`What is one ${service.calc.customerNoun} worth to you?`}
          display={fmt(cur, value)}
          value={value}
          onChange={setValue}
          {...range}
        />
        {calc.kind === "leak" && (
          <>
            <Slider
              label={calc.volumeLabel}
              display={String(volume)}
              value={volume}
              onChange={setVolume}
              min={0}
              max={calc.volumeUnit === "week" ? 60 : 100}
              step={1}
            />
            <Slider
              label={calc.shareLabel}
              display={`${share}%`}
              value={share}
              onChange={setShare}
              min={0}
              max={100}
              step={5}
            />
          </>
        )}
      </div>

      <div className="mt-6 rounded-2xl bg-foreground p-5 text-background">
        {out.kind === "payback" ? (
          <>
            <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-background/60">
              The whole site, paid back by
            </p>
            <p className="m-0 mt-1 font-serif text-[2.6rem] leading-none">
              {out.need}{" "}
              <span className="text-[1.3rem]">new customer{out.need === 1 ? "" : "s"}</span>
            </p>
            <p className="m-0 mt-3 text-[0.86rem] leading-relaxed text-background/75">
              At the launch price of {fmt(cur, setup)}, it is paid back once the site brings{" "}
              {out.need} {out.need === 1 ? "customer" : "customers"} worth {fmt(cur, value)} each.
              Everything after that is yours.
            </p>
          </>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Stat label="Won back / month" value={out.won.toFixed(1)} />
              <Stat label="Worth / month" value={fmt(cur, out.worth)} />
              <Stat label="Costs / month*" value={fmt(cur, out.cost)} />
            </div>
            <p className="m-0 mt-4 text-[0.88rem] leading-relaxed text-background/80">
              {out.net > 0 ? (
                <>
                  On your numbers it covers its cost with{" "}
                  <strong className="text-[oklch(0.82_0.1_55)]">{fmt(cur, out.net)}</strong> to
                  spare each month. Break-even is about {Math.max(0.1, out.breakEven).toFixed(1)}{" "}
                  {calc.customerNoun}s a month.
                </>
              ) : (
                <>
                  On these numbers it does not cover itself yet. It would take about{" "}
                  {Math.max(0.1, out.breakEven).toFixed(1)} {calc.customerNoun}s a month won back.
                  If that is unlikely for you, I will tell you plainly.
                </>
              )}
            </p>
          </>
        )}
      </div>
      <p className="m-0 mt-3 text-[0.72rem] leading-snug text-brown-soft">
        Your numbers in, simple arithmetic out. An illustration, not a forecast or a promise.
        {calc.kind === "leak" && " *Launch pricing, with the setup spread over 12 months."}
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="m-0 font-mono text-[0.5rem] uppercase leading-tight tracking-[0.1em] text-background/60">
        {label}
      </p>
      <p className="m-0 mt-1 font-serif text-[1.35rem] leading-none sm:text-[1.7rem]">{value}</p>
    </div>
  );
}

function Slider({
  label,
  display,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  display: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[0.9rem] text-foreground">{label}</span>
        <span className="font-serif text-[1.35rem] text-primary">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer accent-[var(--color-primary)]"
      />
    </label>
  );
}
