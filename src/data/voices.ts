/**
 * Real public comments about Galley Resume, copied exactly as written (typos included) from the
 * "Love from IH" wall on galleyresume.com, where each was posted on Peerlist or X.
 * Add more by appending to the list; nothing else needs to change.
 */
export type Voice = {
  quote: string;
  name: string;
  /** where it was originally posted */
  where: string;
  href?: string;
};

export const GALLEY_URL = "https://galleyresume.com";

/** Galley's own wording on its home page: "75+ upvotes and kind words for the idea". */
export const GALLEY_PROOF = "75+ upvotes and kind words on Peerlist";

export const voices: Voice[] = [
  {
    quote:
      "Better then getting resume done through Claude, students should give it a try. Clean design and less hallucinations.",
    name: "Faysal Fateh",
    where: "Peerlist Launchpad",
  },
  {
    quote:
      "Tracked changes for AI edits is the right call, way easier to trust than a full rewrite.",
    name: "Shubham Gupta",
    where: "Peerlist",
  },
  {
    quote:
      "I like that the AI shows every change as a tracked edit you can accept or reject. Asking for a real number instead of inventing one respects the person whose career this page represents.",
    name: "Meridian Reading",
    where: "Peerlist",
  },
  {
    quote:
      "Pay per resume makes sense for a one-off document. The tracked changes part is what matters most to me, seeing exactly what the AI touched before I send it out.",
    name: "Ayush Dhanani",
    where: "Peerlist",
  },
  {
    quote: "Tracked changes on a resume, yes please. I'd want to see exactly what the AI touched.",
    name: "Dominique Baudenbacher",
    where: "Peerlist",
  },
  {
    quote: "ooh this is so useful 📄",
    name: "Josh Builds",
    where: "X",
    href: "https://x.com/Joshua_WD/status/2122381548876079113",
  },
];
