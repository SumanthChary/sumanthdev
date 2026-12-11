import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useGithub } from "@/components/github/useGithub";
import { LuffySprite } from "@/components/LuffySprite";
import { PixelText } from "@/components/PixelText";
import { Reveal } from "@/components/Reveal";
import { CALENDLY, GITHUB, RESUME_URL } from "@/components/SiteChrome";
import { projects, type Project } from "@/data/projects";
import { achievements } from "@/data/site";
import { GALLEY_URL } from "@/data/voices";

const label =
  "mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']";

function Head({
  kicker,
  children,
  aside,
}: {
  kicker: string;
  children: React.ReactNode;
  aside?: string;
}) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className={label}>{kicker}</p>
        <h2 className="m-0 mt-4 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.04] tracking-[-0.02em]">
          {children}
        </h2>
      </div>
      {aside && (
        <p className="m-0 max-w-[36ch] text-[0.96rem] leading-relaxed text-brown">{aside}</p>
      )}
    </Reveal>
  );
}

/* ───────────────────────── Highlights ───────────────────────── */

export function Highlights() {
  const repos = useGithub().repos.filter((r) => !r.fork).length;
  const more = Math.max(5, Math.floor(repos / 5) * 5);
  const stats: { n: string; what: string; proof: string; href: string; ext?: boolean }[] = [
    {
      n: String(projects.length),
      what: "products shipped, design to launch",
      proof: "See them all",
      href: "#work",
    },
    {
      n: "1",
      what: "AI startup built and sold: LegalDeep AI, Oct 2026",
      proof: "Public record",
      href: "/work/legaldeep-ai#public-record",
    },
    {
      n: "75+",
      what: "upvotes on Galley Resume's launch",
      proof: "galleyresume.com",
      href: GALLEY_URL,
      ext: true,
    },
    {
      n: `${more}+`,
      what: "public repos, all readable",
      proof: "GitHub",
      href: `https://${GITHUB}`,
      ext: true,
    },
  ];

  return (
    <section id="highlights" className="py-[clamp(72px,9vw,120px)]">
      <div className="wrap">
        <Head kicker="Highlights" aside="Every number links to something you can open and check.">
          Proof, not <PixelText>promises.</PixelText>
        </Head>

        <ul className="m-0 grid list-none grid-cols-2 overflow-hidden rounded-[24px] border border-border-strong bg-card/60 p-0 lg:grid-cols-4">
          {stats.map((s, i) => {
            const cls =
              "group flex h-full flex-col justify-between gap-6 p-5 transition-colors duration-300 hover:bg-card sm:p-7";
            const inner = (
              <>
                <span className="block font-serif text-[clamp(3.2rem,7vw,5.6rem)] leading-[0.9] text-foreground">
                  <PixelText res={18}>{s.n}</PixelText>
                </span>
                <span>
                  <span className="block text-[0.95rem] leading-snug text-brown">{s.what}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-foreground transition-colors group-hover:text-primary">
                    {s.proof} {s.ext ? "↗" : "→"}
                  </span>
                </span>
              </>
            );
            return (
              <li
                key={s.what}
                className={`border-border-strong ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                {s.ext ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <a href={s.href} className={cls}>
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        {/* two doors: one for builders and teams, one for business owners */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-[24px] border border-border-strong bg-card/60 p-7 sm:p-9">
              <p className="m-0 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
                🧑‍💻 For founders and teams
              </p>
              <p className="m-0 mt-4 font-serif text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1]">
                An AI product, from idea to <em className="italic text-primary">paying users.</em>
              </p>
              <p className="m-0 mt-3 max-w-[46ch] flex-1 text-[0.98rem] leading-relaxed text-brown">
                Interface, backend, AI, payments and the launch, built by the same pair of hands.
                MVPs, agents, internal tools.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-background transition-colors hover:bg-primary"
                >
                  See the work ↓
                </a>
                <a
                  href={RESUME_URL}
                  download="Sumanth-Chary-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] transition-colors hover:border-primary hover:text-primary"
                >
                  Resume ↓
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={90}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] bg-ink p-7 text-on-dark dark:ring-1 dark:ring-border-strong sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-primary/30 blur-3xl"
              />
              <p className="relative m-0 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
                🏪 For local businesses
              </p>
              <p className="relative m-0 mt-4 font-serif text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1]">
                Turn missed calls into <em className="italic text-primary">booked customers.</em>
              </p>
              <p className="relative m-0 mt-3 max-w-[46ch] flex-1 text-[0.98rem] leading-relaxed text-on-dark-muted">
                Websites that make the phone ring, AI chat and WhatsApp, a voice receptionist, and
                one system tying it together. Fixed prices.
              </p>
              <div className="relative mt-7 flex flex-wrap gap-3">
                <Link
                  to="/demos"
                  hash="business"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-primary-foreground transition-colors hover:bg-on-dark hover:text-foreground"
                >
                  Try it on your business →
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-on-dark/25 px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-on-dark transition-colors hover:border-primary hover:text-primary"
                >
                  Services & prices
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Work ───────────────────────── */

/** layout of the showcase: Galley leads, the sale and the client next, then the rest */
const ORDER: { slug: string; span: string; focus?: string }[] = [
  { slug: "galley-resume", span: "lg:col-span-4 lg:row-span-2" },
  { slug: "legaldeep-ai", span: "lg:col-span-2" },
  { slug: "sri-vastrika", span: "lg:col-span-2" },
  { slug: "postpro-ai", span: "lg:col-span-2" },
  { slug: "airwrite", span: "lg:col-span-2" },
  { slug: "flipscan-ai", span: "lg:col-span-2", focus: "55% 30%" },
];

function WorkCard({
  p,
  span,
  focus,
  big,
}: {
  p: Project;
  span: string;
  focus?: string | undefined;
  big: boolean;
}) {
  const src = p.hero ?? p.concept?.src;
  const live = p.live;
  return (
    <Link
      to="/work/$slug"
      params={{ slug: p.slug }}
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border border-border-strong bg-card transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-primary hover:shadow-[0_30px_60px_-34px_oklch(0.3_0.04_50/0.55)] ${span}`}
    >
      <div
        className={`relative overflow-hidden bg-frame ${big ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}
      >
        {src && (
          <img
            src={src}
            alt={`${p.title} ${p.hero ? "screenshot" : "concept illustration"}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            style={{ objectPosition: focus ?? "50% 0%" }}
          />
        )}
        {big && p.mobileCover && (
          <span className="absolute bottom-[-6%] right-[5%] hidden w-[22%] rotate-[4deg] rounded-[22px] bg-ink p-1.5 shadow-[0_30px_50px_-20px_oklch(0.2_0.03_50/0.7)] transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-0 sm:block">
            <img
              src={p.mobileCover}
              alt=""
              loading="lazy"
              className="block aspect-[9/17] w-full rounded-[17px] object-cover object-top"
            />
          </span>
        )}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] backdrop-blur ${live ? "bg-ink/85 text-on-dark" : "bg-background/85 text-brown"}`}
        >
          <span
            className={`size-1.5 rounded-full ${live ? "animate-pulse bg-[#4ade80]" : "border border-brown-soft"}`}
          />
          {p.status}
        </span>
        {p.client && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-primary-foreground">
            Client
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="m-0 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
            {p.tag}
          </p>
          <h3
            className={`m-0 mt-1.5 font-serif leading-tight transition-colors group-hover:text-primary ${big ? "text-[clamp(1.8rem,3.4vw,2.6rem)]" : "text-[1.55rem]"}`}
          >
            {p.title}
          </h3>
          <p
            className={`m-0 mt-2 text-[0.9rem] leading-snug text-brown ${big ? "max-w-[56ch]" : "line-clamp-2"}`}
          >
            {p.description}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-border-strong text-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}

export function WorkShowcase() {
  const cards = ORDER.flatMap((o) => {
    const p = projects.find((x) => x.slug === o.slug);
    return p ? [{ ...o, p }] : [];
  });
  const rest = projects.filter((p) => !ORDER.some((o) => o.slug === p.slug));
  return (
    <section id="work" className="border-t border-border-strong py-[clamp(72px,9vw,120px)]">
      <div className="wrap">
        <Head
          kicker="Selected work"
          aside="Products I designed, built and launched, one sold, plus a client store. Open any one for the full story."
        >
          Things I've <PixelText>shipped.</PixelText>
        </Head>
        <div className="grid gap-5 lg:auto-rows-[minmax(0,auto)] lg:grid-cols-6">
          {[
            ...cards,
            ...rest.map((p) => ({ slug: p.slug, span: "lg:col-span-2", p, focus: undefined })),
          ].map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 80} className={`flex ${c.span}`}>
              <WorkCard p={c.p} span="w-full" focus={c.focus} big={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Skills ───────────────────────── */

const SKILLS: { emoji: string; title: string; line: string; items: string[] }[] = [
  {
    emoji: "✏️",
    title: "Design",
    line: "Interfaces people trust in the first five seconds.",
    items: [
      "Product & UI design",
      "Brand & logo",
      "Design systems",
      "Motion & micro-interactions",
      "Copywriting",
    ],
  },
  {
    emoji: "⚙️",
    title: "Build",
    line: "Typed, fast, and shipped to production.",
    items: [
      "TypeScript",
      "React",
      "TanStack Start",
      "Tailwind CSS",
      "Canvas & MediaPipe",
      "Shopify & Liquid",
    ],
  },
  {
    emoji: "🧠",
    title: "AI",
    line: "AI that does the job, not a demo that breaks.",
    items: [
      "Claude & LLM APIs",
      "AI agents & tools",
      "Prompt design",
      "Open-source Claude skills",
      "Voice & chat agents",
    ],
  },
  {
    emoji: "🚀",
    title: "Ship",
    line: "From first commit to first paying user.",
    items: [
      "Supabase",
      "Payments (Dodo)",
      "Lovable for speed",
      "SEO",
      "Vercel",
      "Launches on Peerlist",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-t border-border-strong py-[clamp(72px,9vw,120px)]">
      <div className="wrap">
        <Head
          kicker="Skills"
          aside="Design and engineering in one head, so nothing gets lost in a handoff."
        >
          What I bring to the <PixelText>table.</PixelText>
        </Head>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((g, i) => (
            <Reveal key={g.title} delay={i * 70} className="h-full">
              <div className="group h-full rounded-[22px] border border-border-strong bg-card/60 p-6 transition-colors duration-300 hover:border-primary hover:bg-card">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl border border-border-strong bg-background text-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    {g.emoji}
                  </span>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-brown-soft">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="m-0 mt-5 font-serif text-[2rem] leading-none">{g.title}</h3>
                <p className="m-0 mt-2 text-[0.88rem] leading-snug text-brown">{g.line}</p>
                <ul className="m-0 mt-5 flex list-none flex-wrap gap-1.5 p-0">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-background px-2.5 py-1 text-[0.78rem] text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 rounded-[22px] border border-border-strong p-6 sm:p-7" delay={80}>
          <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
            Recognition
          </p>
          <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a) => (
              <li key={a.title} className="border-l-2 border-primary pl-3">
                <span className="block text-[0.95rem] leading-snug text-foreground">{a.title}</span>
                <span className="mt-1 block font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown-soft">
                  {a.by}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Luffy ───────────────────────── */

const MOVES: {
  key: string;
  label: string;
  doing: string;
  row: number;
  frames: number;
  fps: number;
}[] = [
  { key: "wave", doing: "Waving", label: "👋 Wave", row: 3, frames: 4, fps: 6 },
  { key: "run", doing: "Running", label: "🏃 Run", row: 1, frames: 8, fps: 12 },
  { key: "jump", doing: "Jumping", label: "⬆️ Jump", row: 4, frames: 5, fps: 8 },
  { key: "flex", doing: "Flexing", label: "💪 Flex", row: 8, frames: 6, fps: 6 },
  { key: "dash", doing: "Dashing", label: "⚡ Dash", row: 7, frames: 6, fps: 10 },
];

export function LuffyBand() {
  const [move, setMove] = useState(MOVES[0]!);
  return (
    <section
      id="luffy"
      className="relative overflow-hidden border-t border-border-strong bg-[oklch(0.955_0.03_70)] dark:bg-[oklch(0.19_0.018_55)] py-[clamp(64px,8vw,104px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.12] [background-image:linear-gradient(oklch(0.85_0.04_60)_1px,transparent_1px),linear-gradient(90deg,oklch(0.85_0.04_60)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal>
          <p className={label}>Easter egg</p>
          <h2 className="m-0 mt-4 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.04]">
            Meet <PixelText>Luffy.</PixelText>
          </h2>
          <p className="m-0 mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-brown">
            Serious work, not a serious website. Luffy lives here. Teach him a move, or summon him
            and he'll run around the page while you read.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {MOVES.map((m) => (
              <button
                key={m.key}
                type="button"
                aria-pressed={move.key === m.key}
                onClick={() => setMove(m)}
                className={`rounded-full border px-4 py-2 text-[0.88rem] transition-all active:scale-95 ${move.key === m.key ? "border-foreground bg-foreground text-background" : "border-border-strong bg-background hover:border-primary hover:text-primary"}`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("luffy-summon"))}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-primary-foreground shadow-[0_14px_30px_-14px_oklch(0.618_0.203_34/0.9)] transition-colors hover:bg-foreground"
          >
            Summon him onto the page ✦
          </button>
        </Reveal>
        <Reveal delay={90} className="relative mx-auto w-full max-w-[460px]">
          <div className="relative grid aspect-[5/4] place-items-end justify-center overflow-hidden rounded-[28px] border border-border-strong bg-background shadow-[var(--shadow-float)]">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[22%] border-t-2 border-dashed border-border-strong bg-[repeating-linear-gradient(90deg,oklch(0.93_0.03_70)_0_12px,oklch(0.9_0.04_65)_12px_24px)]"
            />
            <LuffySprite
              key={move.key}
              row={move.row}
              frames={move.frames}
              fps={move.fps}
              className="relative mb-[14%] block h-[250px] w-[230px] [--luffy-scale:2.2]"
            />
            <span className="absolute left-4 top-4 rounded-full border border-border-strong bg-card px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-brown">
              {move.doing}
            </span>
          </div>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-4 -right-2 rotate-[-4deg] rounded-[14px_14px_4px_14px] border border-border-strong bg-card px-4 py-2.5 font-serif text-[1.15rem] italic shadow-[var(--shadow-float)] transition-transform hover:rotate-0"
          >
            psst, he says book a call →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
