import { useEffect, useState } from "react";

/** Sun/moon switch. Remembers the choice; with no choice it follows the device. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* storage blocked */
      }
      if (saved) return;
      document.documentElement.classList.toggle("dark", e.matches);
      setDark(e.matches);
    };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    const next = !dark;
    const root = document.documentElement;
    root.classList.add("theme-fading");
    root.classList.toggle("dark", next);
    window.setTimeout(() => root.classList.remove("theme-fading"), 400);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage blocked */
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Lights on" : "Lights off"}
      className={`group relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-border-strong text-foreground transition-colors hover:border-foreground ${className}`}
    >
      {/* sun */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`absolute size-[18px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${dark ? "translate-y-6 rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"}`}
      >
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </g>
      </svg>
      {/* moon */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`absolute size-[17px] text-primary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${dark ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0"}`}
      >
        <path d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z" fill="currentColor" />
      </svg>
    </button>
  );
}
