import type { CourseLevel } from "./types.ts";

// Giữ khóa của tiến độ và bài viết đã lưu trong trình duyệt.
export const lessonKey = (level: string, lesson: number) => `${level}-${lesson - 1}`;

export function parseWord(raw: string) {
  const [word, ipa, vi, ex] = raw.split("|");
  return { word, ipa, vi, ex };
}

export function levelSummaries(levels: CourseLevel[]) {
  return levels.map(({ id, band, name, goal, lessons }) => ({
    id, band, name, goal, lessonKeys: lessons.map((lesson) => lessonKey(id, lesson.id)),
  }));
}
