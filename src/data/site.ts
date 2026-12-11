/**
 * Single source of truth for the things people act on, offers, answers, availability.
 * The page, the structured data (SEO/GEO), the ⌘K palette and llms.txt all read from here.
 */

/** Flip `open` to false and the site stops saying you're taking projects. */
export const AVAILABILITY = {
  open: true,
  label: "Open to new projects",
  note: "replies within a day",
};

/** A price range in one currency. No `hi` means "from `lo`". */
export type Range = { lo: number; hi?: number };
export type Price = { USD: Range; INR: Range };

export type Offer = {
  slug: string;
  name: string;
  /** one line under the name */
  tagline: string;
  /** one-time / setup price; leave out for monthly-only plans */
  price?: Price;
  /** recurring price per month */
  monthly?: Price;
  /** appended to the price, e.g. "one-time" */
  priceNote?: string;
  /** typical delivery time */
  time?: string;
  /** a short caveat shown after the price, e.g. "Ad budget separate" */
  footnote?: string;
  /** only sold in India, hidden from visitors elsewhere */
  indiaOnly?: boolean;
  /** what's included, shown when the row is opened */
  includes: string[];
};

const r = (lo: number, hi?: number): Range => (hi === undefined ? { lo } : { lo, hi });

/**
 * Every offer, in both currencies. Edit numbers here and the whole site follows:
 * the pricing section, the pre-filled WhatsApp messages, search-engine data and llms.txt.
 */
export const offers: Offer[] = [
  {
    slug: "quick-fix",
    name: "Quick Fix",
    tagline: "Fix the specific problems from your Leak Report.",
    price: { USD: r(149, 299), INR: r(3000, 6000) },
    time: "2–3 days",
    includes: [
      "Broken buttons, wrong numbers and dead links fixed",
      "Slow pages sped up",
      "Missing booking link added",
      "Google Business Profile tidy-up",
      "One round of changes",
    ],
  },
  {
    slug: "book-ready-website",
    name: "Book-Ready Website",
    tagline: "For businesses with no site.",
    price: { USD: r(500, 1200), INR: r(8000, 15000) },
    monthly: { USD: r(49, 99), INR: r(1500, 3000) },
    time: "7 days",
    includes: [
      "5-page mobile-first site on your own domain",
      "Services, prices or “from” prices, reviews and a map",
      "Click-to-call, plus a booking or enquiry form that lands in your email or WhatsApp",
      "Basic SEO and Google Business Profile link-up",
      "The monthly fee covers hosting, small edits and a monthly check",
    ],
  },
  {
    slug: "glow-up-redesign",
    name: "Glow-Up Redesign",
    tagline: "A rebuild of an existing, tired site.",
    price: { USD: r(800, 2000), INR: r(12000, 25000) },
    time: "10–14 days",
    includes: [
      "Faster and clearer, built around one action: call, book or buy",
      "Keeps your content and your domain",
      "Before and after speed and mobile scores in the handover",
    ],
  },
  {
    slug: "never-miss-front-desk",
    name: "Never-Miss Front Desk",
    tagline: "A text, WhatsApp and chat assistant.",
    price: { USD: r(300, 600), INR: r(10000, 20000) },
    monthly: { USD: r(200, 400), INR: r(3000, 8000) },
    time: "5–7 days",
    includes: [
      "Missed call → an instant text back within a minute, with your booking link",
      "Website chat and WhatsApp answer common questions (prices, hours, area, services) from your own information",
      "Collects name, need and urgency, then alerts you. Urgent jobs ring through",
      "A weekly one-line report: “This week: 14 enquiries handled, 5 after hours, 3 booked.”",
    ],
  },
  {
    slug: "front-desk-voice",
    name: "Front Desk + Voice",
    tagline: "An AI phone receptionist, on top of Front Desk.",
    price: { USD: r(600, 1200), INR: r(18000, 35000) },
    monthly: { USD: r(350, 700), INR: r(6000, 12000) },
    time: "7–10 days",
    includes: [
      "Everything in Never-Miss Front Desk",
      "A voice assistant that answers calls when your team is busy or closed, books or takes details, and forwards emergencies",
      "Backup for your team, never a replacement",
    ],
  },
  {
    slug: "reviews-rebooking",
    name: "Reviews & Rebooking Engine",
    tagline: "Turn customers you already have into reviews and repeat visits.",
    price: { USD: r(250, 500), INR: r(5000, 10000) },
    monthly: { USD: r(99, 199), INR: r(1500, 3000) },
    time: "3–5 days",
    includes: [
      "After each job: a friendly text asking happy customers for a Google review",
      "Appointment reminder texts (cuts no-shows) and “time for your next service” messages: AC tune-up, cleaning, haircut, check-up",
      "A win-back message to customers who haven't come back in 6–12 months",
    ],
  },
  {
    slug: "lead-follow-up",
    name: "Lead Follow-Up Autopilot",
    tagline: "Stop losing enquiries in your inbox.",
    price: { USD: r(400, 900), INR: r(8000, 18000) },
    priceNote: "one-time",
    includes: [
      "Every enquiry from forms, ads or listings goes into one sheet or simple CRM",
      "An instant reply to each one",
      "Reminder follow-ups until someone answers",
    ],
  },
  {
    slug: "clinic-patient-funnel",
    name: "Clinic Patient Funnel",
    tagline: "Ads, landing pages and WhatsApp booking for clinics in India.",
    price: { USD: r(0), INR: r(15000, 30000) },
    monthly: { USD: r(0), INR: r(8000, 20000) },
    priceNote: "setup",
    footnote: "Ad budget separate",
    indiaOnly: true,
    includes: [
      "An ad campaign",
      "A focused landing page for each treatment",
      "WhatsApp instant reply and appointment booking",
      "A monthly report of enquiries and bookings",
    ],
  },
  {
    slug: "custom-builds",
    name: "Custom builds",
    tagline: "Scoped per project. Fixed price per milestone, never hourly.",
    price: { USD: r(1500), INR: r(40000) },
    includes: [
      "AI agents that do real work: quote drafting, document intake, order handling",
      "Internal tools and dashboards, client portals",
      "MVPs and SaaS",
    ],
  },
  {
    slug: "care-plan",
    name: "Care Plan",
    tagline: "Add it to any site. Month-to-month.",
    monthly: { USD: r(49, 149), INR: r(1500, 5000) },
    includes: [
      "Hosting, backups and security updates",
      "Up to 1 hour of edits per month",
      "A monthly health report",
      "Priority fixes within 48 hours",
    ],
  },
];

