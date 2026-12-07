## Shipped
- [x] Concept visuals clearly labelled, case studies complete, honest proof claims
- [x] Proof strip on the first screen, per-project share cards, share row
- [x] ⌘K palette, mobile sticky CTA, prefilled WhatsApp, live IST clock, availability pill
- [x] FAQ / offer structured data + `llms.txt` (GEO)

## Shipped (visual pass)
- [x] New avatar everywhere: site, favicon, apple-touch icon, share cards
- [x] three.js hero: the five case studies as a 3D deck (lazy-loaded, static fallback)
- [x] Redesigned FlipScan / LegalDeep / AirWrite visuals (labelled concept interfaces)
- [x] Micro-interactions: cursor glow on cards, scroll progress, image tilt, page cross-fade, Luffy peek toggle
- [x] Projects re-ordered so the most verifiable proof leads

## Which projects to showcase
1. **PostPro AI** — live, real screenshots. Lead with it.
2. **Sri Vastrika** — the client proof: a real business, a live store, real screenshots.
3. **LegalDeep AI** — the founder story (built and sold). Strongest once there's public evidence of the sale.
4. **AirWrite** — the delight. Becomes a top-3 the moment there's a live, tryable demo.
5. **FlipScan AI** — keep last until it has a live URL or real screenshots; "early users" alone is thin.

## Shipped (AirWrite)
- [x] Case study rewritten around hand tracking, verified against the app's source (MediaPipe HandLandmarker, index-finger gesture, One Euro filter, dwell click, PNG/WebM export, in-browser)
- [x] "What it does" grid and a live smoothing demo that uses the app's real filter constants

## Shipped (Galley Resume + Luffy)
- [x] Galley Resume added as case study 03 (copy taken from its landing page)
- [x] Luffy no longer runs backwards: the sprite sheet's row 2 is a left-facing run, and the code was mirroring it again

## Next — highest leverage first
- [ ] Galley Resume: add its live URL (`liveUrl` in `src/data/projects.ts`) and confirm the status, role and stack wording — until then it isn't counted in 'live right now'
- [x] Pricing decision: public 'from' prices stay as they are; the ₹60,000 Sri Vastrika quote stays private unless Bhaskar agrees to a line like "a typical store build lands around ₹60,000"
- [ ] Push `docs/airwrite-README.md` to the AirWrite repo as its README (the current one describes a generic writing app)
- [ ] Give AirWrite a deployed URL so visitors can try it with their own camera — the most shareable thing you own
- [x] Sri Vastrika client line is live (home + case study), named (Bhaskar) with a real WhatsApp message beside it
- [ ] Replace the one-line testimonial with a longer quote once the client can give one
- [x] LegalDeep public record linked (2 posts on X, LinkedIn, TrustMRR)
- [x] LegalDeep sale: 11 October 2026, buyer Darren Gill (shown on the case study)
- [x] Real FlipScan screens + render, real LegalDeep landing page
- [x] AirWrite: real screenshot + README on the case study. More photos? Drop `airwrite-photo-1.jpg`, `airwrite-photo-2.png` … into `src/assets/media` and they join the gallery automatically
- [ ] Higher-resolution FlipScan screenshots (two are only 215px and 410px wide)
- [ ] "Try AirWrite" live demo on the site — the most shareable asset you own
- [ ] 30-second screen recording per case study (autoplay, muted) for X/LinkedIn
- [ ] Free "3-minute site teardown" lead magnet → WhatsApp
- [ ] Analytics (privacy-friendly) on CTA clicks so changes can be judged on data
- [ ] Confirm the canonical PostPro domain (GitHub README mentions both postproai.app and a lovable.app URL)
- [ ] Confirm the public repo count (GitHub shows a different total than the curated list) before quoting a number
- [ ] Dark mode

