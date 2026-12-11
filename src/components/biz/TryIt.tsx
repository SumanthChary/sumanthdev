import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { BizPhone, type Scene } from "@/components/biz/BizPhone";
import { bizTypes, setBiz, templates, useBiz, type Biz } from "@/components/biz/biz";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/components/SiteChrome";
import type { ServiceSlug } from "@/data/services";

type B = ReturnType<typeof useBiz>;
type Step = {
  scene: Scene;
  kicker: string;
  title: (b: B) => string;
  body: (b: B) => string;
  service: ServiceSlug;
  serviceName: string;
};

const steps: Step[] = [
  {
    scene: "site",
    kicker: "01 · First impression",
    title: (b) => `${b.name} gets a site that makes the phone ring.`,
    body: (b) =>
      `Big call and booking buttons, your ${b.t.offers[0].toLowerCase()} up front, reviews where a nervous customer looks. Fast on a cheap phone, found on Google in ${b.city || "your city"}.`,
    service: "websites",
    serviceName: "High-Converting Websites",
  },
  {
    scene: "missed",
    kicker: "02 · The leak",
    title: (b) => `${b.t.customer} calls while you're busy.`,
    body: () =>
      "You're with a customer, on a job, or it's after hours. Most people don't leave a voicemail. They call the next name on Google.",
    service: "chatbots",
    serviceName: "AI Chatbots & WhatsApp",
  },
  {
    scene: "text",
    kicker: "03 · Caught in a minute",
    title: (b) => `${b.t.customer} gets a WhatsApp reply in under a minute.`,
    body: (b) =>
      `It answers from your own info, offers a real slot and books the ${b.t.booking}. No app to download, no form to fill.`,
    service: "chatbots",
    serviceName: "AI Chatbots & WhatsApp",
  },
  {
    scene: "booked",
    kicker: "04 · On your calendar",
    title: () => "The booking lands while your hands are full.",
    body: () =>
      "You get a WhatsApp alert and a calendar entry. Urgent calls are forwarded to you straight away, everything else waits for your break.",
    service: "voice-agents",
    serviceName: "AI Voice Agents",
  },
  {
    scene: "review",
    kicker: "05 · The five stars",
    title: () => "Happy customers are asked for a review.",
    body: () =>
      "The evening after the visit, a polite message with a one-tap link. More reviews, higher on Google, more calls. The loop feeds itself.",
    service: "operating-systems",
    serviceName: "AI Operating Systems",
  },
  {
    scene: "report",
    kicker: "06 · Monday morning",
    title: (b) => `One report tells you how ${b.name} did.`,
    body: () =>
      "Calls answered, bookings made, reviews earned. No dashboards to learn, it arrives on WhatsApp with your coffee.",
    service: "operating-systems",
    serviceName: "AI Operating Systems",
  },
];

