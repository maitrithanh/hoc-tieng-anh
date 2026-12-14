import { LEVELS } from "@/data";

/** Dữ liệu gọn để truyền từ Server Component xuống client. */
export const levelSummaries = () =>
  LEVELS.map(({ id, band, name, goal, lessons }) => ({ id, band, name, goal, count: lessons.length }));
