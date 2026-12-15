"use client";

import { createContext, useContext, type ReactNode } from "react";
import { LANGUAGES, type Language } from "@/lib/languages";

const CourseContext = createContext<Language>(LANGUAGES[0]);

export function CourseProvider({ language, children }: { language: Language; children: ReactNode }) {
  return <CourseContext.Provider value={language}>{children}</CourseContext.Provider>;
}

export const useCourse = () => useContext(CourseContext);
