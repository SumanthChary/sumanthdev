import { Reveal } from "@/components/Reveal";
import { CALENDLY, whatsappLink } from "@/components/SiteChrome";
import { assurances, freebies, offers, tiers, type Price } from "@/data/site";
import { describePrice, formatMoney, useCurrency } from "@/lib/currency";

const eyebrow =
  "mono-label flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']";

const dash =
  "relative pl-4 before:absolute before:left-0 before:top-[0.62em] before:h-px before:w-2 before:bg-primary before:content-['']";

const wa = (text: string) => whatsappLink(`Hi Sumanth, I found your portfolio. ${text}`);

/** Pricing: free door-openers → three ways in → every offer → why it's an easy yes. */
export function PricingSection({ country }: { country: string | null }) {
  const currency = useCurrency(country);
  const india = currency === "INR";
  const list = offers.filter((o) => !o.indiaOnly || india);
  const money = (p: Price) => formatMoney(p[currency].lo, currency);

  return (
    <section id="investment" className="border-t border-border-strong py-[clamp(64px,9vw,110px)]">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[56ch]">
          <p className={eyebrow}>What it costs</p>
          <h2 className="mt-3.5 text-[clamp(1.9rem,4vw,2.8rem)]">
            Priced before we start. Never by the hour.
          </h2>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-brown">
            Start free. Then pick a starting point — every number below is a range, and you get an
            exact fixed quote in writing before anything begins.
          </p>
        </Reveal>

        {/* free door-openers */}
        <Reveal className="grid gap-4 md:grid-cols-2">
          {freebies.map((f) => (
            <div
              key={f.slug}
              className="glow-card flex flex-col rounded-xl border border-dashed border-primary/50 bg-frame/40 p-6"
            >
              <p className="m-0 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Free · {f.time}
              </p>
              <h3 className="mt-3 text-[1.5rem] leading-tight">{f.name}</h3>
              <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-brown">{f.note}</p>
              <a
                href={wa(
                  f.slug === "leak-report"
                    ? "I'd like a free Leak Report for my business. My website or listing is: "
                    : "I'd like to ask about a free homepage preview. My business is: ",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-area mt-5 w-fit border-b border-border-strong pb-1 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {f.cta} ↗
              </a>
            </div>
          ))}
        </Reveal>
        <p className="mb-0 mt-3 text-[0.84rem] text-brown-soft">
          Free things are useful even if you never hire me.
        </p>

        {/* three ways in */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const featured = Boolean(t.badge);
            return (
              <Reveal key={t.slug} delay={i * 90}>
                <article
                  className={`glow-card relative flex h-full flex-col rounded-xl border p-6 transition-colors duration-300 hover:border-primary sm:p-7 ${
                    featured ? "border-primary/60 bg-frame/60" : "border-border"
                  }`}
                >
                  {featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-primary-foreground">
                      ⭐ {t.badge}
                    </span>
                  )}
                  <h3 className="text-[1.5rem] leading-tight">{t.name}</h3>

                  {t.custom ? (
                    <p className="mt-4 font-serif text-[2.2rem] leading-none text-primary">
                      Custom quote
                    </p>
                  ) : t.monthly && t.setup ? (
                    <>
                      <p className="mt-4 font-serif text-[2.2rem] leading-none text-primary">
                        {money(t.monthly)}
                        <span className="ml-1 text-[1.1rem] text-brown">/month</span>
                      </p>
                      <p className="mb-0 mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brown-soft">
                        + {money(t.setup)} setup
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="mt-4 font-serif text-[2.2rem] leading-none text-primary">
                        from {t.price ? money(t.price) : null}
                      </p>
                      <p className="mb-0 mt-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brown-soft">
                        {t.priceNote}
                      </p>
                    </>
                  )}

                  <p className="mt-5 text-[0.92rem] leading-relaxed text-foreground">{t.who}</p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-brown">{t.what}</p>

                  {t.perks && t.separately && (
                    <div className="mt-5 border-t border-border pt-5">
                      <p className="m-0 text-[0.84rem] leading-snug text-brown-soft">{t.bundle}</p>
                      <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[0.88rem] leading-snug text-foreground">
                        {t.perks.map((x) => (
                          <li key={x} className={dash}>
                            {x}
                          </li>
                        ))}
                      </ul>
                      <p className="mb-0 mt-4 text-[0.8rem] leading-snug text-brown-soft">
                        Bought separately: at least {money(t.separately.setup)} setup +{" "}
                        {money(t.separately.monthly)}/month.
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-6">
                    <a
                      href={wa(`I'm interested in the "${t.name}" plan. Here's my business: `)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-shine block rounded-full px-5 py-3 text-center font-mono text-[0.7rem] uppercase tracking-[0.05em] transition-colors duration-300 ${
                        featured
                          ? "bg-foreground text-background hover:bg-primary"
                          : "border border-border-strong text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {t.cta} ↗
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* every offer, à la carte */}
        <Reveal className="mt-14">
          <p className={eyebrow}>Or pick exactly what you need</p>
          <div className="mt-6 border-t border-border-strong">
            {list.map((o) => (
              <details key={o.slug} className="group border-b border-border">
                <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-5 transition-colors hover:text-primary md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.6fr)_auto_auto] md:gap-x-8 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-[1.12rem] leading-snug">{o.name}</span>
                    <span className="mt-0.5 block text-[0.84rem] leading-snug text-brown-soft">
                      {o.tagline}
                    </span>
                  </span>
                  <span className="hidden text-right font-mono text-[0.7rem] uppercase tracking-[0.06em] text-brown-soft md:block md:text-left">
                    {o.time ?? ""}
                  </span>
                  <span className="col-start-1 font-mono text-[0.78rem] tracking-[0.02em] text-foreground md:col-start-auto md:text-right">
                    {describePrice(o, currency)}
                    {o.footnote && (
                      <span className="block text-[0.64rem] uppercase tracking-[0.1em] text-brown-soft">
                        {o.footnote}
                      </span>
                    )}
                    {o.time && (
                      <span className="mt-0.5 block text-[0.64rem] uppercase tracking-[0.1em] text-brown-soft md:hidden">
                        {o.time}
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-2 row-start-1 font-mono text-primary transition-transform duration-300 group-open:rotate-45 md:col-start-auto md:row-start-auto"
                  >
                    +
                  </span>
                </summary>
                <div className="grid gap-5 pb-6 md:grid-cols-[1fr_auto] md:items-end">
                  <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.92rem] leading-snug text-brown">
                    {o.includes.map((x) => (
                      <li key={x} className={dash}>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={wa(
                      `I'm interested in "${o.name}" (${describePrice(o, currency)}). Here's my business: `,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-area w-fit border-b border-border-strong pb-1 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Discuss this ↗
                  </a>
                </div>
              </details>
            ))}
          </div>
        </Reveal>

        {/* why it's an easy yes */}
        <Reveal className="mt-14">
          <p className={eyebrow}>Why it's an easy yes</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {assurances.map((a, i) => (
              <div key={a.title} className="bg-background p-6">
                <p className="m-0 font-mono text-[0.62rem] tracking-[0.14em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="m-0 mt-2 font-serif text-[1.3rem] leading-tight text-foreground">
                  {a.title}
                </h3>
                <p className="m-0 mt-2 text-[0.9rem] leading-relaxed text-brown">{a.note}</p>
              </div>
            ))}
            <div className="flex flex-col justify-center bg-background p-6">
              <p className="m-0 text-[0.9rem] leading-relaxed text-brown">
                I never promise revenue or a number of customers — only things I can deliver every
                time.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 flex flex-col gap-4 rounded-xl border border-dashed border-frame-border bg-frame/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 max-w-[60ch] text-[0.92rem] leading-relaxed text-brown">
            Not sure which fits? Ask for the free Leak Report — or talk it through on a 30-minute
            call. You'll leave with a scope, a price and a date.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={wa("I'd like a free Leak Report for my business. My website or listing is: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine rounded-full bg-foreground px-6 py-3 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-background transition-colors duration-300 hover:bg-primary"
            >
              Get my free Leak Report ↗
            </a>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border-strong px-6 py-3 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Book a 30-min call ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
