export const GITHUB_URL = "https://github.com/SumanthChary";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "oklch(0.62 0.15 250)",
  JavaScript: "oklch(0.86 0.16 100)",
  Python: "oklch(0.72 0.13 85)",
  HTML: "oklch(0.65 0.14 25)",
  CSS: "oklch(0.55 0.15 300)",
  Shell: "oklch(0.72 0.15 140)",
  "Jupyter Notebook": "oklch(0.7 0.14 55)",
  Java: "oklch(0.6 0.1 60)",
  Go: "oklch(0.72 0.1 220)",
  Rust: "oklch(0.55 0.06 40)",
};

/** Hand-written one-liners (read from each repo), used when the GitHub description is empty or just the name. */
export const repoBlurbs: Record<string, string> = {
  sumanthdev: "This portfolio — TanStack Start, three.js, Lenis, live GitHub data",
  "pitch-pack": "Claude skill: any local business → a pitch they actually reply to",
  "exam-mode": "Claude skill: answers written the way Indian examiners mark them",
  "launch-check": "Claude skill: is your AI-built app safe to launch? Scores it before you ship",
  "india-mode": "Claude skill: makes Claude think Indian — ₹ lakh formatting, GST, UPI, festivals",
  "lazy-sloth": "Do Nothing Sloth — a 3D browser game where the goal is to do nothing",
  "glass-smash": "Webcam hand-tracking game: aim with a finger, shoot with your thumb, smash glass",
  "typeset-resume": "Free Claude skill: an honest, ATS-safe, beautifully typeset one-page resume",
  "gemini-os": "An OS-style experiment built with Google AI Studio and Gemini",
  "sky-story-maker": "Draw constellations, get an AI-written star story to share",
  "triage-beacon": "Real-time triage monitor for incoming incidents and alerts",
  airwrite: "Hand-tracked drawing — point at your webcam and draw in the air",
  "flowmind-original": "Visual workflow automation with a drag-and-drop canvas and Supabase",
  particle: "A gesture-controlled particle universe — Gemini plus your webcam",
  handy: "Hand tracking that mirrors your gestures as a 3D hand",
  aitradevision: "AI-assisted trading insights dashboard",
  "neetcode-submissions": "My NeetCode.io problem submissions",
  "pipelineai-openclaw":
    "Autonomous SDR front end that queues campaign jobs for an OpenClaw worker",
  "portify-original": "Open-source migration of digital products between e-commerce platforms",
};

export function langColor(language: string | null): string | null {
  return language ? (LANG_COLORS[language] ?? null) : null;
}
