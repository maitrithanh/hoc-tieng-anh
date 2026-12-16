import type { LanguageCode } from "./languages";

const illustrations: Record<LanguageCode, Record<string, Record<number, string>>> = {
  en: {
    a1: { 1: "en-meeting", 2: "en-family", 3: "en-morning", 4: "en-meeting" },
    a2: { 1: "en-morning", 2: "en-market", 3: "en-travel", 4: "en-museum" },
    b1: { 1: "en-travel", 2: "en-morning", 3: "en-office", 4: "en-office" },
    b2: { 1: "en-market", 2: "en-office", 3: "en-research", 4: "en-office" },
    c1: { 1: "en-office", 2: "en-research", 3: "en-travel", 4: "en-research" },
    c2: { 1: "en-meeting", 2: "en-museum", 3: "en-research", 4: "en-office" },
  },
  ja: {
    "nhap-mon": { 1: "ja-greeting", 2: "ja-tea", 3: "ja-shop", 4: "ja-hours" },
  },
  ko: {
    "nhap-mon": { 1: "ko-greeting", 2: "ko-cafe", 3: "ko-shop", 4: "ko-hours" },
  },
};

export function getLessonArt(language: LanguageCode, levelId: string, lessonId: number) {
  const scene = illustrations[language][levelId]?.[lessonId];
  return scene ? `/lessons/${scene}.webp` : undefined;
}

export function getLessonThumbnail(language: string, levelId: string, lessonId: number) {
  if (language !== "en" || !/^[abc][12]$/.test(levelId) || !Number.isInteger(lessonId) || lessonId < 1 || lessonId > 20) return undefined;

  return `/lessons/thumbnails/en/${levelId}-${lessonId - 1}.webp`;
}
