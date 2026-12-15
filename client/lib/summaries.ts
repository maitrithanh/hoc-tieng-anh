import { getLevels, lessonKey } from "@/data";
import type { LanguageCode } from "./languages";

/** Dữ liệu gọn để truyền từ Server Component xuống client. */
export const levelSummaries = (language: LanguageCode) =>
  getLevels(language).map(({ id, band, name, goal, lessons }) => ({
    id, band, name, goal, lessonKeys: lessons.map((lesson) => lessonKey(id, lesson.id)),
  }));
