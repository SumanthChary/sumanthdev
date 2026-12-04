import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { CALENDLY, whatsappLink } from "@/components/SiteChrome";
import { offers } from "@/data/site";
import { formatMoney, useCurrency } from "@/lib/currency";

const custom = offers.find((o) => o.slug === "custom-builds")!;
const quickFix = offers.find((o) => o.slug === "quick-fix")!;

/** Two clear doors: build something new (the main one), or grow a local business (→ /services). */
export function WorkWithMe({ country }: { country: string | null }) {
  const currency = useCurrency(country);
  const from = (o: typeof custom) => formatMoney(o.price![currency].lo, currency);

  return (
    <section id="work-with-me" className="border-t border-border-strong py-[clamp(64px,9vw,110px)]">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[56ch]">
          <p className="mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            Work with me
          </p>
          <h2 className="mt-3.5 text-[clamp(1.9rem,4vw,2.8rem)]">
            Two ways in. Same person the whole way.
          </h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <article className="glow-card relative flex h-full flex-col overflow-hidden rounded-xl border border-primary/50 bg-foreground p-7 text-on-dark sm:p-9">
              <div
                aria-hidden="true"
                className="night-bloom pointer-events-none absolute inset-0 opacity-70"
              />
              <div className="relative flex h-full flex-col">
                <p className="m-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">
                  For founders & teams
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.3rem)] leading-tight text-on-dark">
                  Build something new.
                </h3>
                <p className="mt-3 max-w-[46ch] text-[0.96rem] leading-relaxed text-on-dark-muted">
                  AI products and MVPs, agents that do real work, internal tools and client portals
                  — designed, built and launched by the person who built and sold LegalDeep.
                </p>
                <ul className="m-0 mt-6 flex list-none flex-col gap-2 p-0 text-[0.9rem] text-on-dark">
                  {[
                    "A live link early — you watch it come together",
                    "Fixed price per milestone, never hourly",
                    "You own the code, the domain and the data",
                  ].map((x) => (
                    <li
                      key={x}
                      className="relative pl-4 before:absolute before:left-0 before:top-[0.62em] before:h-px before:w-2 before:bg-primary before:content-['']"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mb-0 mt-7 font-serif text-[2rem] leading-none text-primary">
                  from {from(custom)}
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-7">
                  <a
                    href={CALENDLY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine rounded-full bg-primary px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:bg-on-dark"
                  >
                    Book a 30-min call ↗
                  </a>
                  <a
                    href={whatsappLink(
                      "Hi Sumanth, I saw your portfolio and I want to build something. Here's the idea: ",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-on-dark-muted/40 px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-on-dark transition-colors duration-300 hover:border-primary hover:text-primary"
                  >
                    Pitch me on WhatsApp ↗
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="glow-card flex h-full flex-col rounded-xl border border-border p-7 sm:p-9">
              <p className="m-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brown-soft">
                For local businesses
              </p>
              <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2rem)] leading-tight">
                Never miss a customer.
              </h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-brown">
                A site that brings calls, missed calls answered by text in a minute, reviews on
                autopilot. Fixed prices, month-to-month, a free Leak Report first.
              </p>
              <p className="mb-0 mt-6 font-serif text-[1.7rem] leading-none text-foreground">
                from {from(quickFix)}
              </p>
              <div className="mt-auto pt-7">
                <Link
                  to="/services"
                  className="inline-flex rounded-full border border-border-strong px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  See services & prices →
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
