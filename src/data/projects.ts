import postproHero from "@/assets/media/postpro-hero.webp";
import postproPricing from "@/assets/media/postpro-pricing.webp";
import postproTryIt from "@/assets/media/postpro-tryit.webp";
import postproComposer from "@/assets/media/postpro-composer.webp";
import postproOutput from "@/assets/media/postpro-output.webp";
import vastrikaHome from "@/assets/media/vastrika-home.webp";
import vastrikaArrivals from "@/assets/media/vastrika-arrivals.webp";
import vastrikaProduct from "@/assets/media/vastrika-product.webp";
import vastrikaMobile from "@/assets/media/vastrika-mobile.webp";
import vastrikaLogo from "@/assets/media/vastrika-logo.webp";
import flipscanHero from "@/assets/media/flipscan-hero.webp";
import flipscanScan from "@/assets/media/flipscan-scan.webp";
import flipscanSplash from "@/assets/media/flipscan-splash.webp";
import galleyHero from "@/assets/media/galley-hero.webp";
import galleyMobile from "@/assets/media/galley-mobile.webp";
import galleyMobileAts from "@/assets/media/galley-mobile-ats.webp";
import galleyMobileEdit from "@/assets/media/galley-mobile-edit.webp";
import legaldeepLanding from "@/assets/media/legaldeep-landing.webp";
import bhaskarMessage from "@/assets/media/bhaskar-message.webp";
import legaldeepConcept from "@/assets/media/legaldeep-concept.webp";
import airwriteHero from "@/assets/media/airwrite-hero.webp";

/**
 * More photos of AirWrite in use: drop files named airwrite-photo-1.jpg, airwrite-photo-2.png …
 * into src/assets/media and they are added to the case-study gallery, no code change needed.
 */
