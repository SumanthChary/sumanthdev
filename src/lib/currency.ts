import { useEffect, useState } from "react";

export type Currency = "INR" | "USD";

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** India sees rupees, everyone else dollars. */
export const currencyForCountry = (country: string): Currency => (country === "IN" ? "INR" : "USD");

/**
 * Fallback when the host sends no country header (local dev, an unknown host): an Indian
 * timezone or an Indian language region (en-IN, hi-IN …) means India.
 */
function guessCurrencyFromBrowser(): Currency {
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
 * The visitor's currency. With a country from the server it is decided immediately — in the
 * server-rendered HTML too, so there is no flash. Without one it starts as USD (so hydration
 * matches) and corrects itself right after mount from the browser's timezone/language.
 */
export function useCurrency(country: string | null): Currency {
  const [guess, setGuess] = useState<Currency>("USD");
  useEffect(() => {
    if (!country) setGuess(guessCurrencyFromBrowser());
  }, [country]);
  return country ? currencyForCountry(country) : guess;
}
