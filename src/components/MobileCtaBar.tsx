import { useEffect, useState } from "react";
import { CALENDLY, whatsappLink } from "@/components/SiteChrome";

/** Phones only: once past the first screen, WhatsApp and a call are always one tap away. */
export function MobileCtaBar({ message }: { message?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector("footer");
      const nearEnd = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > window.innerHeight * 0.9 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`fixed bottom-3 left-[76px] right-3 z-40 flex gap-2 transition-all duration-500 ease-[var(--ease-out-soft)] md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"}`}
    >
      <a
        href={whatsappLink(message ?? "Hi Sumanth, I saw your site. Can we talk?")}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25d366] px-3 py-3.5 font-mono text-[0.68rem] uppercase tracking-[0.05em] text-[#06301a] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)]"
      >
        💬 WhatsApp
      </a>
      <a
        href={CALENDLY}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-3 py-3.5 font-mono text-[0.68rem] uppercase tracking-[0.05em] text-background shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)]"
      >
        📅 Book a call
      </a>
    </div>
  );
}