export type Tier = {
  slug: string;
  name: string;
  badge?: string;
  /** "Custom quote" instead of a price */
  custom?: boolean;
  price?: Price;
  priceNote?: string;
  monthly?: Price;
  setup?: Price;
  /** what the same pieces cost bought one at a time, at the low end */
  separately?: { setup: Price; monthly: Price };
  who: string;
  what: string;
  bundle?: string;
  perks?: string[];
  cta: string;
};

/** The three ways in. The middle one is the bundle to start with. */
export const tiers: Tier[] = [
  {
    slug: "get-found",
    name: "Get Found",
    price: { USD: r(500), INR: r(8000) },
    priceNote: "one-time",
    who: "You have no site, or one that doesn't bring calls.",
    what: "A fast mobile site, one-tap booking, Google-ready, live in 7 days.",
    cta: "Start",
  },
  {
    slug: "never-miss",
    name: "Never Miss",
    badge: "Most popular",
    monthly: { USD: r(299), INR: r(5000) },
    setup: { USD: r(900), INR: r(20000) },
    separately: {
      setup: { USD: r(1050), INR: r(23000) },
      monthly: { USD: r(348), INR: r(6000) },
    },
    who: "You get calls and messages you can't always answer.",
    what: "Everything in Get Found, plus: missed calls get a text in 1 minute, chat and WhatsApp booking, review requests and a weekly report.",
    bundle: "A website or redesign + Never-Miss Front Desk + Reviews & Rebooking.",
    perks: ["A free Leak Report first", "Live in 10 days", "A monthly report", "Month-to-month"],
    cta: "Start",
  },
  {
    slug: "done-for-you",
    name: "Done For You",
    custom: true,
    who: "You want calls answered by AI, or a custom tool.",
    what: "Everything in Never Miss, plus an AI phone receptionist, or custom AI agents and tools.",
    cta: "Talk to me",
  },
];

/** Free, and useful even if you never hire me. */
export const freebies = [
  {
    slug: "leak-report",
    name: "Leak Report",
    time: "In 24 hours",
    note: "One page: what I saw on your site or listing, why it costs you customers, and the exact fix steps. Good enough that you could do it yourself.",
    cta: "Get my free Leak Report",
  },
  {
    slug: "homepage-preview",
    name: "Homepage preview",
    time: "For selected businesses",
    note: "A real mock-up of your homepage in your name, your colours and your published photos, so you see it before you decide.",
    cta: "Ask for a preview",
  },
];

/** The reasons it's an easy yes. */
export const assurances = [
  {
    title: "See it before you pay in full",
    note: "50% to start, 50% at go-live. You see the work before the second payment.",
  },
  {
    title: "The love-it promise",
    note: "If you don't like the first version, I revise it. If you still don't love it, you don't pay the second half.",
  },
  {
    title: "No lock-in",
    note: "Month-to-month. Cancel any time and keep your website, domain and data.",
  },
  {
    title: "Do the maths first",
    note: "Work out what one extra job a month is worth to you. If one or two would cover the cost, it's worth it. If not, I'll say so.",
  },
  {
    title: "You own everything",
    note: "Your domain, your site and your customer list are in your name, not held hostage.",
  },
];

export const faqs: [string, string][] = [
  [
    "Who will I be working with?",
    "Me, directly. Nothing gets lost in translation: the person who hears your idea is the one designing and coding it, and you can message me any time.",
  ],
  [
    "I'm not technical. Is that a problem?",
    "It's the normal case. You talk about customers and products; I handle the rest and show you a live link every few days instead of jargon.",
  ],
  [
    "What if I don't like the design?",
    "You see the work before you pay in full: 50% to start, 50% at go-live. If you don't like the first version I revise it, and if you still don't love it you don't pay the second half.",
  ],
  [
    "Can you also get me customers?",
    "I stop the customers you already get from slipping away: missed calls get a text back within a minute, happy customers are asked for reviews, and every enquiry is followed up. For clinics in India I also run the ads. I never promise revenue or a number of customers, I'll tell you honestly what's likely to help.",
  ],
  [
    "How do we start?",
    "Ask for the free Leak Report: one page on what's costing you customers and exactly how to fix it, in 24 hours. Or book a 30-minute call: you'll leave with a scope, a price and a date, no obligation.",
  ],
];

/** certificates and competitions, shown under Skills and on /about */
export const achievements = [
  { title: "Prompt Design in Vertex AI", by: "Google · certificate" },
  { title: "Machine Learning & AI", by: "Google · certificate, Sep 2026" },
  { title: "Outlier AI Frontend Hackathon", by: "Finalist · Apr 2025" },
  { title: "100xEngineers Generative AI Buildathon", by: "Semi-finalist · Jun 2025" },
];
