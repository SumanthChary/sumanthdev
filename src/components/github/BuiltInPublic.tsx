import { useEffect, useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { GITHUB_URL, langColor, repoBlurbs } from "@/data/github";
import { computeStats, type Day, type Repo } from "@/lib/github";
import { useGithub } from "./useGithub";

const LEVELS = [
  "bg-[oklch(0.192_0.011_60/0.07)]",
  "bg-[oklch(0.88_0.09_45)]",
  "bg-[oklch(0.8_0.13_40)]",
  "bg-[oklch(0.68_0.16_35)]",
  "bg-primary",
] as const;

const fmtDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const fmtMonth = (iso: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";

/** The contribution calendar: columns of weeks that ripple in, with a hover/tap readout. */
function Heatmap({ days }: { days: Day[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Day | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth; // phones: start at the latest weeks
  }, [days.length]);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const weeks = useMemo(() => {
    if (!days.length) return [];
    const pad = new Date(`${days[0]!.date}T00:00:00Z`).getUTCDay();
    const cells: (Day | null)[] = [...Array.from({ length: pad }, () => null), ...days];
    const out: (Day | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [days]);

  const months = weeks.map((w, i) => {
    const first = w.find(Boolean);
    const prev = weeks[i - 1]?.find(Boolean);
    if (!first) return "";
    const m = first.date.slice(0, 7);
    return !prev || prev.date.slice(0, 7) !== m
      ? new Date(`${first.date}T00:00:00Z`).toLocaleDateString("en-GB", {
          month: "short",
          timeZone: "UTC",
        })
      : "";
  });

  const spaced = months.map((m, i) => (m && (months[i + 1] || months[i + 2]) ? "" : m));

  return (
    <div>
      <div
        ref={scroller}
        className="-mx-1 overflow-x-auto pb-2"
        data-lenis-prevent
        role="img"
        aria-label={`GitHub contribution calendar, ${days.length} days`}
      >
        <div className="mx-1 w-max">
          <div
            className="mb-1.5 grid grid-flow-col gap-[3px] lg:gap-[4px] font-mono text-[0.55rem] uppercase tracking-[0.08em] text-brown-soft"
            aria-hidden="true"
          >
            {spaced.map((m, i) => (
              <span key={i} className="relative block h-3 w-[11px] lg:w-[15px]">
                <span className="absolute left-0 top-0 whitespace-nowrap">{m}</span>
              </span>
            ))}
          </div>
          <div
            ref={grid}
            className="grid grid-flow-col gap-[3px] lg:gap-[4px]"
            aria-hidden="true"
            onMouseLeave={() => setHover(null)}
          >
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-flow-row gap-[3px] lg:gap-[4px]">
                {week.map((d, di) =>
                  d ? (
                    <span
                      key={d.date}
                      onMouseEnter={() => setHover(d)}
                      onClick={() => setHover(d)}
                      className={`size-[11px] lg:size-[15px] rounded-[3px] transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] hover:scale-150 hover:ring-1 hover:ring-foreground/40 ${LEVELS[Math.max(0, Math.min(4, d.level))]} ${
                        inView ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                      style={{ transitionDelay: inView ? `${wi * 12 + di * 6}ms` : "0ms" }}
                    />
                  ) : (
                    <span key={`pad-${di}`} className="size-[11px] lg:size-[15px]" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown-soft">
        <span aria-live="polite" className="min-h-[1.2em] text-foreground">
          {hover
            ? `${hover.count === 0 ? "No" : hover.count} contribution${hover.count === 1 ? "" : "s"} · ${fmtDay(hover.date)}`
            : "Hover or tap a day"}
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          Less
          {LEVELS.map((cls, i) => (
            <span key={i} className={`size-[11px] rounded-[3px] ${cls}`} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

function RepoCard({ r }: { r: Repo }) {
  const site = r.homepage && !/github\.com/i.test(r.homepage) ? r.homepage : null;
  const squash = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
  const own = r.description && squash(r.description) !== squash(r.name) ? r.description : null;
  const blurb = own ?? repoBlurbs[r.name] ?? null;
  return (
    <a
      href={site || r.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glow-card group flex h-full flex-col rounded-xl border border-border bg-frame/40 p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-frame"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0 break-words font-mono text-[0.86rem] text-foreground transition-colors group-hover:text-primary">
          {r.name}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-brown-soft transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        >
          ↗
        </span>
      </span>
      <span
        className={`mt-2 line-clamp-3 flex-1 text-[0.86rem] leading-snug ${blurb ? "text-brown" : "italic text-brown-soft"}`}
      >
        {blurb ?? "No description yet — the code speaks for itself."}
      </span>
      <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-brown-soft">
        {r.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="size-[7px] rounded-full"
              style={{ backgroundColor: langColor(r.language) ?? "var(--color-primary)" }}
            />
            {r.language}
          </span>
        )}
        {r.stars > 0 && <span>★ {r.stars}</span>}
        {r.pushedAt && <span>Updated {fmtMonth(r.pushedAt)}</span>}
        {site && (
          <span className="rounded-full border border-primary/40 px-2 py-0.5 text-primary">
            Live
          </span>
        )}
        {r.fork && <span className="rounded-full border border-border px-2 py-0.5">Fork</span>}
        {r.archived && (
          <span className="rounded-full border border-border px-2 py-0.5">Archived</span>
        )}
      </span>
    </a>
  );
}

type Sort = "recent" | "stars" | "name";

/** "Built in public": live stats, the contribution calendar, languages and every public repo. */
export function BuiltInPublic() {
  const data = useGithub();
  const stats = useMemo(() => computeStats(data), [data]);
  const [q, setQ] = useState("");
  const [lang, setLang] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("recent");
  const [all, setAll] = useState(false);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = data.repos.filter(
      (r) =>
        (lang === "All" || r.language === lang) &&
        (!needle ||
          r.name.toLowerCase().includes(needle) ||
          (r.description ?? repoBlurbs[r.name] ?? "").toLowerCase().includes(needle)),
    );
    return [...list].sort((a, b) =>
      sort === "stars"
        ? b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt)
        : sort === "name"
          ? a.name.localeCompare(b.name)
          : b.pushedAt.localeCompare(a.pushedAt),
    );
  }, [data.repos, q, lang, sort]);
  const shown = all || q || lang !== "All" ? filtered : filtered.slice(0, 9);
  const totalLangRepos = stats.languages.reduce((s, l) => s + l.count, 0);

  const statCards = [
    { label: "Contributions, last 12 months", value: stats.total },
    { label: "Days I shipped code", value: stats.activeDays },
    { label: "Longest streak (days)", value: stats.longestStreak },
    { label: "Public repos", value: stats.publicRepos },
  ];

  return (
    <section id="lab" className="border-t border-border-strong py-[clamp(72px,10vw,110px)]">
      <div className="wrap">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[54ch]">
            <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Built in public
            </p>
            <h2 className="mt-3.5 text-[clamp(1.9rem,4vw,2.8rem)]">The work behind the work.</h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-brown">
              Straight from GitHub: every public repo and every day I pushed code. Client and
              product code is private — this is the part you can read.
            </p>
          </div>
          <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brown-soft">
            <span
              className={`size-2 rounded-full ${data.live ? "bg-[oklch(0.7_0.17_145)]" : "bg-brown-soft"}`}
            />
            {data.live ? "Live from GitHub" : `Snapshot · ${fmtMonth(data.fetchedAt)}`}
          </span>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {statCards.map((s) => (
            <div key={s.label} className="bg-background p-5 sm:p-6">
              <p className="m-0 font-serif text-[clamp(2rem,4vw,2.8rem)] leading-none text-foreground">
                <CountUp value={s.value} />
              </p>
              <p className="mb-0 mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-brown-soft">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-5 rounded-xl border border-border bg-frame/40 p-5 sm:p-6">
          <Heatmap days={data.days} />
          {stats.busiest && (
            <p className="mb-0 mt-4 border-t border-border pt-4 text-[0.9rem] text-brown">
              Busiest day:{" "}
              <span className="text-foreground">{stats.busiest.count} contributions</span> on{" "}
              {fmtDay(stats.busiest.date)}.
            </p>
          )}
        </Reveal>

        {totalLangRepos > 0 && (
          <Reveal className="mt-5">
            <div className="flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
              {stats.languages.map((l) => (
                <span
                  key={l.name}
                  style={{
                    width: `${(l.count / totalLangRepos) * 100}%`,
                    backgroundColor: langColor(l.name) ?? "var(--color-brown-soft)",
                  }}
                />
              ))}
            </div>
            <p className="mb-0 mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-brown">
              {stats.languages.map((l) => (
                <span key={l.name} className="flex items-center gap-1.5">
                  <span
                    className="size-[7px] rounded-full"
                    style={{ backgroundColor: langColor(l.name) ?? "var(--color-brown-soft)" }}
                  />
                  {l.name}{" "}
                  <span className="text-brown-soft">
                    {Math.round((l.count / totalLangRepos) * 100)}%
                  </span>
                </span>
              ))}
            </p>
          </Reveal>
        )}

        <Reveal className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by language">
            {["All", ...stats.languages.map((l) => l.name)].map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={`rounded-full border px-3.5 py-2 font-mono text-[0.64rem] uppercase tracking-[0.06em] transition-colors duration-300 ${
                  lang === l
                    ? "border-foreground bg-foreground text-background"
                    : "border-border-strong text-brown hover:border-primary hover:text-primary"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search repos…"
              aria-label="Search repos"
              className="w-full min-w-0 rounded-full border border-border-strong bg-background px-4 py-2 font-mono text-[0.72rem] text-foreground outline-none transition-colors placeholder:text-brown-soft focus:border-primary md:w-56"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              aria-label="Sort repos"
              className="rounded-full border border-border-strong bg-background px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-brown outline-none focus:border-primary"
            >
              <option value="recent">Recent</option>
              <option value="stars">Stars</option>
              <option value="name">A–Z</option>
            </select>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => (
            <RepoCard key={r.name} r={r} />
          ))}
        </div>
        {shown.length === 0 && (
          <p className="mt-6 text-center font-mono text-[0.72rem] uppercase tracking-[0.1em] text-brown-soft">
            No repos match.
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {!all && !q && lang === "All" && filtered.length > 9 && (
            <button
              type="button"
              onClick={() => setAll(true)}
              className="rounded-full border border-border-strong px-6 py-3 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Show all {filtered.length} repos
            </button>
          )}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-area border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            github.com/SumanthChary ↗
          </a>
        </div>
      </div>
    </section>
  );
}
