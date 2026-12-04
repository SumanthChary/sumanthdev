import { useEffect, useState } from "react";
import type { Offer, Price, Range } from "@/data/site";

export type Currency = "INR" | "USD";

export function formatMoney(amount: number, currency: Currency): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

const SYMBOL: Record<Currency, string> = { INR: "₹", USD: "$" };
const grouped = (n: number, cur: Currency) =>
  new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en-US").format(n);

/** "$149–299", "₹3,000–6,000", or "from $1,500" when there's no upper end. */
export function formatRange(range: Range, cur: Currency): string {
  const s = SYMBOL[cur];
  return range.hi === undefined
    ? `from ${s}${grouped(range.lo, cur)}`
    : `${s}${grouped(range.lo, cur)}–${grouped(range.hi, cur)}`;
}

/** "$500–1,200 + $49–99/month", "$400–900 one-time", "$49–149/month" … */
export function describePrice(
  o: Pick<Offer, "price" | "monthly" | "priceNote">,
  cur: Currency,
): string {
  const parts: string[] = [];
  if (o.price) parts.push(formatRange(o.price[cur], cur) + (o.priceNote ? ` ${o.priceNote}` : ""));
  if (o.monthly) parts.push(`${formatRange(o.monthly[cur], cur)}/month`);
  return parts.join(" + ");
}

/** The headline number for search engines: the first amount a customer pays. */
export function startingAmount(o: Pick<Offer, "price" | "monthly">, cur: Currency): number {
  return (o.price ?? o.monthly)?.[cur].lo ?? 0;
}

export type { Price };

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
