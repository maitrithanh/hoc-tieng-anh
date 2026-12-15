import { notFound } from "next/navigation";
import { findLanguage } from "./languages";

export function requireLanguage(code: string) {
  const language = findLanguage(code);
  if (!language) notFound();
  return language;
}
