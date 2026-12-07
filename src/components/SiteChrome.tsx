import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";

export const RESUME_URL = "/Sumanth-Chary-Resume.pdf";
export const EMAIL = "sumanthcharyy@gmail.com";
export const X_HANDLE = "SumanthChary07";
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
  { href: "/#playground", label: "Play" },
  { href: "/#lab", label: "GitHub" },
  { href: "/#about", label: "About" },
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

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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
        <nav aria-label="Sections" className="hidden gap-7 lg:gap-9 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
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
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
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
            href="/#contact"
            className="rounded-full bg-foreground px-[18px] py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-background transition-colors duration-300 hover:bg-primary"
          >
            Say hello
          </a>
        </div>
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

      {open && (
        <nav
          aria-label="Mobile sections"
          className="mx-auto flex max-h-[calc(100svh-4.5rem)] max-w-[1200px] flex-col gap-1 overflow-y-auto overscroll-contain border-t border-border px-[clamp(20px,4vw,56px)] pb-8 pt-4 md:hidden"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-border py-3.5 font-serif text-2xl text-foreground"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-foreground px-6 py-4 text-center font-mono text-[0.74rem] uppercase tracking-[0.05em] text-background"
            >
              Say hello
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-foreground py-[clamp(72px,10vw,120px)] text-on-dark"
    >
      <div aria-hidden="true" className="night-bloom pointer-events-none absolute inset-0" />
      <div className="wrap">
        <p className="mono-label mb-4 flex items-center gap-2.5 text-primary before:h-px before:w-3.5 before:bg-primary before:content-['']">
          Get in touch
        </p>
        <h2 className="mb-9 max-w-[15ch] text-[clamp(2.1rem,6vw,4.4rem)] leading-[1.08] text-on-dark">
          Like what you see? Say hello.
        </h2>
        <p className="mb-8 max-w-[46ch] text-[0.95rem] leading-relaxed text-on-dark-muted">
          Tell me what you want built. Grab a 30-minute call on my calendar, or message me. I reply
          within a day, usually the same evening IST, and you always talk to me directly.
        </p>
        <div className="flex flex-col gap-8 border-t border-on-dark-muted/25 pt-8 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-center font-mono text-[0.78rem] uppercase tracking-[0.05em] text-foreground transition-colors duration-300 hover:bg-on-dark"
            >
              Book a 30-min call
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-block rounded-full border border-on-dark-muted/40 px-7 py-4 text-center font-mono text-[0.78rem] uppercase tracking-[0.05em] text-on-dark transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Email me
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-on-dark-muted/40 px-7 py-4 font-mono text-[0.78rem] uppercase tracking-[0.05em] text-on-dark transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              WhatsApp me
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="flex flex-col gap-4 break-words font-mono sm:gap-2.5 text-[0.84rem] sm:text-[0.88rem]">
            <a
              href={`https://x.com/${X_HANDLE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area text-on-dark-muted hover:text-primary"
            >
              @{X_HANDLE} · X / Twitter
            </a>
            <a
              href={`https://www.${LINKEDIN}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area text-on-dark-muted hover:text-primary"
            >
              {LINKEDIN}
            </a>
            <a
              href={`https://${GITHUB}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area text-on-dark-muted hover:text-primary"
            >
              {GITHUB}
            </a>
            <a
              href={`https://${PEERLIST}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area text-on-dark-muted hover:text-primary"
            >
              {PEERLIST}
            </a>

            <a
              href={RESUME_URL}
              download="Sumanth-Chary-Resume.pdf"
              className="tap-area text-on-dark-muted hover:text-primary"
            >
              Download resume ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const col = "font-mono text-[0.64rem] uppercase tracking-[0.12em] text-on-dark-muted/70";
  const link =
    "inline-flex py-1.5 text-[0.92rem] text-on-dark-muted transition-colors hover:text-primary";
  return (
    <footer className="border-t border-on-dark-muted/20 bg-foreground">
      <div className="wrap py-[clamp(48px,7vw,80px)]">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div>
            <Link
              to="/"
              className="font-serif text-[clamp(2.6rem,6vw,3.8rem)] italic leading-none text-on-dark"
            >
              sumanth<b className="not-italic text-primary">.</b>
            </Link>
            <p className="mt-5 max-w-[36ch] text-[0.95rem] leading-relaxed text-on-dark-muted">
              Indie hacker building AI products end to end. Sold LegalDeep AI in October 2026.
              PostPro AI and Galley Resume are live.
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-on-dark-muted/25 px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-on-dark">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Open to new projects
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:contents">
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
              </ul>
            </nav>

            <nav aria-label="Elsewhere">
              <p className={col}>Elsewhere</p>
              <ul className="m-0 mt-3 list-none p-0">
                {[
                  ["GitHub", `https://${GITHUB}`],
                  ["LinkedIn", `https://www.${LINKEDIN}`],
                  ["X", `https://x.com/${X_HANDLE}`],
                  ["Peerlist", `https://${PEERLIST}`],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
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
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>
                    WhatsApp ↗
                  </a>
                </li>
                <li>
                  <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={link}>
                    Book a call ↗
                  </a>
                </li>
                <li>
                  <a href={RESUME_URL} className={link}>
                    Resume
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-on-dark-muted/20 pt-6 font-mono text-[0.68rem] tracking-[0.04em] text-on-dark-muted max-sm:pb-12 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sumanth Chary · Hyderabad, India</span>
          <a href="#top" className="py-2 transition-colors hover:text-primary sm:py-0">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
