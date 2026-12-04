import pitchPack from "@/assets/media/oss/pitch-pack.svg";
import examMode from "@/assets/media/oss/exam-mode.svg";
import launchCheck from "@/assets/media/oss/launch-check.svg";
import indiaMode from "@/assets/media/oss/india-mode.svg";
import typesetResume from "@/assets/media/oss/typeset-resume.webp";
import glassSmash from "@/assets/media/oss/glass-smash.webp";
import lazySloth from "@/assets/media/oss/lazy-sloth.webp";
import airwriteHero from "@/assets/media/airwrite-hero.webp";

const GH = "https://github.com/SumanthChary";

/** Open-source Claude skills, free, MIT, each with its own designed banner from the repo. */
export const skills = [
  {
    name: "typeset-resume",
    line: "Resumes that look like someone cared: honest bullets, an ATS check, no hidden text.",
    image: typesetResume,
    url: `${GH}/typeset-resume`,
    note: "The free skill behind Galley Resume",
  },
  {
    name: "launch-check",
    line: "Your AI-built app works. Is it safe to launch? Catches leaked keys, open RLS and missing basics.",
    image: launchCheck,
    url: `${GH}/launch-check`,
  },
  {
    name: "pitch-pack",
    line: "Any local business → a pitch they actually reply to: site audit, WhatsApp, email, call script.",
    image: pitchPack,
    url: `${GH}/pitch-pack`,
  },
  {
    name: "india-mode",
    line: "Claude defaults to American. This makes it think Indian: ₹12,34,567, GST, UPI, Diwali.",
    image: indiaMode,
    url: `${GH}/india-mode`,
  },
  {
    name: "exam-mode",
    line: "Answers written the way Indian examiners mark them: 2, 5 and 10-mark formats.",
    image: examMode,
    url: `${GH}/exam-mode`,
  },
];

/** Things you can open and play right now. */
export const playables = [
  {
    name: "Glass Smash",
    line: "Aim with your index finger, shoot with your thumb. Webcam hand-tracking, three.js, all on-device.",
    image: glassSmash,
    url: "https://glass-smash.vercel.app",
    cta: "Play in your browser",
    external: true,
  },
  {
    name: "Do Nothing Sloth",
    line: "A 3D game where the objective is none. Pet the sloth; it notices 2.5 seconds later.",
    image: lazySloth,
    url: "https://lazy-sloth.vercel.app",
    cta: "Go do nothing",
    external: true,
  },
  {
    name: "AirWrite",
    line: "Point at your webcam and draw in the air. The smoothing above is its engine.",
    image: airwriteHero,
    url: "/work/airwrite",
    cta: "Read the case study",
    external: false,
  },
];
