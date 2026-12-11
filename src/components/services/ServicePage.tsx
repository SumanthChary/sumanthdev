import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import face from "@/assets/media/sumanth-face.webp";
import { useGithub } from "@/components/github/useGithub";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import { ChatDemo, SystemDemo, VoiceDemo, WebsiteDemo } from "@/components/services/Demos";
import { PaybackCalc } from "@/components/services/PaybackCalc";
import { CallDemo } from "@/components/biz/CallDemo";
import { ChatPlayground } from "@/components/biz/ChatPlayground";
import { ClientSpotlight } from "@/components/biz/ClientSpotlight";
import { TryIt } from "@/components/biz/TryIt";
import { IntroVideo } from "@/components/IntroVideo";
import { bizTypes, setBiz, templates, useBiz } from "@/components/biz/biz";
import {
  CALENDLY,
  EMAIL,
  GITHUB,
  LINKEDIN,
  RESUME_URL,
  whatsappLink,
} from "@/components/SiteChrome";
import { promises, services, type Money, type Service } from "@/data/services";
import { GALLEY_PROOF, GALLEY_URL, voices } from "@/data/voices";

export const demoFor = (slug: Service["slug"]) =>
  ({
    websites: WebsiteDemo,
    chatbots: ChatDemo,
    "voice-agents": VoiceDemo,
    "operating-systems": SystemDemo,
  })[slug];

const CTA_WORD: Record<Service["slug"], string> = {
  websites: "get more calls",
  chatbots: "stop losing leads",
  "voice-agents": "answer every call",
  "operating-systems": "run on autopilot",
};

const section = "border-t border-border-strong py-[clamp(56px,8vw,96px)]";

export function SectionHead({
  label,
  children,
  sub,
}: {
  label: string;
  children: ReactNode;
  sub?: string;
}) {
  return (
    <div className="mb-10 max-w-[720px]">
      <p className="mono-label mb-4 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
        {label}
      </p>
      <h2 className="m-0 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08]">{children}</h2>
      {sub && <p className="m-0 mt-4 max-w-[56ch] text-[1rem] leading-relaxed text-brown">{sub}</p>}
    </div>
  );
}

function LiveDemo({
  label,
  title,
  body,
  children,
}: {
  label: string;
  title: ReactNode;
  body: string;
  children: ReactNode;
}) {
  const b = useBiz();
  return (
    <section className={section}>
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <Reveal>
          <SectionHead label={label} sub={body}>
            {title}
          </SectionHead>
          <p className="m-0 mb-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
            Pick a business
          </p>
          <div className="flex flex-wrap gap-2">
            {bizTypes.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={b.type === k}
                onClick={() =>
                  setBiz({ type: k, ...(b.custom ? {} : { name: templates[k].sampleName }) })
                }
                className={`rounded-full border px-3.5 py-2 text-[0.85rem] transition-all active:scale-95 ${b.type === k ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background text-brown hover:border-primary hover:text-primary"}`}
              >
                <span aria-hidden="true">{templates[k].emoji}</span> {templates[k].label}
              </button>
            ))}
          </div>
          <p className="m-0 mt-4 text-[0.8rem] text-brown-soft">
            A sample in your browser. Nothing is recorded or sent.
          </p>
        </Reveal>
        <Reveal className="min-w-0" delay={90}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function PriceTag({ price, className }: { price: Money; className?: string }) {
  return (
    <span className={className}>
      {price.usd} <span className="text-brown-soft">({price.inr})</span>
    </span>
  );
}

const ctaPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-background transition-colors duration-300 hover:bg-primary";
const ctaGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-background/60 px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary";

