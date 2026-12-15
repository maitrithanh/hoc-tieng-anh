import type { Progress } from "./store";
import { dayKey } from "./text.ts";

export type StudyLevel = { id: string; lessons: { id: number; key: string; title: string }[] };

export function nextStudyStep(levels: StudyLevel[], { done, tests, placed }: Pick<Progress, "done" | "tests"> & Partial<Pick<Progress, "placed">>) {
  const floor = Math.max(levels.findIndex((level) => level.id === placed), 0);
  const index = levels.reduce((current, level, i) => {
    if (tests[level.id] >= 70) return Math.max(current, i + 1);
    if (level.lessons.some((lesson) => done[lesson.key])) return Math.max(current, i);
    return current;
  }, floor);
  const level = levels[index];
  if (!level) return null;

  return {
    level,
    nextLesson: level.lessons.findIndex((lesson) => !done[lesson.key]),
    completed: level.lessons.filter((lesson) => done[lesson.key]).length,
  };
}

const weekdays = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export function studyWeek(today: string, studied: string[]) {
  const start = new Date(`${today}T12:00:00`);
  start.setDate(start.getDate() - (start.getDay() + 6) % 7);
  const studiedDays = new Set(studied);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const key = dayKey(date);
    return { key, label: weekdays[date.getDay()], studied: key <= today && studiedDays.has(key) };
  });
}
