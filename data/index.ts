import type { Level, Word } from "../lib/types.ts";
import a1 from "./a1.ts";
import a2 from "./a2.ts";
import b1 from "./b1.ts";
import b2 from "./b2.ts";
import c1 from "./c1.ts";
import c2 from "./c2.ts";

export const LEVELS: Level[] = [a1, a2, b1, b2, c1, c2];

export const findLevel = (id: string) => LEVELS.find((l) => l.id === id);

export const lessonKey = (levelId: string, index: number) => `${levelId}-${index}`;

export const parseWord = (raw: string): Word => {
  const [word, ipa, vi, ex] = raw.split("|");
  return { word, ipa, vi, ex };
};

export const allWords = () =>
  LEVELS.flatMap((l) => l.lessons.flatMap((x) => x.v.map((v) => ({ ...parseWord(v), level: l.id }))));
