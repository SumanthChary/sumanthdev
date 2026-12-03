import { useEffect, useState } from "react";

export type Currency = "INR" | "USD";

const STORAGE_KEY = "currency";

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Best guess at "is this visitor in India?" without an IP lookup, so it works on any host:
 * an Indian timezone, or an Indian language region (en-IN, hi-IN, te-IN …).
 */
export function detectCurrency(): Currency {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return "INR";
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
    if (langs.some((l) => /-IN$/i.test(l))) return "INR";
  } catch {
    /* fall through */
  }
  return "USD";
}

/**
 * [currency, setCurrency]. Server render and first client render are both USD, so hydration
 * always matches; right after mount it switches to the visitor's saved choice, or the detected one.
 */
export function useCurrency(): [Currency, (c: Currency) => void] {
  const [currency, setState] = useState<Currency>("USD");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage can be blocked */
    }
    setState(saved === "INR" || saved === "USD" ? saved : detectCurrency());
  }, []);

  const setCurrency = (c: Currency) => {
    setState(c);
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      /* ignore */
    }
  };

  return [currency, setCurrency];
}
