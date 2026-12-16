import { Link } from "@tanstack/react-router";
import { Fragment, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import face from "@/assets/media/sumanth-face.webp";
import { Pill } from "@/components/Pill";
import { useGithub } from "@/components/github/useGithub";
import { PixelText } from "@/components/PixelText";
import { ThemeToggle } from "@/components/ThemeToggle";

export const RESUME_URL = "/Sumanth-Chary-Resume.pdf";
export const EMAIL = "hello@sumanthchary.com";
export const X_HANDLE = "SumanthChary07";
export const INSTAGRAM = "https://www.instagram.com/sumanth.devv/";
export const LINKEDIN = "linkedin.com/in/sumanthchary";
export const PHONE = "+91 8125228079";
export const PHONE_RAW = "+918125228079";
export const WHATSAPP = "https://wa.me/918125228079";
/** WhatsApp deep link with the message already typed, one tap from "interested" to "sent". */
export const whatsappLink = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const CALENDLY = "https://calendly.com/sumanthcharyy/30min";

export function Wordmark({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="tap-area font-serif text-2xl italic text-foreground">
      sumanth<b className="not-italic text-primary">.</b>
    </Link>
  );
}

export const GITHUB = "github.com/SumanthChary";
export const PEERLIST = "peerlist.io/sumanthdev";

const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/demos", label: "Demos" },
  { href: "/#lab", label: "GitHub" },
  { href: "/#skills", label: "Skills" },
  { href: "/about", label: "About" },
];