## Editorial rules (keep the site confident, not needy)
- **Evidence over adjectives.** A claim earns its place only if a visitor can open something that backs it. No self-awarded badges ("Verified"), no tool-logo walls, no skills the work above doesn't show.
- **One ask per moment.** Header CTA, hero CTA, pricing cards, case-study footer, contact. No sticky bars, no repeated "work with me" bands, no marketplace links (Fiverr) beside premium pricing.
- **Say each fact once.** Projects appear in the work list and client block — not again as a timeline. Stats appear in the hero card — not again in a stats grid.
- **Show real activity only.** The GitHub contribution graph was removed because it undersold the work (private repos don't show). Curated repos with real descriptions beat a full list.
- **Don't promise what isn't shown.** No ad-management or traffic claims until there's a case study for it.
- **Label illustrations.** Concept art always says "Concept" until it's replaced by a real screenshot.
- **Prices are public, contracts are not.** Keep the "from" prices and the scope/exclusions visible. Client-specific prices and quote documents stay private unless that client agrees. The ₹18,000 starter tier is the one most likely to read as 'budget' to higher-paying clients — revisit it if enquiries skew low-budget.
- **Offers and prices live in `src/data/site.ts`** (`offers`, `tiers`, `freebies`, `assurances`) in both USD and INR. Visitors from India see ₹ and the India-only Clinic Patient Funnel; everyone else sees $. The server picks the currency from the CDN country header (`x-vercel-ip-country` / `cf-ipcountry`), with a timezone/language fallback when there is no header. Edit the numbers there and the page, the WhatsApp messages, search-engine data and `llms.txt` (update that one by hand) follow.
- **Keep internal notes off the site.** Floors (e.g. voice priced at 3x call cost), who to target, and upsell tactics are strategy, not copy. Homepage previews are described as "for selected businesses", not "your best leads".
- [ ] Add a case study or proof for the Clinic Patient Funnel (healthcare ads) before claiming experience in it
- [ ] Confirm the Get Found tier: it says "one-time" while Book-Ready includes a $49–99/month hosting fee
- **Scroll feel is measured, not guessed.** Lenis is set to a 0.9 s ease-out-quart (half of a wheel tick in ~130 ms; the old 1.15 s cubic needed ~230 ms). Don't add full-width `backdrop-blur` on fixed elements (it re-blurs every scroll frame), and give any new inner scroller `data-lenis-prevent` so the wheel scrolls it and not the page behind.

## Shipped (showcase rebuild)
- [x] /services holds the local-business offers; home is the showcase with a two-path "Work with me"
- [x] Live GitHub: /api/github (edge-cached 1 h, optional GITHUB_TOKEN), snapshot fallback, heatmap, stats, all repos with search/filter/sort
- [x] Playground (live smoothing demo + playable Glass Smash, Do Nothing Sloth, AirWrite) and Open source (5 Claude skills)

## Next — needs material from you
- [ ] Demo videos: drop `<slug>-reel.mp4` (H.264, muted, 10–20 s, ≤ 4 MB) into `src/assets/media` — e.g. `postpro-ai-reel.mp4`, `galley-resume-reel.mp4`, `flipscan-ai-reel.mp4`. The case study opens with it automatically
- [ ] Numbers to show: PostPro users/MRR, Galley Resume sales, LegalDeep sale figure (or a range), Sri Vastrika orders
- [ ] More testimonials (a line from Darren Gill would be the strongest)
- [ ] Add a GITHUB_TOKEN (read-only, no scopes) in Vercel env vars to lift GitHub's 60-requests/hour limit

## SEO
- [ ] Verify the site in Google Search Console and Bing Webmaster Tools, submit /sitemap.xml
- [ ] Link the site from: GitHub profile + every repo's homepage field, X bio, LinkedIn, Peerlist, the Galley Resume / PostPro footers ("Built by Sumanth Chary"), each Claude skill's README
- [x] One canonical address (SITE_URL), generated sitemap / robots / llms.txt, per-page titles and descriptions, h1 with name + role, Person / ItemList / Article / WebApplication / ProfessionalService structured data

## Portfolio, not storefront (decision)
- No prices, packages or service pitches on the portfolio. Pricing anchors you as a vendor and invites comparison; the work should make people ask. Scope and price are agreed in conversation
- /services still exists but is **unlisted**: not in the nav, sitemap, palette or search (noindex, robots-disallowed). Use it only as a link inside cold outreach to local businesses (e.g. with pitch-pack)
- Home ends with a single quiet contact section; FAQ, "how it works" and "work with me" were removed