/** The page. One template, four services. */
export function ServicePage({ s }: { s: Service }) {
  const Demo = demoFor(s.slug);
  const others = services.filter((x) => x.slug !== s.slug);
  const hi = `Hi Sumanth, I'm interested in ${s.name}. Can we talk?`;

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden pb-[clamp(48px,7vw,88px)] pt-28 sm:pt-32">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="animate-fade-rise mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Service {s.index} of 04 · {s.name}
            </p>
            <h1
              className="animate-fade-rise mt-5 text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.04]"
              style={{ animationDelay: "0.06s" }}
            >
              {s.head.lead} <em className="italic text-primary">{s.head.accent}</em>
              {s.head.tail ? ` ${s.head.tail}` : ""}
            </h1>
            <p
              className="animate-fade-rise mt-6 max-w-[52ch] text-[clamp(1rem,1.5vw,1.14rem)] leading-[1.65] text-brown"
              style={{ animationDelay: "0.12s" }}
            >
              {s.sub}
            </p>

            <div
              className="animate-fade-rise mt-7 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border border-primary/30 bg-gradient-to-b from-[oklch(0.975_0.025_70)] to-[oklch(0.94_0.045_60)] dark:from-[oklch(0.27_0.045_48)] dark:to-[oklch(0.22_0.03_45)] px-5 py-3.5"
              style={{ animationDelay: "0.18s" }}
            >
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-primary">
                Launch price
              </span>
              <span className="font-serif text-[1.7rem] leading-none">{s.from.usd}</span>
              <span className="text-[0.85rem] text-brown">({s.from.inr})</span>
              <span className="basis-full font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
                First 3 clients · priced in writing before we start
              </span>
            </div>

            <div
              className="animate-fade-rise mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.24s" }}
            >
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={ctaPrimary}>
                Book a 30-min call <span aria-hidden="true">↗</span>
              </a>
              <a
                href={whatsappLink(hi)}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaGhost}
              >
                Ask on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p
              className="animate-fade-rise m-0 mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-brown-soft"
              style={{ animationDelay: "0.3s" }}
            >
              <span>✓ 50% to start, 50% at go-live</span>
              <span>✓ You own everything</span>
              <span>✓ I reply within a day</span>
            </p>
          </div>
          <Reveal className="min-w-0" delay={120}>
            <Demo />
          </Reveal>
        </div>
      </section>

      {/* try it live */}
      {s.slug === "voice-agents" && (
        <LiveDemo
          label="Call it yourself"
          title={
            <>
              Hear it pick up. <em className="italic text-primary">Right now.</em>
            </>
          }
          body="Pick a business, press call and play the customer. Book a slot, ask for prices, or say it's an emergency and watch it forward you. Sound on."
        >
          <CallDemo />
        </LiveDemo>
      )}
      {s.slug === "chatbots" && (
        <LiveDemo
          label="Text it yourself"
          title={
            <>
              Type like a customer. <em className="italic text-primary">It books.</em>
            </>
          }
          body="Pick a business and send anything a customer would: timings, prices, a booking, something urgent. It answers from the business's own info."
        >
          <ChatPlayground />
        </LiveDemo>
      )}
      {s.slug === "operating-systems" && <TryIt />}

      {/* outcomes */}
      <section className={section}>
        <div className="wrap">
          <Reveal>
            <SectionHead label="What changes for you">
              Outcomes you can <Pill emoji="🎯">picture</Pill>
            </SectionHead>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 70} className="h-full">
                <div className="h-full rounded-2xl border border-border-strong bg-card/60 p-6">
                  <p className="m-0 text-[1.7rem]" aria-hidden="true">
                    {o.emoji}
                  </p>
                  <h3 className="m-0 mt-4 font-serif text-[1.5rem] leading-tight">{o.title}</h3>
                  <p className="m-0 mt-2.5 text-[0.92rem] leading-relaxed text-brown">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* maths */}
      <section className={section}>
        <div className="wrap grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <Reveal>
            <SectionHead
              label="The honest maths"
              sub="Put in your own numbers. If it doesn't pay for itself, I'll tell you before you spend a cent."
            >
              Does it pay for <em className="italic text-primary">itself?</em>
            </SectionHead>
            <ul className="m-0 list-none space-y-2 p-0 text-[0.95rem] text-brown">
              {s.timing && <li>⏱️ {s.timing}</li>}
              <li>🧾 Priced in writing before work starts</li>
              <li>🚫 No hourly billing, no surprise invoices</li>
            </ul>
          </Reveal>
          <Reveal className="min-w-0" delay={100}>
            <PaybackCalc service={s} />
          </Reveal>
        </div>
      </section>

      {/* included + fit */}
      <section className={section}>
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead label="What's included">
              Everything in the <em className="italic text-primary">box.</em>
            </SectionHead>
            <ul className="m-0 list-none space-y-3 p-0">
              {s.included.map((x) => (
                <li key={x} className="flex gap-3 text-[1rem] leading-snug text-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full bg-primary/12 font-mono text-[0.62rem] text-primary"
                  >
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <SectionHead label="Is it for you?">
              An honest <em className="italic text-primary">fit check.</em>
            </SectionHead>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[oklch(0.7_0.12_150/0.5)] bg-[oklch(0.97_0.03_150)] dark:bg-[oklch(0.24_0.04_150)] p-5">
                <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[oklch(0.4_0.1_150)]">
                  A good fit if
                </p>
                <ul className="m-0 mt-3 list-none space-y-2 p-0 text-[0.9rem] leading-snug text-brown">
                  {s.fit.yes.map((x) => (
                    <li key={x}>✓ {x}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border-strong bg-card/60 p-5">
                <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
                  Probably not if
                </p>
                <ul className="m-0 mt-3 list-none space-y-2 p-0 text-[0.9rem] leading-snug text-brown">
                  {s.fit.no.map((x) => (
                    <li key={x}>✕ {x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* how it works */}
      <section className={section}>
        <div className="wrap">
          <Reveal>
            <SectionHead label="How it works">
              Three steps. No <em className="italic text-primary">mystery.</em>
            </SectionHead>
          </Reveal>
          <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {s.steps.map((st, i) => (
              <Reveal key={st.title} delay={i * 80} className="h-full">
                <li className="relative h-full rounded-2xl border border-border-strong bg-card/60 p-6">
                  <span className="font-serif text-[3rem] italic leading-none text-primary/80">
                    {i + 1}
                  </span>
                  <h3 className="m-0 mt-3 font-serif text-[1.45rem] leading-tight">{st.title}</h3>
                  <p className="m-0 mt-2.5 text-[0.92rem] leading-relaxed text-brown">{st.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* pricing */}
      <section className={section} id="pricing">
        <div className="wrap">
          <Reveal>
            <SectionHead
              label="Pricing"
              sub="No price list to decode. Here is exactly what it costs, in dollars and rupees."
            >
              Clear prices, <em className="italic text-primary">up front.</em>
            </SectionHead>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="relative h-full rounded-[24px] border-2 border-primary bg-gradient-to-b from-[oklch(0.985_0.02_70)] to-[oklch(0.95_0.04_60)] dark:from-[oklch(0.27_0.045_48)] dark:to-[oklch(0.22_0.03_45)] p-7 shadow-[var(--shadow-float)]">
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-primary-foreground">
                  Launch price · first 3 clients
                </span>
                <PriceLines lines={s.launch.lines} big />
                {s.launch.note && (
                  <p className="m-0 mt-4 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-brown-soft">
                    {s.launch.note}
                  </p>
                )}
                <a
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ctaPrimary} mt-6 w-full`}
                >
                  Claim a launch spot <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
            <Reveal className="h-full" delay={90}>
              <div className="h-full rounded-[24px] border border-border-strong bg-card/60 p-7">
                <span className="rounded-full border border-border-strong px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
                  Standard price · after that
                </span>
                <div className="mt-6">
                  <PriceLines lines={s.standard.lines} />
                </div>
                <p className="m-0 mt-5 text-[0.85rem] leading-relaxed text-brown">
                  Same work, same promises. The launch price is for the first three clients of this
                  service.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {s.slug === "websites" && <ClientSpotlight />}

      {/* trust */}
      <TrustBlock service={s} />

      {/* promises */}
      <section className={section}>
        <div className="wrap">
          <Reveal>
            <SectionHead
              label="Why it's safe to say yes"
              sub="You should never have to take my word for it, so the risk is built into how I work."
            >
              Built so you can't get <em className="italic text-primary">burned.</em>
            </SectionHead>
          </Reveal>
          <PromiseGrid />
        </div>
      </section>

      {/* faq */}
      <section className={section}>
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <Reveal>
            <SectionHead label="Questions">
              Asked before, <em className="italic text-primary">answered.</em>
            </SectionHead>
          </Reveal>
          <Reveal delay={80}>
            <FaqList faqs={s.faqs} />
          </Reveal>
        </div>
      </section>

      {/* cta */}
      <section className="pb-[clamp(56px,8vw,96px)]">
        <div className="wrap">
          <div className="bloom-peach relative grid items-center gap-8 overflow-hidden rounded-[28px] border border-primary/25 px-[clamp(24px,5vw,64px)] py-[clamp(36px,6vw,72px)] shadow-[var(--shadow-float)] md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
            <img
              src={face}
              alt="Illustration of Sumanth"
              width={512}
              height={512}
              loading="lazy"
              className="mx-auto size-[clamp(110px,16vw,170px)] rounded-full border border-primary/25 bg-background shadow-[0_24px_50px_-26px_oklch(0.45_0.12_40/0.55)] md:mx-0"
            />
            <div className="text-center md:text-left">
              <h2 className="m-0 text-[clamp(2rem,5vw,3.6rem)] leading-[1.08]">
                Ready to <Pill emoji={s.emoji}>{CTA_WORD[s.slug]}</Pill>?
              </h2>
              <p className="mx-auto mb-7 mt-4 max-w-[48ch] text-[1rem] leading-relaxed text-brown md:mx-0">
                A 30-minute call is free. You leave with a scope, a price and a date, whether or not
                we work together.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={ctaPrimary}>
                  Book a 30-min call <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={whatsappLink(hi)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaGhost}
                >
                  WhatsApp me <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(s.name)}`}
                  className={ctaGhost}
                >
                  Email me
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <p className="mono-label mb-5 text-brown-soft">Other services</p>
            <ServiceCards list={others} />
          </div>
        </div>
      </section>
    </>
  );
}

function PriceLines({ lines, big }: { lines: Service["launch"]["lines"]; big?: boolean }) {
  return (
    <ul className="m-0 list-none space-y-4 p-0">
      {lines.map((l) => (
        <li key={l.label}>
          <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
            {l.label}
          </p>
          <p
            className={`m-0 mt-1 font-serif leading-none ${big ? "text-[clamp(2.4rem,5vw,3.4rem)]" : "text-[clamp(1.7rem,3.4vw,2.2rem)]"}`}
          >
            {l.price.usd}
          </p>
          <p className="m-0 mt-1 text-[0.9rem] text-brown">{l.price.inr}</p>
        </li>
      ))}
    </ul>
  );
}

export function PromiseGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {promises.map((p, i) => (
        <Reveal key={p.title} delay={i * 70} className="h-full">
          <div className="h-full rounded-2xl border border-border-strong bg-card/60 p-6">
            <p className="m-0 text-[1.6rem]" aria-hidden="true">
              {p.emoji}
            </p>
            <h3 className="m-0 mt-3 font-serif text-[1.35rem] leading-tight">{p.title}</h3>
            <p className="m-0 mt-2 text-[0.9rem] leading-relaxed text-brown">{p.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (
    <div className="divide-y divide-border-strong border-y border-border-strong">
      {faqs.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[1.3rem] leading-snug [&::-webkit-details-marker]:hidden">
            {q}
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full border border-border-strong font-mono text-base text-brown transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="m-0 mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed text-brown">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function ServiceCards({ list }: { list: Service[] }) {
  return (
    <ul
      className={`m-0 grid list-none gap-4 p-0 sm:grid-cols-2 ${list.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
    >
      {list.map((o) => (
        <li key={o.slug}>
          <Link
            to="/services/$slug"
            params={{ slug: o.slug }}
            className="group flex h-full flex-col rounded-2xl border border-border-strong bg-card/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-card"
          >
            <span className="flex items-center justify-between">
              <span className="text-[1.6rem]" aria-hidden="true">
                {o.emoji}
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
                {o.index} / 04
              </span>
            </span>
            <span className="mt-4 font-serif text-[1.45rem] leading-tight transition-colors group-hover:text-primary">
              {o.name}
            </span>
            <span className="mt-2 flex-1 text-[0.9rem] leading-snug text-brown">{o.short}</span>
            <span className="mt-5 block border-t border-border pt-4">
              <span className="block font-mono text-[0.56rem] uppercase tracking-[0.1em] text-brown-soft">
                Launch price from
              </span>
              <span className="mt-1 block font-serif text-[1.25rem]">{o.from.usd}</span>
              <span className="block text-[0.78rem] text-brown-soft">{o.from.inr}</span>
            </span>
            <span className="mt-4 font-mono text-[0.64rem] uppercase tracking-[0.06em] text-foreground transition-colors group-hover:text-primary">
              See how it works →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Legitimacy: real, checkable facts about the builder, and real kind words about what ships. */
export function TrustBlock({ service }: { service?: Service }) {
  const repos = useGithub().repos.filter((r) => !r.fork).length;
  const more = Math.max(5, Math.floor(repos / 5) * 5);
  const facts: {
    emoji: string;
    title: string;
    body: string;
    href: string;
    ext?: boolean;
    cta: string;
  }[] = [
    {
      emoji: "🏷️",
      title: "Built and sold LegalDeep AI",
      body: "A real product, built from zero and sold in October 2026. The public posts are linked in the case study.",
      href: "/work/legaldeep-ai",
      cta: "See the public record",
    },
    {
      emoji: "🚀",
      title: "Galley Resume is live",
      body: `${GALLEY_PROOF}. Free to try, still being built, open to anyone right now.`,
      href: GALLEY_URL,
      ext: true,
      cta: "Open galleyresume.com",
    },
    {
      emoji: "🛍️",
      title: "A real client's storefront",
      body: "A custom store for an Indian sarees and nighties label, live today with real products.",
      href: "/work/sri-vastrika",
      cta: "Read the case study",
    },
    {
      emoji: "💻",
      title: `${more}+ public repos`,
      body: "All the code is readable on GitHub, including the open-source tools behind my products.",
      href: `https://${GITHUB}`,
      ext: true,
      cta: "Read the code",
    },
  ];
  return (
    <section className={section} id="trust">
      <div className="wrap">
        <Reveal>
          <SectionHead
            label="Who you'd be hiring"
            sub="Don't take my word for it. Every line here is something you can open and check in a minute."
          >
            Real work. <em className="italic text-primary">Real record.</em>
          </SectionHead>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => {
            const inner = (
              <>
                <span className="text-[1.6rem]" aria-hidden="true">
                  {f.emoji}
                </span>
                <span className="mt-3 block font-serif text-[1.35rem] leading-tight transition-colors group-hover:text-primary">
                  {f.title}
                </span>
                <span className="mt-2 block flex-1 text-[0.88rem] leading-relaxed text-brown">
                  {f.body}
                </span>
                <span className="mt-4 block font-mono text-[0.62rem] uppercase tracking-[0.06em] text-foreground transition-colors group-hover:text-primary">
                  {f.cta} {f.ext ? "↗" : "→"}
                </span>
              </>
            );
            const cls =
              "group flex h-full flex-col rounded-2xl border border-border-strong bg-card/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-card";
            return (
              <Reveal key={f.title} delay={i * 70} className="h-full">
                {f.ext ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link to={f.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8">
          <IntroVideo className="mx-auto max-w-[860px]" />
        </Reveal>

        <div className="mt-8 grid items-start gap-8 rounded-[24px] border border-border-strong bg-card/60 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <div className="flex items-center gap-5">
            <img
              src={face}
              alt="Illustration of Sumanth"
              width={512}
              height={512}
              loading="lazy"
              className="size-20 shrink-0 rounded-full border border-border-strong bg-background"
            />
            <div>
              <p className="m-0 font-serif text-[1.6rem] leading-tight">Sumanth Chary</p>
              <p className="m-0 mt-1 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft">
                Indie hacker · Hyderabad, India
              </p>
              <p className="m-0 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.85rem]">
                <a
                  href={`https://www.${LINKEDIN}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown underline decoration-border-strong underline-offset-4 hover:text-primary"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`https://${GITHUB}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown underline decoration-border-strong underline-offset-4 hover:text-primary"
                >
                  GitHub ↗
                </a>
                <a
                  href={RESUME_URL}
                  download="Sumanth-Chary-Resume.pdf"
                  className="text-brown underline decoration-border-strong underline-offset-4 hover:text-primary"
                >
                  Resume ↓
                </a>
              </p>
            </div>
          </div>
          <div>
            <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-primary">
              What people say about what I ship · Galley Resume
            </p>
            <ul className="m-0 mt-3 grid list-none gap-3 p-0 sm:grid-cols-2">
              {voices.slice(0, 4).map((v) => (
                <li
                  key={v.name}
                  className="rounded-xl border border-border bg-background/70 p-4 text-[0.86rem] leading-snug text-brown"
                >
                  “{v.quote}”
                  <span className="mt-2 block font-mono text-[0.58rem] uppercase tracking-[0.08em] text-brown-soft">
                    {v.name} · {v.where}
                  </span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-3 text-[0.75rem] leading-snug text-brown-soft">
              These are public comments about Galley Resume, my own product, copied as written.
              {service && service.slug !== "websites"
                ? " This service is new, which is why it has a launch price."
                : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
