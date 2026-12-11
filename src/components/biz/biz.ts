import { useSyncExternalStore } from "react";

/**
 * The visitor's business, typed once and reused by every demo on the site (the "try it" phone,
 * the receptionist call, the WhatsApp bot). Lives in memory plus sessionStorage, never sent anywhere.
 */
export type BizType = "salon" | "clinic" | "plumber" | "restaurant" | "gym" | "store";

export type BizTemplate = {
  type: BizType;
  emoji: string;
  label: string;
  sampleName: string;
  tagline: [string, string];
  offers: [string, string, string];
  customer: string;
  ask: string;
  slot: string;
  slot2: string;
  /** the word for what gets booked */
  booking: string;
  /** an urgent call for this kind of business */
  urgent: string;
  hours: string;
  /** brand hue for the generated site */
  hue: number;
};

export const templates: Record<BizType, BizTemplate> = {
  salon: {
    type: "salon",
    emoji: "💇",
    label: "Salon",
    sampleName: "Glow Studio",
    tagline: ["Hair you love,", "booked in 30 seconds."],
    offers: ["Cut & style", "Colour", "Bridal"],
    customer: "Priya",
    ask: "Hi, can I get a haircut tomorrow evening?",
    slot: "tomorrow at 6:30 pm",
    slot2: "tomorrow at 7:15 pm",
    booking: "appointment",
    urgent: "I have a wedding tomorrow and need to come in today",
    hours: "10 am to 8 pm, Tuesday to Sunday",
    hue: 20,
  },
  clinic: {
    type: "clinic",
    emoji: "🦷",
    label: "Clinic",
    sampleName: "Smile Dental",
    tagline: ["Gentle care,", "same-week visits."],
    offers: ["Check-up", "Cleaning", "Consultation"],
    customer: "Rahul",
    ask: "Hi, do you have a slot for a bad toothache?",
    slot: "today at 5:15 pm",
    slot2: "tomorrow at 11:00 am",
    booking: "appointment",
    urgent: "I'm in a lot of pain and my face is swelling",
    hours: "9 am to 7 pm, Monday to Saturday",
    hue: 205,
  },
  plumber: {
    type: "plumber",
    emoji: "🔧",
    label: "Plumber",
    sampleName: "Rapid Plumbing",
    tagline: ["Leak at home?", "We're on the way."],
    offers: ["Leak repair", "Drain unblock", "Water heater"],
    customer: "Anita",
    ask: "Hi, my kitchen sink is leaking. Can someone come?",
    slot: "today between 2 and 4 pm",
    slot2: "tomorrow between 9 and 11 am",
    booking: "visit",
    urgent: "Water is flooding the bathroom floor right now",
    hours: "8 am to 9 pm, every day",
    hue: 240,
  },
  restaurant: {
    type: "restaurant",
    emoji: "🍽️",
    label: "Restaurant",
    sampleName: "Spice Route",
    tagline: ["Your table", "is waiting."],
    offers: ["Dine-in", "Takeaway", "Parties"],
    customer: "Arjun",
    ask: "Hi, table for 4 this Saturday at 8?",
    slot: "Saturday at 8:00 pm for 4",
    slot2: "Saturday at 8:45 pm for 4",
    booking: "table",
    urgent: "I booked for tonight but I'm running 30 minutes late",
    hours: "noon to 11 pm, every day",
    hue: 45,
  },
  gym: {
    type: "gym",
    emoji: "🏋️",
    label: "Gym",
    sampleName: "Iron House",
    tagline: ["Your first session", "is on us."],
    offers: ["Personal training", "Group classes", "Memberships"],
    customer: "Sneha",
    ask: "Hi, can I try a class this week?",
    slot: "Thursday at 7:00 am",
    slot2: "Friday at 6:30 pm",
    booking: "trial session",
    urgent: "I want to cancel my membership today",
    hours: "5 am to 11 pm, every day",
    hue: 150,
  },
  store: {
    type: "store",
    emoji: "🛍️",
    label: "Store",
    sampleName: "Kala Boutique",
    tagline: ["New arrivals", "every Friday."],
    offers: ["New arrivals", "Alterations", "Gift cards"],
    customer: "Meera",
    ask: "Hi, is the blue kurta in size M available?",
    slot: "held for pickup today until 7 pm",
    slot2: "delivered tomorrow before noon",
    booking: "order",
    urgent: "My order was supposed to arrive today and it hasn't",
    hours: "11 am to 9 pm, Monday to Saturday",
    hue: 330,
  },
};

export const bizTypes = Object.keys(templates) as BizType[];

export type Biz = { name: string; type: BizType; city: string; custom: boolean };

const KEY = "sc-biz";
const fallback: Biz = {
  name: templates.salon.sampleName,
  type: "salon",
  city: "Hyderabad",
  custom: false,
};
let state: Biz = fallback;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw) as Partial<Biz>;
      if (v.type && v.type in templates && typeof v.name === "string") {
        state = { ...fallback, ...v } as Biz;
      }
    }
  } catch {
    /* storage blocked: keep the sample */
  }
}

export function setBiz(next: Partial<Biz>) {
  state = { ...state, ...next };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  subs.forEach((f) => f());
}

export function useBiz(): Biz & { t: BizTemplate } {
  const b = useSyncExternalStore(
    (cb) => {
      load();
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => {
      load();
      return state;
    },
    () => fallback,
  );
  const t = templates[b.type];
  return { ...b, name: b.name.trim() || t.sampleName, t };
}

/** "Glow Studio" -> "GS", for the little logo tile. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** The site's accent in the visitor's brand hue. */
export const hueColor = (hue: number, l = 0.6, c = 0.17) => `oklch(${l} ${c} ${hue})`;

/** "appointment" -> "an appointment", "table" -> "a table" */
export const withArticle = (w: string) => `${/^[aeiou]/i.test(w) ? "an" : "a"} ${w}`;
