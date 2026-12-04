import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Tilt } from "@/components/Tilt";
import { playables, skills } from "@/data/oss";

const eyebrow =
  "mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']";

/** "Play it now": live things a visitor can open in one click. */
export function PlayShelf() {
  return (
    <div className="mt-14">
      <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <p className={eyebrow}>Play it now</p>
        <p className="m-0 text-[0.86rem] text-brown-soft">
          Live, in your browser. Camera stays on your device.
        </p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {playables.map((g, i) => {
          const inner = (
            <>
              <Tilt max={4} className="overflow-hidden rounded-xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-foreground">
                  <img
                    src={g.image}
                    alt={`${g.name} — screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                  {g.external && (
                    <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-foreground/85 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-on-dark backdrop-blur">
                      <span className="size-1.5 animate-pulse rounded-full bg-[oklch(0.75_0.18_145)]" />{" "}
                      Live
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 grid size-11 translate-y-2 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-[var(--shadow-float)] transition-all duration-500 ease-[var(--ease-out-soft)] group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {g.external ? "▶" : "→"}
                  </span>
                </div>
              </Tilt>
              <h3 className="mt-4 text-[1.35rem] leading-tight transition-colors group-hover:text-primary">
                {g.name}
              </h3>
              <p className="mt-1.5 text-[0.9rem] leading-snug text-brown">{g.line}</p>
              <span className="mt-3 inline-block border-b border-border-strong pb-0.5 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                {g.cta} {g.external ? "↗" : "→"}
              </span>
            </>
          );
          return (
            <Reveal key={g.name} delay={i * 90}>
              {g.external ? (
                <a href={g.url} target="_blank" rel="noopener noreferrer" className="group block">
                  {inner}
                </a>
              ) : (
                <Link to="/work/$slug" params={{ slug: "airwrite" }} className="group block">
                  {inner}
                </Link>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/** Open-source Claude skills: a horizontal reel on phones, an editorial grid on desktop. */
export function OpenSource() {
  const [first, ...rest] = skills;
  return (
    <section id="open-source" className="border-t border-border-strong py-[clamp(64px,9vw,110px)]">
      <div className="wrap">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[56ch]">
            <p className={eyebrow}>Open source</p>
            <h2 className="mt-3.5 text-[clamp(1.9rem,4vw,2.8rem)]">Skills I've given away.</h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-brown">
              Free Claude skills that make AI do one job properly — each one designed, tested and
              documented like a product. MIT-licensed; install them in a minute.
            </p>
          </div>
          <a
            href="https://github.com/SumanthChary?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="tap-area border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            All on GitHub ↗
          </a>
        </Reveal>

        {first && (
          <Reveal>
            <a
              href={first.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid items-center gap-6 rounded-xl border border-border bg-frame/40 p-4 transition-colors duration-300 hover:border-primary sm:p-6 lg:grid-cols-[1.3fr_1fr]"
            >
              <div className="overflow-hidden rounded-lg border border-border">
                <img
                  src={first.image}
                  alt={`${first.name} banner`}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
                />
              </div>
              <div>
                {first.note && (
                  <p className="m-0 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-primary">
                    {first.note}
                  </p>
                )}
                <h3 className="mt-2 font-mono text-[1.3rem] text-foreground transition-colors group-hover:text-primary">
                  {first.name}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-brown">{first.line}</p>
                <span className="mt-4 inline-block border-b border-border-strong pb-0.5 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-foreground group-hover:border-primary group-hover:text-primary">
                  Open the repo ↗
                </span>
              </div>
            </a>
          </Reveal>
        )}

        <div
          className="-mx-[clamp(20px,4vw,56px)] mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(20px,4vw,56px)] pb-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0"
          data-lenis-prevent
        >
          {rest.map((s, i) => (
            <Reveal key={s.name} delay={i * 70} className="w-[84%] shrink-0 snap-start md:w-auto">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-xl border border-border bg-frame/40 p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={s.image}
                    alt={`${s.name} banner`}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mb-1 mt-3 px-1 text-[0.88rem] leading-snug text-brown">{s.line}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
