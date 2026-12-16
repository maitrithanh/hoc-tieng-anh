import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { findLanguage, LANGUAGES, type LanguageCode } from "./languages";
import type { CourseLevel } from "./types";

export function requireLanguage(code: string) {
  const language = findLanguage(code);
  if (!language) notFound();
  return language;
}

export const getCourseOutline = cache(async (code: LanguageCode): Promise<CourseLevel[]> => {
  const origin = (process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
  const response = await fetch(`${origin}/api/courses/${code}/outline`, {
    next: { revalidate: 300 },
    headers: { Accept: "application/json" },
  });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error(`Không tải được lộ trình (${response.status}).`);
  const { data } = await response.json();
  return data;
});

/** Trạng thái khóa học do CMS quản lý. Lỗi mạng thì coi như hiện hết để trang chọn khóa không trống. */
export const getCatalog = cache(async () => {
  const origin = (process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
  try {
    const response = await fetch(`${origin}/api/courses`, { next: { revalidate: 60 }, headers: { Accept: "application/json" } });
    if (!response.ok) return null;
    const { data } = (await response.json()) as { data: { language: string; is_enabled: number | boolean }[] };
    return new Map(data.map((c) => [c.language, Boolean(c.is_enabled)]));
  } catch {
    return null;
  }
});

/** Ngôn ngữ đang hiển thị, kèm cờ `disabled` cho khóa bị vô hiệu hóa. */
export async function listLanguages() {
  const catalog = await getCatalog();
  return LANGUAGES.filter((l) => !catalog || catalog.has(l.code)).map((l) => ({ language: l, disabled: catalog?.get(l.code) === false }));
}
