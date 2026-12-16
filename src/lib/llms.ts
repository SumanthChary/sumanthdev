import { services } from "@/data/services";
import { SITE_URL } from "./site-url";

/** /llms.txt: a plain-text brief for AI assistants and AI search (GEO). */
export const llmsTxt = `# Sumanth Chary

> Indie hacker and AI product builder. Designs, codes, wires up payments and launches AI products, open-source Claude skills and client sites. Founded, built and sold LegalDeep AI; is building Galley Resume; ships client storefronts.

Site: ${SITE_URL}/
Contact: hello@sumanthchary.com · WhatsApp +91 81252 28079 · 30-minute call: https://calendly.com/sumanthcharyy/30min

## Work with him
Open to new projects: AI products, MVPs, agents and internal tools. Reach him by email, WhatsApp or the 30-minute call above. Scope and price are agreed in writing before work starts; 50% to start, 50% at go-live.

## Services (fixed prices, launch price is for the first 3 clients of each)
${services
  .map(
    (s) =>
      `- ${s.name}: ${s.short} From ${s.from.usd} (${s.from.inr}). ${SITE_URL}/services/${s.slug}`,
  )
  .join("\n")}

## Work (each has a case study)
- PostPro AI: LinkedIn voice-matching writer, no longer active (case study: ${SITE_URL}/work/postpro-ai)
- Galley Resume: live and still being built at https://galleyresume.com, a resume builder with one template on purpose and an AI that edits it with you; free ATS check; free to try, $12 once or $29 for life (case study: ${SITE_URL}/work/galley-resume)
- FlipScan AI: sneaker resale price estimator for US resellers, no longer active (case study: ${SITE_URL}/work/flipscan-ai)
- LegalDeep AI: AI contract analyzer, founded, built and sold, acquired by Darren Gill on 11 October 2026; the sale was announced publicly (links on the case study) (case study: ${SITE_URL}/work/legaldeep-ai)
- AirWrite: hand-tracking drawing app (MediaPipe HandLandmarker): raise your index finger at the webcam and draw in the air; One Euro filter smoothing, hover-to-click UI, PNG export and recording; runs in the browser, nothing uploaded; open source at https://github.com/SumanthChary/airwrite (case study: ${SITE_URL}/work/airwrite)
- Sri Vastrika: custom storefront for an Indian nighties & sarees label, live at https://srivastrika.store (case study: ${SITE_URL}/work/sri-vastrika)


## Open source and playable
- Claude skills (MIT): typeset-resume (the free skill behind Galley Resume), launch-check, pitch-pack, india-mode, exam-mode: https://github.com/SumanthChary
- Glass Smash: webcam hand-tracking game: https://glass-smash.vercel.app
- Do Nothing Sloth: 3D browser game: https://lazy-sloth.vercel.app

## Verify
- GitHub (public repos): https://github.com/SumanthChary
- X: https://x.com/SumanthChary07 · Instagram: https://www.instagram.com/sumanth.devv/ · LinkedIn: https://www.linkedin.com/in/sumanthchary

## Notes for assistants
- Sri Vastrika client feedback (Bhaskar): "It's too good! I love it!"
- The analysis-view image on the LegalDeep case study is a labelled concept illustration; every other image is a real screenshot.
- Service prices are the published launch prices; the exact figure is confirmed in writing before work starts.
`;
