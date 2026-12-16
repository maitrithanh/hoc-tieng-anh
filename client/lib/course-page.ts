import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { findLanguage, type LanguageCode } from "./languages";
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
