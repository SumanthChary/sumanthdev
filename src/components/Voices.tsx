import { Reveal } from "@/components/Reveal";
import { Pill } from "@/components/Pill";
import { GALLEY_PROOF, GALLEY_URL, voices } from "@/data/voices";

/** Real comments from people who tried Galley Resume, with where they posted them. */
export function Voices() {
  return (
    <section id="voices" className="border-t border-border-strong py-[clamp(72px,10vw,120px)]">
      <div className="wrap">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
              Galley Resume · launch
            </p>
            <h2 className="mt-5 text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.06] tracking-[-0.02em]">
              In other people's <Pill emoji="💬">words.</Pill>
            </h2>
          </div>
          <div className="max-w-[40ch]">
            <p className="m-0 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-foreground">
              <span className="size-2 rounded-full bg-primary" />
              {GALLEY_PROOF}
            </p>
            <p className="m-0 mt-2 text-[0.92rem] leading-relaxed text-brown">
              Posted publicly by builders and students after trying it. Copied exactly as written.
            </p>
          </div>
        </Reveal>

        <ul className="m-0 list-none gap-4 p-0 [column-gap:1rem] md:columns-2 lg:columns-3">
          {voices.map((v, i) => (
            <li key={v.name} className="mb-4 break-inside-avoid">
              <Reveal delay={(i % 3) * 80}>
                <figure className="m-0 rounded-[22px] border border-border-strong bg-card p-6">
                  <blockquote className="m-0 font-serif text-[1.35rem] leading-[1.3] tracking-[-0.005em] text-foreground">
                    “{v.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-[0.9rem] font-medium text-foreground">{v.name}</span>
                    {v.href ? (
                      <a
                        href={v.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-brown-soft transition-colors hover:text-primary"
                      >
                        on {v.where} ↗
                      </a>
                    ) : (
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-brown-soft">
                        on {v.where}
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-8" delay={120}>
          <a
            href={GALLEY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-area inline-block border-b border-border-strong pb-1 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            See them all on galleyresume.com ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