const airwritePhotos = Object.entries(
  import.meta.glob("../assets/media/airwrite-photo-*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src as string);

/** What the Sri Vastrika quote left out, a record of that engagement, independent of today's offers. */
const vastrikaNotIncluded = [
  { name: "Marketing", note: "Instagram & Facebook ads, campaign management" },
  { name: "Ongoing SEO", note: "Monthly content, backlinks, rank tracking" },
  { name: "GEO", note: "Optimising for AI assistants and AI search" },
  { name: "Monthly care", note: "Product updates, small fixes, store upkeep" },
];

/**
 * Demo reels: drop "<slug>-reel.mp4" (or .webm) into src/assets/media and that case study opens
 * with it playing, muted, looping, poster = the hero image. No code change needed.
 */
const reels: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/media/*-reel.{mp4,webm}", { eager: true, import: "default" }),
  ).map(([path, url]) => [
    path
      .split("/")
      .pop()!
      .replace(/-reel\.(mp4|webm)$/, ""),
    url as string,
  ]),
);

export type GalleryItem = { label: string; size: string; src?: string; fit?: "cover" | "contain" };

export type Project = {
  slug: string;
  index: string;
  title: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  tag: string;
  status: string;
  live: boolean;
  tint: string;
  role: string;
  stack: string;
  statusLong: string;
  category: string;
  brief: string;
  approach: string;
  /** the honest outcome, in one line, no invented numbers */
  result: string;
  /** optional repo link shown on the case study */
  repo?: string;
  quote: string;
  gallery: GalleryItem[];
  beforeAfter?: boolean;
  /** real hero screenshot for the case study + social preview */
  hero?: string;
  /** public URL people can open and verify */
  liveUrl?: string;
  /**
   * Illustration used when there is no real screenshot to show. The case study
   * labels it clearly as a concept so nobody mistakes it for the shipped UI.
   */
  concept?: { src: string; caption: string; heading?: string };
  /** optional closing full-width image */
  closing?: { src: string; caption: string };
  /** search-result title (the case-study page appends " · Case study by Sumanth Chary") */
  seoTitle: string;
  /** search-result description, ~150 characters */
  seoDescription: string;
  /** demo video for the case-study hero (filled from *-reel files) */
  video?: string;
  /** a real line from the client, shown on the home page and the case study */
  testimonial?: { quote: string; by: string; /** screenshot of the real message */ proof?: string };
  /** what was in scope, and what was deliberately left out (client work) */
  scope?: {
    included: { title: string; items: string[] }[];
    separate: { name: string; note: string }[];
  };
  /** short feature cards shown under the story ("What it does") */
  features?: { title: string; note: string }[];
  /** an interactive, code-built demo shown in the case study */
  demo?: "smoothing";
  /** portrait, phone-format image used on small screens (hero rail); falls back to a crop of `hero` */
  mobileCover?: string;
  /** one line under the hero image, e.g. what exactly the screenshot shows */
  heroCaption?: string;
  /** "phones": portrait app screenshots shown at natural size on a device stage */
  galleryLayout?: "phones";
  /** public posts that back up the headline claim */
  evidence?: { source: string; label: string; href: string }[];
  /** client engagements get a dedicated block on the home page */
  client?: {
    /** one-line service framing, e.g. "E-commerce brand build" */
    serviceLine: string;
    /** platform badge, e.g. "Shopify" */
    platform?: string;
    /** brand mark shown on the home-page client card */
    logo?: string;
    /** what the client actually walked away with */
    delivered: string[];
    /** plain-language outcomes */
    outcomes: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "postpro-ai",
    seoTitle: "PostPro AI: AI LinkedIn post writer that sounds like you",
    seoDescription:
      "How Sumanth Chary designed and built PostPro AI, an AI LinkedIn post generator that matches your writing voice. No longer active.",
    index: "01",
    title: "PostPro AI",
    titleLead: "PostPro",
    titleAccent: "AI",
    description: "LinkedIn content & voice-matching tool with a cinematic UI. No longer active.",
    tag: "SaaS Product",
    status: "Not active",
    live: false,
    tint: "--cover-postpro",
    role: "Design, development, growth",
    stack: "Lovable · Supabase · Dodo Payments",
    statusLong: "Not active",
    category: "SaaS product",
    brief:
      "LinkedIn rewards consistent, well-written posts, but most people don't have the time or the voice for it. PostPro AI needed to sound like the person using it, not like a template generator, and needed the landing page itself to prove that in the first ten seconds.",
    approach:
      "Kept the interactive hero rather than swapping it for a static image: an animated voice-match score does more convincing than a screenshot ever could. Everything behind it is deliberately plain: one accent colour, one typeface pairing, and a pricing page that answers the only two questions people actually have.",
    result:
      "Designed and built end to end. The product is no longer active; the case study stays up as a record of the work.",
    quote:
      "The product had to sound like you before it could sell itself. Everything else was in service of that.",
    hero: postproHero,
    gallery: [
      { label: "Try-it-live section", size: "UI close-up", src: postproTryIt },
      { label: "Post composer with voice match", size: "Editor view", src: postproComposer },
      { label: "Pricing plans", size: "Plans & checkout", src: postproPricing },
    ],
    closing: {
      src: postproOutput,
      caption: "The output: same person, same topic, written in their own voice.",
    },
  },
  {
    slug: "sri-vastrika",
    seoTitle: "Sri Vastrika: custom Shopify store for a saree brand",
    seoDescription:
      "A custom-designed Shopify storefront for an Indian sarees and nighties label: brand, logo, store build and on-page SEO by Sumanth Chary. Live at srivastrika.store.",
    index: "02",
    title: "Sri Vastrika",
    titleLead: "Sri",
    titleAccent: "Vastrika",
    description:
      "Custom-designed and developed storefront for an Indian nighties & sarees label, with Shopify powering checkout, inventory and payments, live at srivastrika.store.",
    tag: "Client · custom store build",
    status: "Live",
    live: true,
    tint: "--cover-vastrika",
    role: "Brand, storefront design & build, SEO",
    stack: "Custom front end · Shopify backend · Liquid",
    statusLong: "Live at srivastrika.store",
    liveUrl: "https://srivastrika.store",
    category: "Client · e-commerce",
    brief:
      "A growing nighties and sarees label with real products and no storefront to match them. They didn't want a template store. They wanted the label to look premium in a category where most competitors look like a catalogue dump.",
    approach:
      "Logo first, then the storefront itself, designed and built by me, page by page, around large product photography and the client's own maroon-and-gold. Shopify sits behind it doing what it's genuinely good at: checkout, inventory, variants, COD and payments. The look is custom; the plumbing is battle-tested, so the owner runs the whole store alone.",
    result:
      "Live at srivastrika.store. The owner adds products and runs orders without a developer.",
    quote:
      "Premium isn't a colour palette. It's how much space you're willing to give the product.",
    client: {
      serviceLine: "Custom storefront design & build · Shopify backend",
      platform: "Shopify",
      logo: vastrikaLogo,
      delivered: [
        "Logo & brand identity",
        "Storefront designed and coded by me, not a bought theme",
        "Homepage, four collection pages, product pages, About & Contact",
        "Shopify backend: payments, shipping, inventory & variants",
        "On-page SEO: titles & meta, alt text, clean URLs, sitemap, speed pass",
      ],
      outcomes: [
        "A label that finally looks as premium as its products",
        "Owner adds products and runs orders without a developer",
        "Collections built to be found on search, not just browsed",
      ],
    },
    testimonial: {
      quote: "It's too good! I love it!",
      by: "Bhaskar, Sri Vastrika",
      proof: bhaskarMessage,
    },
    scope: {
      included: [
        {
          title: "Website design & build",
          items: [
            "Custom homepage: hero, brand values, collection showcase, new arrivals & combo offers, craft story, featured products, newsletter",
            "Nighties, Sarees, New Arrivals and Combo Offers pages",
            "Product pages: image gallery, pricing, size & colour selection",
            "About Us and Contact Us",
            "Fully responsive: mobile, tablet, desktop",
          ],
        },
        { title: "Branding", items: ["Logo design"] },
        {
          title: "Shopify store setup",
          items: [
            "Store configuration with the custom design integrated",
            "Payment gateway and shipping configuration",
            "Initial products, categories and variants",
          ],
        },
        {
          title: "On-page SEO",
          items: [
            "Page titles, meta descriptions and image alt text",
            "Clean, search-friendly URLs",
            "Sitemap submitted to Google",
            "Basic page-speed optimisation",
          ],
        },
      ],
      separate: vastrikaNotIncluded,
    },
    hero: vastrikaHome,
    mobileCover: vastrikaMobile,
    gallery: [
      {
        label: "Product page · Rosewood Rose Kanchipuram",
        size: "Detail, care & COD",
        src: vastrikaProduct,
      },
      { label: "New arrivals grid", size: "Collection view", src: vastrikaArrivals },
      { label: "Brand mark", size: "Logo & wordmark", src: vastrikaLogo, fit: "contain" },
    ],
    closing: {
      src: vastrikaLogo,
      caption: "The mark the whole storefront was built around.",
    },
  },
  {
    slug: "galley-resume",
    seoTitle: "Galley Resume: AI resume builder, ATS-friendly",
    seoDescription:
      "Galley Resume is an AI resume builder with one carefully typeset, ATS-friendly template and an AI that edits it with you. Designed and built by Sumanth Chary.",
    index: "03",
    title: "Galley Resume",
    titleLead: "Galley",
    titleAccent: "Resume",
    description: "Resume builder with taste: one good design and an AI that edits it with you.",
    tag: "SaaS Product",
    status: "Live",
    live: true,
    tint: "--cover-galley",
    role: "Design, development",
    stack: "Web app · AI editing · open-source Claude skill",
    repo: "https://github.com/SumanthChary/typeset-resume",
    statusLong: "Live at galleyresume.com",
    liveUrl: "https://galleyresume.com",
    category: "SaaS product",
    brief:
      "Galley Resume started with one frustration: I couldn't find a resume builder with taste. So I made one good design, and an AI that edits it with you.",
    approach:
      "One template, on purpose. The same typesetting is also free and open source as typeset-resume, a Claude skill. The product and the skill share one design.  Instead of a gallery of mediocre layouts, the design effort went into a single page, well typeset, so it looks like someone cared. The AI works alongside you rather than writing for you, and a free ATS check shows how a resume reads to applicant-tracking systems before you send it.",
    result:
      "Live at galleyresume.com: free to try with no account, then $12 once or $29 for life. No subscription. Launched on Peerlist and picked up 75+ upvotes and kind words from builders and students.",
    quote: "A resume should look like someone cared.",
    hero: galleyHero,
    mobileCover: galleyMobile,
    heroCaption: "galleyresume.com: free to try, no account.",
    galleryLayout: "phones",
    gallery: [
      { label: "Home", size: "A free ATS check and pay-once pricing", src: galleyMobile },
      {
        label: "Free ATS check",
        size: "See what hiring software reads, nothing uploaded",
        src: galleyMobileAts,
      },
      {
        label: "Tracked changes",
        size: "Every AI edit shown on the page, you accept or leave it",
        src: galleyMobileEdit,
      },
    ],
    evidence: [
      {
        source: "Indie Hackers",
        label: "Launch post on Indie Hackers",
        href: "https://www.indiehackers.com/post/i-was-annoyed-by-24-month-resume-builders-so-i-built-one-you-pay-for-once-DTiPZadXPiTRSar2n57f",
      },
      {
        source: "X",
        label: "A builder's post about it on X",
        href: "https://x.com/Joshua_WD/status/2122381548876079113",
      },
      {
        source: "Open source",
        label: "typeset-resume on GitHub",
        href: "https://github.com/SumanthChary/typeset-resume",
      },
    ],
  },
  {
    slug: "legaldeep-ai",
    seoTitle: "LegalDeep AI: AI contract risk analyzer, built and sold",
    seoDescription:
      "LegalDeep AI flags risky contract clauses inline, next to the text. Founded, built and sold by indie hacker Sumanth Chary; acquired in October 2026.",
    index: "04",
    title: "LegalDeep AI",
    titleLead: "LegalDeep",
    titleAccent: "AI",
    description: "AI legal document analyzer: summarizes contracts, flags risk clauses.",
    tag: "SaaS Product · Founded, built & sold",
    status: "Built & sold",
    live: false,
    tint: "--cover-legaldeep",
    role: "Founder · design, development",
    stack: "Lovable · Supabase · Claude",
    statusLong: "Founded, built and sold · 11 Oct 2026",
    category: "SaaS product",
    brief:
      "Small businesses sign contracts they haven't fully read. LegalDeep needed to surface the three clauses that actually matter without pretending to be a lawyer.",
    approach:
      "A document view with inline risk flags rather than a separate report: the analysis lives where the text lives. Conservative language throughout, and every flag links back to the exact paragraph it came from.",
    result:
      "Founded, built and sold. Acquired by Darren Gill on 11 October 2026. A complete product taken from idea to handover, with the sale announced publicly.",
    quote: "Confidence in a legal tool comes from restraint, not from claiming more than it knows.",
    evidence: [
      {
        source: "X",
        label: "My post on X",
        href: "https://x.com/SumanthChary07/status/2108397554430071205",
      },
      {
        source: "X",
        label: "My follow-up post on X",
        href: "https://x.com/SumanthChary07/status/2108883458118582615",
      },
      { source: "LinkedIn", label: "Post on LinkedIn", href: "https://lnkd.in/p/dtbyVfEx" },
      {
        source: "TrustMRR",
        label: "TrustMRR's post on X",
        href: "https://x.com/trust_mrr/status/2109001319650619561",
      },
    ],
    hero: legaldeepLanding,
    heroCaption: "The product's landing page.",
    concept: {
      heading: "The analysis view, as designed",
      src: legaldeepConcept,
      caption:
        "The analysis view as designed: risk flags live inline, next to the paragraph they came from.",
    },
    gallery: [],
  },
  {
    slug: "airwrite",
    seoTitle: "AirWrite: draw in the air with webcam hand tracking",
    seoDescription:
      "AirWrite turns your index finger into a pen using MediaPipe hand tracking and a One Euro filter. Try the live smoothing demo; open source on GitHub.",
    index: "05",
    title: "AirWrite",
    titleLead: "Air",
    titleAccent: "Write",
    description:
      "Hand-tracking drawing app: point your index finger at the webcam and draw in thin air. No mouse, no touchscreen.",
    tag: "Experiment",
    status: "Launched",
    live: true,
    tint: "--cover-airwrite",
    role: "Design, development",
    stack: "TanStack Start · TypeScript · MediaPipe HandLandmarker · Canvas",
    statusLong: "Launched · code on GitHub",
    category: "Experiment",
    repo: "https://github.com/SumanthChary/airwrite",
    brief:
      "An experiment in input: what happens when the cursor is your fingertip? AirWrite tracks your hand through the webcam with MediaPipe and turns a raised index finger into a pen: no mouse, no touchscreen, nothing to hold.",
    approach:
      "Smoothing was the whole project. Raw landmark data jitters, so every point runs through a One Euro filter (heavy smoothing when your hand is slow, light when it's fast) and then a second easing pass at your screen's refresh rate, so the ink follows your hand, not the camera's frame rate. Try the demo below: it uses the app's real filter constants.",
    result: "Launched. The full source is public on GitHub.",
    quote: "Most novel interfaces fail on latency, not on the idea.",
    hero: airwriteHero,
    heroCaption:
      "AirWrite running on a webcam: the camera feed is the canvas, the fingertip is the pen.",
    demo: "smoothing",
    features: [
      {
        title: "Draw with one finger",
        note: "Raise just your index finger and the pen follows the fingertip. Open or close your hand and the pen lifts.",
      },
      {
        title: "Hover to click",
        note: "Every button works by holding a fingertip over it: a ring fills in 0.6 seconds, then it clicks.",
      },
      {
        title: "Smooth by design",
        note: "A One Euro filter plus an easing pass at screen refresh rate keeps strokes steady even when tracking jitters.",
      },
      {
        title: "A real drawing toolbox",
        note: "Pen and eraser, colours, brush size, undo and redo, clear and pause, all controllable by hand.",
      },
      {
        title: "Save and record",
        note: "Export your drawing as a PNG, or record the session as a WebM screen capture.",
      },
      {
        title: "Private by default",
        note: "The camera is requested only after you click start. Tracking runs in your browser and nothing is uploaded.",
      },
    ],
    gallery: [
      ...airwritePhotos.map((src, i) => ({
        label: `AirWrite in use · ${i + 1}`,
        size: "Photo",
        src,
      })),
    ],
  },
  {
    slug: "flipscan-ai",
    seoTitle: "FlipScan AI: sneaker resale price estimator app",
    seoDescription:
      "FlipScan AI scans a sneaker and estimates its resale price from comparable sales. A mobile-first SaaS product designed and built by Sumanth Chary.",
    index: "06",
    title: "FlipScan AI",
    titleLead: "FlipScan",
    titleAccent: "AI",
    description:
      "Sneaker resale price estimator for the US market: scan a pair, get an instant estimate.",
    tag: "SaaS Product",
    status: "Not active",
    live: false,
    tint: "--cover-flipscan",
    role: "Design, development, growth",
    stack: "Lovable · Supabase · Dodo Payments",
    statusLong: "Not active",
    category: "SaaS product",
    brief:
      "Resellers guess at pricing constantly, and a wrong guess costs either the sale or the margin. FlipScan needed to turn a photo and a few details into a defensible number, fast enough to use while standing in a thrift aisle.",
    approach:
      "Built the scan flow mobile-first with a single input step, then layered comparable listings underneath the estimate so the number always shows its work. The whole flow was designed for one-handed use in the real world, not for a demo desk.",
    result:
      "Designed and built end to end and put in front of early users. No longer active; kept here as a record of the work.",
    quote: "A price is only useful if the person reading it believes where it came from.",
    hero: flipscanHero,
    mobileCover: flipscanScan,
    galleryLayout: "phones",
    gallery: [
      { label: "Welcome screen", size: "Scan sneakers. Get instant results.", src: flipscanSplash },
      { label: "Scan screen", size: "Point, frame, scan", src: flipscanScan },
    ],
  },
];

for (const p of projects) {
  const reel = reels[p.slug];
  if (reel) p.video = reel;
}

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
