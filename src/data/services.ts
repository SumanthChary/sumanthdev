/**
 * The four services. Prices are the ones agreed with the owner (USD, with India in rupees).
 * Nothing here claims a past client for a service that has none; the launch price is the honest
 * framing for a service that is new.
 */
export type ServiceSlug = "websites" | "chatbots" | "voice-agents" | "operating-systems";

export type Money = { usd: string; inr: string };

export type Service = {
  slug: ServiceSlug;
  index: string;
  emoji: string;
  /** full name, as in the header menu */
  name: string;
  /** one line for the menu and the cards */
  short: string;
  /** page headline: lead, accented words, tail */
  head: { lead: string; accent: string; tail?: string };
  sub: string;
  seoTitle: string;
  seoDescription: string;
  /** what is in the box */
  included: string[];
  /** the price lines. "launch" is for the first 3 clients, "standard" after that */
  launch: { lines: { label: string; price: Money }[]; note?: string };
  standard: { lines: { label: string; price: Money }[]; note?: string };
  /** the number the header menu and the cards lead with */
  from: Money;
  /** cost inputs for the payback calculator, launch pricing */
  cost: { setup: { usd: number; inr: number }; monthly: { usd: number; inr: number } };
  /** what changes for the owner */
  outcomes: { emoji: string; title: string; body: string }[];
  /** the calculator: "payback" asks only for a customer value, "leak" also asks for lost volume */
  calc:
    | { kind: "payback"; customerNoun: string }
    | {
        kind: "leak";
        customerNoun: string;
        volumeLabel: string;
        volumeUnit: "week" | "month";
        volumeDefault: number;
        shareLabel: string;
        shareDefault: number;
      };
  /** how it goes, in order */
  steps: { title: string; body: string }[];
  /** timing is only stated where the site already promised one */
  timing?: string;
  faqs: [string, string][];
  /** who it is for, and who it isn't */
  fit: { yes: string[]; no: string[] };
};

