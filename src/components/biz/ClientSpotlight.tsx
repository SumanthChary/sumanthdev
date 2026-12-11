import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";

/** The real client: Sri Vastrika, shown as a desktop + phone pair with the owner's own message. */
export function ClientSpotlight() {
  const p = projects.find((x) => x.slug === "sri-vastrika");
  if (!p?.client) return null;
  return (
    <section className="border-t border-border-strong py-[clamp(56px,8vw,96px)]">
      <div className="wrap">
        <Reveal>
          <p className="mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            A real client, live today
          </p>
          <h2 className="m-0 mt-4 max-w-[20ch] text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08]">
            “It's too good! <em className="italic text-primary">I love it!</em>”
          </h2>
          <p className="m-0 mt-3 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brown-soft">
            Bhaskar, owner of Sri Vastrika, on WhatsApp
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <Reveal className="relative pb-10 pr-8 sm:pr-16">
            <div className="overflow-hidden rounded-[16px] border border-border-strong bg-card shadow-[var(--shadow-float)]">
              <div className="flex items-center gap-2 border-b border-border bg-background px-3 py-2">
                <span className="flex gap-1" aria-hidden="true">
                  <i className="size-[7px] rounded-full bg-foreground/15" />
                  <i className="size-[7px] rounded-full bg-foreground/15" />
                  <i className="size-[7px] rounded-full bg-foreground/15" />
                </span>
                <span className="flex-1 truncate text-center font-mono text-[0.6rem] text-brown">
                  srivastrika.store
                </span>
              </div>
              {p.hero && (
                <img
                  src={p.hero}
                  alt="Sri Vastrika storefront on desktop"
                  loading="lazy"
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              )}
            </div>
            {p.mobileCover && (
              <div className="absolute bottom-0 right-0 w-[30%] min-w-[110px] rounded-[26px] bg-foreground p-1.5 shadow-[0_30px_50px_-24px_oklch(0.3_0.04_50/0.7)]">
                <img
                  src={p.mobileCover}
                  alt="Sri Vastrika storefront on a phone"
                  loading="lazy"
                  className="block aspect-[9/19] w-full rounded-[21px] object-cover object-top"
                />
              </div>
            )}
          </Reveal>

          <Reveal delay={90}>
            <p className="m-0 text-[1.02rem] leading-relaxed text-brown">{p.brief}</p>
            <ul className="m-0 mt-5 list-none space-y-2.5 p-0">
              {p.client.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[0.98rem] leading-snug">
                  <span className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full bg-primary/12 font-mono text-[0.6rem] text-primary">
                    ✓
                  </span>
                  {o}
                </li>
              ))}
            </ul>
            {p.testimonial?.proof && (
              <figure className="m-0 mt-6 flex items-center gap-4 rounded-2xl border border-border-strong bg-card p-3">
                <img
                  src={p.testimonial.proof}
                  alt="Screenshot of Bhaskar's WhatsApp message: It's too good! I love it!"
                  loading="lazy"
                  className="h-20 w-auto rounded-lg border border-border object-cover"
                />
                <figcaption className="text-[0.82rem] leading-snug text-brown">
                  The actual message, unedited. Read the full scope and process in the case study.
                </figcaption>
              </figure>
            )}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                className="border-b border-border-strong pb-1 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Read the case study →
              </Link>
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-border-strong pb-1 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Visit the live store ↗
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