/** Tracks which home-page section is under the header so the nav can highlight it. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const navIds = navLinks.filter((l) => l.href.startsWith("/#")).map((l) => l.href.replace("/#", ""));

/** The "Services" header item: opens on hover, click or keyboard, closes on Escape / outside click. */
function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const hold = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const release = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={hold}
      onMouseLeave={release}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group relative flex items-center gap-1.5 pb-1 font-mono text-[0.74rem] uppercase tracking-[0.06em] transition-colors hover:text-foreground",
          open ? "text-foreground" : "text-brown",
        )}
      >
        Services
        <svg
          aria-hidden="true"
          viewBox="0 0 10 6"
          className={cn("size-2 transition-transform duration-300", open && "rotate-180")}
        >
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span
          className={cn(
            "absolute inset-x-0 bottom-0 h-px bg-primary transition-[width] duration-300 ease-[var(--ease-out-soft)]",
            open ? "w-full" : "w-0",
          )}
        />
      </button>

      <div
        id="services-menu"
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-[min(600px,calc(100vw-48px))] -translate-x-1/2 pt-4"
      >
        <div className="animate-fade-rise overflow-hidden rounded-2xl border border-border-strong bg-background shadow-[0_30px_70px_-30px_oklch(0.3_0.04_50/0.55)]">
          <ul className="m-0 grid list-none grid-cols-2 gap-px bg-border p-0">
            {services.map((sv) => (
              <li key={sv.slug} className="bg-background">
                <Link
                  to="/services/$slug"
                  params={{ slug: sv.slug }}
                  onClick={() => setOpen(false)}
                  className="group/item flex h-full flex-col gap-1.5 p-5 transition-colors hover:bg-[oklch(0.975_0.02_70)] dark:hover:bg-[oklch(0.24_0.02_60)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="text-xl" aria-hidden="true">
                      {sv.emoji}
                    </span>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-primary">
                      from {sv.from.usd}
                    </span>
                  </span>
                  <span className="font-serif text-[1.18rem] leading-tight text-foreground transition-colors group-hover/item:text-primary">
                    {sv.name}
                  </span>
                  <span className="text-[0.8rem] leading-snug text-brown">{sv.short}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/services"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between border-t border-border-strong bg-card/70 px-5 py-3 font-mono text-[0.66rem] uppercase tracking-[0.07em] text-brown transition-colors hover:text-primary"
          >
            Compare all four services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const active = useActiveSection(navIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border-strong bg-background transition-shadow duration-500",
        scrolled || open ? "shadow-[0_10px_30px_-24px_oklch(0.3_0.04_50/0.5)]" : "shadow-none",
      )}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-[clamp(20px,3vw,36px)] py-2.5 min-[1280px]:border-x min-[1280px]:border-border-strong md:flex md:justify-between md:py-3.5">
        <Wordmark />
        <nav aria-label="Sections" className="hidden items-center gap-7 lg:gap-9 md:flex">
          {navLinks.map((l, i) => (
            <Fragment key={l.href}>
              {i === 1 && <ServicesMenu />}
              <a
                href={l.href}
                aria-current={active === l.href.replace("/#", "") ? "location" : undefined}
                className={cn(
                  "group relative pb-1 font-mono text-[0.74rem] uppercase tracking-[0.06em] transition-colors hover:text-foreground",
                  active === l.href.replace("/#", "") ? "text-foreground" : "text-brown",
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px bg-primary transition-[width] duration-300 ease-[var(--ease-out-soft)] group-hover:w-full",
                    active === l.href.replace("/#", "") ? "w-full" : "w-0",
                  )}
                />
              </a>
            </Fragment>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label="Open quick navigation"
            className="hidden items-center gap-2 rounded-full border border-border-strong px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-brown transition-colors hover:border-primary hover:text-primary lg:flex [@media(hover:none)]:!hidden"
          >
            Jump to
            <kbd className="rounded border border-border-strong px-1.5 py-px text-[0.6rem]">⌘K</kbd>
          </button>
          <a
            href={RESUME_URL}
            download="Sumanth-Chary-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-[18px] py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-primary-foreground shadow-[0_8px_20px_-10px_oklch(0.618_0.203_34/0.8)] transition-colors duration-300 hover:bg-foreground"
          >
            Resume
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="size-11" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong text-foreground md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300",
                  open && "top-1/2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300",
                  open && "bottom-1/2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile sections"
          className="mx-auto flex max-h-[calc(100svh-4.5rem)] max-w-[1200px] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-border px-[clamp(20px,4vw,56px)] pb-8 pt-4 md:hidden"
        >
          {navLinks.map((l, i) => (
            <Fragment key={l.href}>
              {i === 1 && (
                <div className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={svcOpen}
                    onClick={() => setSvcOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-3.5 text-left font-serif text-2xl text-foreground"
                  >
                    Services
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 10 6"
                      className={cn(
                        "size-3 transition-transform duration-300",
                        svcOpen && "rotate-180",
                      )}
                    >
                      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                  {svcOpen && (
                    <ul className="m-0 mb-3 grid list-none gap-1 p-0">
                      {services.map((sv) => (
                        <li key={sv.slug}>
                          <Link
                            to="/services/$slug"
                            params={{ slug: sv.slug }}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-card"
                          >
                            <span className="text-xl" aria-hidden="true">
                              {sv.emoji}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-serif text-[1.15rem] leading-tight text-foreground">
                                {sv.name}
                              </span>
                              <span className="block font-mono text-[0.58rem] uppercase tracking-[0.08em] text-primary">
                                from {sv.from.usd}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          to="/services"
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 font-mono text-[0.66rem] uppercase tracking-[0.07em] text-brown"
                        >
                          Compare all four →
                        </Link>
                      </li>
                    </ul>
                  )}
                </div>
              )}
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 font-serif text-2xl text-foreground"
              >
                {l.label}
              </a>
            </Fragment>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={RESUME_URL}
              download="Sumanth-Chary-Resume.pdf"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-6 py-4 text-center font-mono text-[0.74rem] uppercase tracking-[0.05em] text-primary-foreground"
            >
              Resume ↓
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="py-[clamp(64px,9vw,112px)]">
      <div className="wrap">
        <div className="bloom-peach relative grid items-center gap-8 overflow-hidden rounded-[28px] border border-primary/25 px-[clamp(24px,5vw,64px)] py-[clamp(36px,6vw,72px)] shadow-[var(--shadow-float)] md:grid-cols-[auto_minmax(0,1fr)] md:gap-14">
          <div className="relative mx-auto md:mx-0">
            <img
              src={face}
              alt="Illustration of Sumanth"
              width={512}
              height={512}
              loading="lazy"
              className="size-[clamp(120px,18vw,200px)] rounded-full border border-primary/25 bg-background shadow-[0_24px_50px_-26px_oklch(0.45_0.12_40/0.55)]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 grid size-11 place-items-center rounded-full bg-background text-xl shadow-[var(--shadow-float)] md:size-12 md:text-2xl"
            >
              👋
            </span>
          </div>
          <div className="text-center md:text-left">
            <p className="mono-label mb-4 flex items-center justify-center gap-2.5 text-primary before:h-px before:w-3.5 before:bg-primary before:content-[''] md:justify-start">
              Let's build something
            </p>
            <h2 className="m-0 text-[clamp(2.3rem,6.4vw,4.6rem)] leading-[1.08]">
              Want to <Pill emoji="🤝">collab?</Pill>
            </h2>
            <p className="mx-auto mb-8 mt-5 max-w-[48ch] text-[1rem] leading-relaxed text-brown md:mx-0">
              Got an idea, a product to ship, or something to make together? Tell me what you have.
              I reply within a day, usually the same evening IST, and you always talk to me
              directly.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap md:justify-start">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-background transition-colors duration-300 hover:bg-primary"
              >
                Book a 30-min call
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center rounded-full border border-border-strong bg-background/60 px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Email me
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong bg-background/60 px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                WhatsApp me
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const IH_POST =
  "https://www.indiehackers.com/post/i-was-annoyed-by-24-month-resume-builders-so-i-built-one-you-pay-for-once-DTiPZadXPiTRSar2n57f";

export function SiteFooter() {
  const col = "font-mono text-[0.64rem] uppercase tracking-[0.12em] text-on-dark-muted/70";
  const link =
    "inline-flex py-1.5 text-[0.92rem] text-on-dark-muted transition-colors hover:text-primary";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  // every public repo that is not a fork, rounded down to a multiple of 5 so "N+" is always true
  const repoCount = useGithub().repos.filter((r) => !r.fork).length;
  const moreRepos = Math.max(5, Math.floor(repoCount / 5) * 5);
  return (
    <footer className="relative overflow-hidden border-t border-border bg-ink text-on-dark">
      <div className="wrap pt-[clamp(52px,7vw,88px)]">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div className="lg:pr-6">
            <Link to="/" className="font-serif text-[2.4rem] italic leading-none text-on-dark">
              sumanth<b className="not-italic text-primary">.</b>
            </Link>
            <p className="mt-5 max-w-[26ch] font-serif text-[1.55rem] leading-[1.2] text-on-dark">
              I'm obsessed with building and design. Fast enough to{" "}
              <em className="text-primary">ship.</em>
            </p>
            <a
              href={RESUME_URL}
              download="Sumanth-Chary-Resume.pdf"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-primary-foreground transition-colors hover:bg-on-dark hover:text-foreground"
            >
              Download resume
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:contents">
            <nav aria-label="Work">
              <p className={col}>Work</p>
              <ul className="m-0 mt-3 list-none p-0">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link to="/work/$slug" params={{ slug: p.slug }} className={link}>
                      {p.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={`https://${GITHUB}?tab=repositories`}
                    {...ext}
                    className={`${link} text-primary hover:text-on-dark`}
                  >
                    More {moreRepos}+ on GitHub ↗
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Explore">
              <p className={col}>Explore</p>
              <ul className="m-0 mt-3 list-none p-0">
                {[
                  ["Services", "/services"],
                  ["Demos", "/demos"],
                  ["Selected work", "/#work"],
                  ["Open source", "/#lab"],
                  ["Skills", "/#skills"],
                  ["About", "/about"],
                  ["Collab", "/#contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className={link}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Elsewhere">
              <p className={col}>Elsewhere</p>
              <ul className="m-0 mt-3 list-none p-0">
                {[
                  ["GitHub", `https://${GITHUB}`],
                  ["LinkedIn", `https://www.${LINKEDIN}`],
                  ["X", `https://x.com/${X_HANDLE}`],
                  ["Instagram", INSTAGRAM],
                  ["Peerlist", `https://${PEERLIST}`],
                  ["Indie Hackers", IH_POST],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} {...ext} className={link}>
                      {label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Contact">
              <p className={col}>Contact</p>
              <ul className="m-0 mt-3 list-none p-0">
                <li>
                  <a href={`mailto:${EMAIL}`} className={link}>
                    Email
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP} {...ext} className={link}>
                    WhatsApp ↗
                  </a>
                </li>
                <li>
                  <a href={CALENDLY} {...ext} className={link}>
                    Book a call ↗
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-on-dark-muted/20 pt-6 font-mono text-[0.68rem] tracking-[0.04em] text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sumanth Chary · Hyderabad, India</span>
          <a href="#top" className="py-2 transition-colors hover:text-primary sm:py-0">
            Back to top ↑
          </a>
        </div>
      </div>

      {/* the name, huge and quiet, cropped by the page edge */}
      <p
        aria-hidden="true"
        className="m-0 mt-6 select-none overflow-hidden text-center font-serif uppercase leading-[0.78] tracking-[-0.02em] text-[min(25vw,340px)] text-on-dark/[0.1] [mask-image:linear-gradient(to_bottom,black_40%,transparent_96%)]"
      >
        <PixelText res={36}>Sumanth</PixelText>
      </p>
    </footer>
  );
}