export const services: Service[] = [
  {
    slug: "websites",
    index: "01",
    emoji: "🌐",
    name: "High-Converting Websites",
    short: "A mobile-first site built to get the call or the booking.",
    head: { lead: "A website that makes the", accent: "phone ring.", tail: "" },
    sub: "Not a brochure. A fast, mobile-first site built around one job: getting a visitor to call you or book you, then showing proof that you are the safe choice.",
    seoTitle: "High-Converting Websites for local businesses",
    seoDescription:
      "A 5-page mobile-first website with a call or booking button, reviews, basic SEO and speed. Launch price $500 for the first 3 clients. By Sumanth Chary.",
    included: [
      "5-page mobile-first website, designed for your business",
      "A call button and a booking button that follow the visitor",
      "Your reviews placed where they persuade",
      "Basic SEO so Google understands what you do and where",
      "Built for speed, so visitors don't leave before it loads",
    ],
    launch: {
      lines: [{ label: "Website", price: { usd: "$500", inr: "₹12,000" } }],
      note: "Launch price, first 3 clients",
    },
    standard: {
      lines: [
        { label: "Website", price: { usd: "$900 to $1,200", inr: "₹20,000 to ₹30,000" } },
        { label: "Online store or custom", price: { usd: "from $2,500", inr: "from ₹70,000" } },
      ],
    },
    from: { usd: "$500", inr: "₹12,000" },
    cost: { setup: { usd: 500, inr: 12000 }, monthly: { usd: 0, inr: 0 } },
    outcomes: [
      {
        emoji: "📞",
        title: "More of your visitors call",
        body: "The call and booking buttons are the point of the page, not an afterthought in the footer.",
      },
      {
        emoji: "🛡️",
        title: "You look like the safe choice",
        body: "Reviews, real photos and clear answers sit where a nervous buyer looks before they decide.",
      },
      {
        emoji: "🔎",
        title: "Google can find you",
        body: "Clean structure and the basics of local SEO, so people searching for what you do see you.",
      },
      {
        emoji: "⚡",
        title: "It loads before they give up",
        body: "Most visitors are on a phone. The site is built for that first, and for speed.",
      },
    ],
    calc: { kind: "payback", customerNoun: "new customer" },
    timing: "Live in about 7 days",
    steps: [
      {
        title: "A 30-minute call",
        body: "You tell me what the business does and who calls. You leave with a scope, a price and a date.",
      },
      {
        title: "You see it before you pay in full",
        body: "I build it and show you a live link. 50% to start, 50% at go-live.",
      },
      {
        title: "Go live",
        body: "Your domain, your site, your name on everything. I stay reachable after launch.",
      },
    ],
    faqs: [
      [
        "Is this a template?",
        "No. It is designed around your business, your photos and your reviews. I have built a custom storefront for a real client label, and the case study is public.",
      ],
      [
        "Will it get me to the top of Google?",
        "I set up the basics properly and I never promise a ranking. Anyone who guarantees page one is guessing.",
      ],
      [
        "What if I need an online store?",
        "That is the custom tier, from $2,500 (₹70,000). I will scope it on a call and quote it in writing first.",
      ],
      [
        "Who owns the site?",
        "You do. Your domain, your site and your customer list are in your name.",
      ],
    ],
    fit: {
      yes: [
        "You get customers by phone, WhatsApp or booking",
        "Your site is old, slow or hard to use on a phone",
        "You have no site and rely on word of mouth",
      ],
      no: [
        "You want a huge multi-language portal",
        "You want the cheapest possible template",
        "You need a guaranteed Google ranking",
      ],
    },
  },
  {
    slug: "chatbots",
    index: "02",
    emoji: "💬",
    name: "AI Chatbots & WhatsApp",
    short: "Missed calls get a text back. Chat and WhatsApp answer for you.",
    head: { lead: "Every missed call gets a", accent: "text back", tail: "in a minute." },
    sub: "A customer who is ignored calls the next business. Your missed calls get an instant text, your website chat and WhatsApp answer from your own information, and you get an alert when someone is ready to book.",
    seoTitle: "AI Chatbots and WhatsApp for local businesses",
    seoDescription:
      "Missed-call text-back, website chat and WhatsApp answers from your own info, a booking link and owner alerts. Launch price $500 plus $149/mo for the first 3 clients.",
    included: [
      "Missed-call text-back, so no caller is left hanging",
      "Website chat that answers from your own information",
      "WhatsApp answers, also from your own information",
      "A booking link in the conversation",
      "Owner alerts, so you only step in when it matters",
    ],
    launch: {
      lines: [
        { label: "Setup", price: { usd: "$500", inr: "₹15,000" } },
        { label: "Monthly", price: { usd: "$149/mo", inr: "₹4,000/mo" } },
      ],
      note: "Launch price, first 3 clients",
    },
    standard: {
      lines: [
        { label: "Setup", price: { usd: "$800", inr: "₹25,000" } },
        { label: "Monthly", price: { usd: "$299/mo", inr: "₹6,000/mo" } },
      ],
    },
    from: { usd: "$500 + $149/mo", inr: "₹15,000 + ₹4,000/mo" },
    cost: { setup: { usd: 500, inr: 15000 }, monthly: { usd: 149, inr: 4000 } },
    outcomes: [
      {
        emoji: "⏱️",
        title: "Nobody waits for an answer",
        body: "The text goes out within about a minute of the missed call, day or night.",
      },
      {
        emoji: "📅",
        title: "Chats turn into bookings",
        body: 'The conversation ends with a booking link, not a vague "we\'ll get back to you".',
      },
      {
        emoji: "🧠",
        title: "It only says what is true",
        body: "Answers come from your own information. When it doesn't know, it says so and alerts you.",
      },
      {
        emoji: "🔔",
        title: "You stay in control",
        body: "You get an alert when a customer is ready, and you can step into any conversation.",
      },
    ],
    calc: {
      kind: "leak",
      customerNoun: "customer",
      volumeLabel: "Calls you miss in a week",
      volumeUnit: "week",
      volumeDefault: 10,
      shareLabel: "Share you win back with a fast text",
      shareDefault: 25,
    },
    timing: "Live in about 10 days",
    steps: [
      {
        title: "A 30-minute call",
        body: "We list what customers ask most, your opening hours and your booking flow.",
      },
      {
        title: "I build it from your information",
        body: "The assistant learns your prices, services and rules. You test it before it goes near a customer.",
      },
      {
        title: "Go live, then a monthly report",
        body: "Enquiries and bookings, in plain numbers. Month-to-month, cancel any time.",
      },
    ],
    faqs: [
      [
        "What does the assistant say when it doesn't know?",
        "It says it will check and passes the question to you with an alert. It does not invent an answer.",
      ],
      [
        "Do my customers know it is a bot?",
        "That is your call. I recommend being upfront, and I set the first message up that way: an automatic reply, with a real person behind it.",
      ],
      [
        "Can I cancel?",
        "Yes. It is month-to-month. You keep your website, your domain and your data.",
      ],
      [
        "Will it win me customers?",
        "It stops the ones you already get from slipping away. I never promise revenue or a number of customers.",
      ],
    ],
    fit: {
      yes: [
        "You miss calls while you work, drive or sleep",
        "You get the same questions again and again",
        "Customers message you on WhatsApp",
      ],
      no: [
        "You get almost no enquiries yet (a website comes first)",
        "You want a bot to replace you entirely",
        "You can't share your prices and services",
      ],
    },
  },
  {
    slug: "voice-agents",
    index: "03",
    emoji: "📞",
    name: "AI Voice Agents",
    short: "An AI receptionist that answers, qualifies, books and escalates.",
    head: { lead: "An AI receptionist that picks up", accent: "every call." },
    sub: "It answers in a natural voice, asks the right questions, books the job and forwards real emergencies to you. You get a summary of every call, so you always know what happened.",
    seoTitle: "AI Voice Agents: an AI receptionist for local businesses",
    seoDescription:
      "An AI receptionist that answers, qualifies, books and forwards emergencies, with 300 minutes included. Launch price $900 plus $399/mo after you have a demo.",
    included: [
      "An AI receptionist that answers your calls",
      "It qualifies the caller and books the job",
      "Emergencies are forwarded to you, not left in a queue",
      "300 minutes a month included at the launch price",
      "A summary of every call, so nothing is a mystery",
    ],
    launch: {
      lines: [
        { label: "Setup", price: { usd: "$900", inr: "₹30,000" } },
        { label: "Monthly, 300 minutes", price: { usd: "$399/mo", inr: "₹8,000/mo" } },
      ],
      note: "Launch price, first 3 clients, after you have a demo",
    },
    standard: {
      lines: [
        { label: "Setup", price: { usd: "$1,500", inr: "₹45,000" } },
        { label: "Monthly, 600 minutes", price: { usd: "$599/mo", inr: "₹12,000/mo" } },
      ],
    },
    from: { usd: "$900 + $399/mo", inr: "₹30,000 + ₹8,000/mo" },
    cost: { setup: { usd: 900, inr: 30000 }, monthly: { usd: 399, inr: 8000 } },
    outcomes: [
      {
        emoji: "🎧",
        title: "No call goes to voicemail",
        body: "After hours, on a job, on another line. A caller always reaches something that helps.",
      },
      {
        emoji: "🚨",
        title: "Emergencies reach you fast",
        body: "It asks the question that separates an emergency from a routine job, then forwards the real ones.",
      },
      {
        emoji: "📝",
        title: "You see what was said",
        body: "Every call ends with a short summary: who called, what they need, what was booked.",
      },
      {
        emoji: "🧪",
        title: "You hear it before you pay",
        body: "The launch price applies after you have heard a demo built around your business.",
      },
    ],
    calc: {
      kind: "leak",
      customerNoun: "customer",
      volumeLabel: "Calls you miss in a week",
      volumeUnit: "week",
      volumeDefault: 10,
      shareLabel: "Share you win back by answering",
      shareDefault: 30,
    },
    steps: [
      {
        title: "A 30-minute call",
        body: "We map the questions, the emergencies and your booking rules. You leave with a scope and a price.",
      },
      {
        title: "You hear a demo first",
        body: "A working demo built around your business. You judge the voice and the answers before committing.",
      },
      {
        title: "Go live and review the summaries",
        body: "Calls start flowing. You read the summaries, and we tune the wording together.",
      },
    ],
    faqs: [
      [
        "Will callers hate talking to an AI?",
        "A caller who reaches someone helpful at 9pm is happier than one who reaches voicemail. I keep it short, clear and honest about what it is.",
      ],
      [
        "What if the call is an emergency?",
        "That is the point of the qualifying question. Real emergencies are forwarded to you straight away.",
      ],
      [
        "What happens after 300 minutes?",
        "We agree that up front in writing. Standard plans include 600 minutes.",
      ],
      [
        "Can it book into my calendar?",
        "Yes, it books against your availability and sends you the summary.",
      ],
    ],
    fit: {
      yes: [
        "Calls are your main source of work",
        "You are on the tools or with clients most of the day",
        "Missed calls cost you real jobs",
      ],
      no: [
        "You get a handful of calls a month",
        "Your calls need long, delicate conversations",
        "You want something live without hearing a demo first",
      ],
    },
  },
  {
    slug: "operating-systems",
    index: "04",
    emoji: "⚙️",
    name: "AI Operating Systems",
    short: "Lead capture, follow-up, reviews and a weekly report, connected.",
    head: { lead: "One system from first enquiry to", accent: "five-star review." },
    sub: "Most businesses lose customers in the gaps: a slow reply, a forgotten follow-up, a review never asked for. This connects the whole path so every enquiry is answered, chased and reported on.",
    seoTitle: "AI Operating Systems: lead capture to review requests",
    seoDescription:
      "Lead capture, instant reply, follow-ups, review requests and a weekly report in one connected system. Starter from $1,200, custom builds from $3,000. By Sumanth Chary.",
    included: [
      "Lead capture from your site and messages",
      "An instant reply to every new enquiry",
      "Automatic follow-ups that stop when the customer answers",
      "Review requests after the job is done",
      "A weekly report on what came in and what happened",
    ],
    launch: {
      lines: [{ label: "Starter", price: { usd: "$1,200", inr: "₹30,000" } }],
      note: "Launch price, first 3 clients",
    },
    standard: {
      lines: [
        { label: "Custom builds", price: { usd: "from $3,000", inr: "from ₹1 lakh" } },
        { label: "Upkeep", price: { usd: "$249 to $499/mo", inr: "₹6,000 to ₹12,000/mo" } },
      ],
    },
    from: { usd: "$1,200", inr: "₹30,000" },
    cost: { setup: { usd: 1200, inr: 30000 }, monthly: { usd: 0, inr: 0 } },
    outcomes: [
      {
        emoji: "⚡",
        title: "Every enquiry gets an instant reply",
        body: "The first response is no longer waiting on you finishing a job.",
      },
      {
        emoji: "🔁",
        title: "Nobody is forgotten",
        body: "Follow-ups go out on schedule and stop the moment the customer answers.",
      },
      {
        emoji: "⭐",
        title: "Reviews on autopilot",
        body: "Happy customers are asked at the right moment, so your reputation grows while you work.",
      },
      {
        emoji: "📊",
        title: "You see the whole picture",
        body: "A weekly report shows what came in, what was answered and what turned into work.",
      },
    ],
    calc: {
      kind: "leak",
      customerNoun: "customer",
      volumeLabel: "Enquiries you lose to slow follow-up each month",
      volumeUnit: "month",
      volumeDefault: 8,
      shareLabel: "Share you win back with fast follow-up",
      shareDefault: 30,
    },
    steps: [
      {
        title: "A 30-minute call",
        body: "We trace how an enquiry travels today and find where it leaks.",
      },
      {
        title: "I connect the pieces",
        body: "Capture, reply, follow-up, reviews and the report, wired into one flow. You see it working first.",
      },
      {
        title: "Run it, then improve it",
        body: "The weekly report shows what to tune. Optional upkeep keeps it healthy.",
      },
    ],
    faqs: [
      [
        "What is the difference between Starter and a custom build?",
        "Starter is the connected path above, set up for a typical local business. Custom builds start at $3,000 (₹1 lakh) and are scoped to your tools and process.",
      ],
      [
        "Do I need to change the tools I already use?",
        "Usually not. I connect to what you have wherever it is possible, and tell you plainly where it is not.",
      ],
      [
        "Is upkeep required?",
        "No. Upkeep is optional, from $249 to $499/mo (₹6,000 to ₹12,000/mo), and keeps everything updated and watched.",
      ],
      [
        "Will it message my customers without asking me?",
        "Only the messages you approve in the setup. Nothing is sent that you have not seen.",
      ],
    ],
    fit: {
      yes: [
        "Enquiries arrive from several places",
        "Follow-up depends on you remembering",
        "You want reviews to keep coming in",
      ],
      no: [
        "You get very few enquiries",
        "You want every message sent without any review",
        "You want it to run a business that has no process yet",
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** The promises, shared by every service page. */
export const promises = [
  {
    emoji: "🔍",
    title: "See it before you pay in full",
    body: "50% to start, 50% at go-live. You see the work before the second payment.",
  },
  {
    emoji: "💛",
    title: "The love-it promise",
    body: "If you don't like the first version, I revise it. If you still don't love it, you don't pay the second half.",
  },
  {
    emoji: "🔓",
    title: "You own everything",
    body: "Your domain, your site and your customer list are in your name. Month-to-month, cancel any time.",
  },
  {
    emoji: "📝",
    title: "Priced in writing first",
    body: "Scope and price are agreed in writing before work starts. No hourly surprises.",
  },
];
