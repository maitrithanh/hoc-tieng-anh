import type { LanguageCode } from "../lib/languages.ts";
import type { Level, Question, Word } from "../lib/types.ts";
import a1 from "./a1.ts";
import a2 from "./a2.ts";
import b1 from "./b1.ts";
import b2 from "./b2.ts";
import c1 from "./c1.ts";
import c2 from "./c2.ts";
import englishPractice from "./english-practice.ts";
import japanese from "./japanese.ts";
import japanesePractice from "./japanese-practice.ts";
import korean from "./korean.ts";
import koreanPractice from "./korean-practice.ts";

export const LEVELS: Level[] = [a1, a2, b1, b2, c1, c2].map((level) => ({
  ...level, lessons: [...level.lessons, englishPractice[level.id]],
}));

const courses: Record<LanguageCode, Level[]> = {
  en: LEVELS,
  ja: [{ ...japanese, lessons: [...japanese.lessons, ...japanesePractice] }],
  ko: [{ ...korean, lessons: [...korean.lessons, ...koreanPractice] }],
};
export const getLevels = (code: LanguageCode) => courses[code];
export const findLevel = (id: string, code: LanguageCode = "en") => getLevels(code).find((l) => l.id === id);

// Giữ cách đánh số từ 0 của các khóa tiến độ đã lưu.
export const lessonKey = (levelId: string, lessonId: number) => `${levelId}-${lessonId - 1}`;

export const parseWord = (raw: string): Word => {
  const [word, ipa, vi, ex] = raw.split("|");
  return { word, ipa, vi, ex };
};

export const allWords = (code: LanguageCode = "en") =>
  getLevels(code).flatMap((l) => l.lessons.flatMap((x) => x.v.map((v) => ({ ...parseWord(v), level: l.id }))));

export const examQuestions = (level: Level): Question[] => level.lessons.flatMap((lesson) => [
  ...lesson.q,
  ...lesson.rq.map(([q, options, why]): Question => [`Đọc: “${lesson.r}” — ${q}`, options, why]),
]);
