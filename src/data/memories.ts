import m1 from "@/assets/memory-01.jpg";
import m2 from "@/assets/memory-02.jpg";
import m3 from "@/assets/memory-03.jpg";
import m4 from "@/assets/memory-04.jpg";
import moon from "@/assets/moon.jpg";
import rose from "@/assets/rose.jpg";
import sunrise from "@/assets/sunrise.png";

export const media = {
  m1,
  m2,
  m3,
  m4,
  moon,
  rose,
  sunrise,
};

/**
 * ─────────────────────────────────────────────────────────────
 * HOW TO SWAP IN YOUR OWN 5 PHOTOS
 * 1. Drop the files into src/assets/
 * 2. Import them at the top of this file.
 * 3. Replace the entries in `pool` below.
 * ─────────────────────────────────────────────────────────────
 */

export type ChapterId =
  | "beginning"
  | "late-nights"
  | "little-things"
  | "chaos"
  | "laughter"
  | "hard-days"
  | "beautiful-days"
  | "us";

export type Memory = {
  id: string;
  src: string;
  alt: string;
  date?: string;
  chapter: ChapterId;
  caption?: string;
  featured?: boolean;
};

export const CHAPTERS: {
  id: ChapterId;
  title: string;
  line: string;
}[] = [
  {
    id: "beginning",
    title: "The Beginning",
    line: "before we knew what this was",
  },
  {
    id: "late-nights",
    title: "The Late Nights",
    line: "3am belonged to us",
  },
  {
    id: "little-things",
    title: "The Little Things",
    line: "the ones nobody else noticed",
  },
  {
    id: "chaos",
    title: "The Chaos",
    line: "we were never quiet about it",
  },
  {
    id: "laughter",
    title: "The Laughter",
    line: "the sound I kept",
  },
  {
    id: "hard-days",
    title: "The Hard Days",
    line: "and she still stayed",
  },
  {
    id: "beautiful-days",
    title: "The Beautiful Days",
    line: "worth every risk",
  },
  {
    id: "us",
    title: "Us",
    line: "the whole point",
  },
];

// The five photographs the whole site is built from.
const pool = [m1, m2, m3, m4, sunrise];

const captions = [
  "this smile",
  "this moment",
  "this day",
  "this chaos",
  "this version of us",
  "this is us",
  "",
  "",
];

// Placeholder set — replace `src` with your real photographs.
export const MEMORIES: Memory[] = CHAPTERS.flatMap((chapter, ci) =>
  Array.from({ length: pool.length }, (_, i) => {
    const caption =
      i % 3 === 0 ? (captions[(ci + i) % captions.length] ?? "") : "";

    return {
      id: `${chapter.id}-${i}`,
      src: pool[(ci + i) % pool.length] ?? m1,
      alt: `${chapter.title} — memory ${i + 1}`,
      chapter: chapter.id,
      featured: i < 3,
      ...(caption ? { caption } : {}),
    } satisfies Memory;
  }),
);

export const memoriesOf = (chapter: ChapterId) =>
  MEMORIES.filter((m) => m.chapter === chapter);

export const FEATURED = MEMORIES.filter((m) => m.featured).slice(0, 5);

export type VideoMemory = {
  id: string;
  src: string;
  poster: string;
  title: string;
};

// No video currently.
export const VIDEOS: VideoMemory[] = [];

export const TIMELINE = [
  {
    day: "DAY 01",
    title: "The Beginning",
    text: "A message that didn't feel like the others.",
    src: m1,
  },
  {
    day: "DAY 30",
    title: "Getting Closer",
    text: "Talking became the best part of the day.",
    src: m2,
  },
  {
    day: "DAY 100",
    title: "Somehow, Still Us",
    text: "Through the noise, still each other.",
    src: m3,
  },
  {
    day: "DAY 180",
    title: "Half A Year",
    text: "Half a year of choosing this.",
    src: m4,
  },
  {
    day: "DAY 250",
    title: "More Memories",
    text: "The photos stopped fitting in one folder.",
    src: m1,
  },
  {
    day: "DAY 300",
    title: "Almost There",
    text: "Counting down without saying it out loud.",
    src: m2,
  },
  {
    day: "DAY 365",
    title: "Today",
    text: "15 August 2026. Still you.",
    src: m3,
  },
];

export const NAV = [
  { id: "begin", label: "01 — Begin" },
  { id: "story", label: "02 — Our Story" },
  { id: "memories", label: "03 — Memories" },
  { id: "hard-days", label: "04 — The Hard Days" },
  { id: "us", label: "05 — Us" },
  { id: "one-year", label: "06 — One Year" },
];