function BizForm() {
  const b = useBiz();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  useEffect(() => {
    if (b.custom) {
      setName(b.name);
      setCity(b.city);
    }
    // only on first load of a stored business
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commit = (next: Partial<Biz>) => setBiz({ custom: true, ...next });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        commit({ name: name.trim(), city: city.trim() || b.city });
        document
          .getElementById("try-steps")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="relative overflow-hidden rounded-[26px] border border-border-strong bg-card p-5 shadow-[var(--shadow-float)] sm:p-7"
    >
      <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-primary">
        Your business, in 10 seconds
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <label className="block">
          <span className="sr-only">Business name</span>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              commit({ name: e.target.value });
            }}
            maxLength={28}
            placeholder={`Business name, e.g. ${b.t.sampleName}`}
            className="w-full rounded-2xl border border-border-strong bg-background px-4 py-3.5 font-serif text-[1.25rem] outline-none transition-colors placeholder:text-brown-soft/70 focus:border-primary"
          />
        </label>
        <label className="block">
          <span className="sr-only">City</span>
          <input
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              commit({ city: e.target.value });
            }}
            maxLength={24}
            placeholder="City, e.g. Hyderabad"
            className="w-full rounded-2xl border border-border-strong bg-background px-4 py-3.5 text-[1rem] outline-none transition-colors placeholder:text-brown-soft/70 focus:border-primary"
          />
        </label>
      </div>
      <fieldset className="m-0 mt-3 border-0 p-0">
        <legend className="sr-only">Type of business</legend>
        <div className="flex flex-wrap gap-2">
          {bizTypes.map((k) => {
            const on = b.type === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => commit({ type: k })}
                className={`rounded-full border px-3.5 py-2 text-[0.85rem] transition-all duration-200 active:scale-95 ${on ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background text-brown hover:border-primary hover:text-primary"}`}
              >
                <span aria-hidden="true">{templates[k].emoji}</span> {templates[k].label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-mono text-[0.76rem] uppercase tracking-[0.06em] text-primary-foreground shadow-[0_14px_30px_-14px_oklch(0.618_0.203_34/0.9)] transition-colors hover:bg-foreground sm:w-auto"
      >
        Show me {b.custom && b.name ? b.name : "my business"} <span aria-hidden="true">↓</span>
      </button>
      <p className="m-0 mt-3 text-[0.75rem] text-brown-soft">
        Nothing is sent anywhere. It stays in this tab.
      </p>
    </form>
  );
}

/** Highest step whose text block crosses the middle of the screen (lg, scroll-driven). */
function useActiveStep(refs: React.RefObject<(HTMLElement | null)[]>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = (refs.current ?? []).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"]));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [refs]);
  return active;
}

export function TryIt() {
  const b = useBiz();
  const refs = useRef<(HTMLElement | null)[]>([]);
  const scrollActive = useActiveStep(refs);

  // phones and tablets: tap through, or let it play
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTab((t) => (t + 1) % steps.length), 4200);
    return () => clearInterval(id);
  }, [auto]);

  const hello = whatsappLink(
    `Hi Sumanth, I run ${b.name} (${b.t.label.toLowerCase()}) in ${b.city || "my city"}. I'd like the setup you showed: website, missed-call text back and bookings. Can we talk?`,
  );
  const mobileStep = steps[tab] ?? steps[0]!;

  return (
    <section id="try" className="relative border-t border-border-strong py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <Reveal className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <p className="mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Own a business? Try this
            </p>
            <h2 className="m-0 mt-4 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.04]">
              See it working on <Pill emoji="✨">your business.</Pill>
            </h2>
            <p className="m-0 mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-brown">
              Type your business name. Watch the website, the missed-call text back, the booking,
              the review and the Monday report happen with your name on them.
            </p>
          </div>
          <BizForm />
        </Reveal>

        {/* lg: scroll-driven story with a sticky phone */}
        <div
          id="try-steps"
          className="mt-16 hidden scroll-mt-24 grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] gap-16 lg:grid"
        >
          <ol className="m-0 list-none p-0">
            {steps.map((s, i) => (
              <li
                key={s.scene}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-i={i}
                className="flex min-h-[78vh] items-center"
              >
                <div
                  className={`transition-all duration-500 ${scrollActive === i ? "opacity-100" : "translate-y-2 opacity-25"}`}
                >
                  <p className="m-0 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-primary">
                    {s.kicker}
                  </p>
                  <h3 className="m-0 mt-3 max-w-[18ch] font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.06]">
                    {s.title(b)}
                  </h3>
                  <p className="m-0 mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-brown">
                    {s.body(b)}
                  </p>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.service }}
                    className="mt-5 inline-flex items-center gap-2 border-b border-border-strong pb-1 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {s.serviceName} →
                  </Link>
                </div>
              </li>
            ))}
          </ol>
          <div className="relative">
            <div className="sticky top-[calc(50vh-300px)] mx-auto w-[290px]">
              <div
                aria-hidden="true"
                className="absolute -inset-16 -z-10 rounded-full opacity-60 blur-3xl transition-colors duration-700"
                style={{ background: `oklch(0.85 0.09 ${b.t.hue} / 0.55)` }}
              />
              <BizPhone scene={steps[scrollActive]?.scene ?? "site"} />
              <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
                {steps.map((s, i) => (
                  <span
                    key={s.scene}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === scrollActive ? "w-6 bg-primary" : "w-1.5 bg-border-strong"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* below lg: one phone, tap through the steps */}
        <div className="mt-12 lg:hidden" id="try-steps-m">
          <div className="relative mx-auto w-[min(250px,66vw)]">
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 rounded-full opacity-60 blur-3xl"
              style={{ background: `oklch(0.85 0.09 ${b.t.hue} / 0.5)` }}
            />
            <BizPhone scene={mobileStep.scene} />
          </div>
          <div role="tablist" aria-label="Steps" className="mt-6 flex justify-center gap-1.5">
            {steps.map((s, i) => (
              <button
                key={s.scene}
                role="tab"
                aria-selected={i === tab}
                aria-label={s.kicker}
                onClick={() => {
                  setAuto(false);
                  setTab(i);
                }}
                className="grid h-8 place-items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${i === tab ? "w-7 bg-primary" : "w-2 bg-border-strong"}`}
                />
              </button>
            ))}
          </div>
          <div key={tab} className="animate-fade-rise mx-auto mt-3 max-w-[40ch] text-center">
            <p className="m-0 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
              {mobileStep.kicker}
            </p>
            <h3 className="m-0 mt-2 font-serif text-[1.7rem] leading-[1.1]">
              {mobileStep.title(b)}
            </h3>
            <p className="m-0 mt-3 text-[0.95rem] leading-relaxed text-brown">
              {mobileStep.body(b)}
            </p>
          </div>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAuto(false);
                setTab((t) => (t - 1 + steps.length) % steps.length);
              }}
              className="grid size-11 place-items-center rounded-full border border-border-strong text-brown"
              aria-label="Previous step"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => {
                setAuto(false);
                setTab((t) => (t + 1) % steps.length);
              }}
              className="grid size-11 place-items-center rounded-full border border-border-strong text-brown"
              aria-label="Next step"
            >
              →
            </button>
          </div>
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[26px] border border-primary/30 bg-gradient-to-br from-[oklch(0.975_0.025_70)] to-[oklch(0.94_0.045_60)] dark:from-[oklch(0.27_0.045_48)] dark:to-[oklch(0.22_0.03_45)] p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <p className="m-0 font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-tight">
              Want this for real at <em className="italic text-primary">{b.name}</em>?
            </p>
            <p className="m-0 mt-2 text-[0.92rem] text-brown">
              Everything above is a sample. Yours is built on your info, your hours and your number,
              with prices written down first.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={hello}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 font-mono text-[0.76rem] uppercase tracking-[0.05em] text-background transition-colors hover:bg-primary"
            >
              Make it real ↗
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-background/60 px-7 py-4 font-mono text-[0.76rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              See prices
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
