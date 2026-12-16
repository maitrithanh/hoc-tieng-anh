"use client";

import VocabBrowser from "@/components/VocabBrowser";
import type { CourseWord } from "@/lib/types";
import CourseResource from "./CourseResource";

export default function CourseVocabulary({ course, levels, cards }: { course: string; levels: string[]; cards?: boolean }) {
  return (
    <div className="wrap">
      <CourseResource<CourseWord[]> key={course} path={`/api/courses/${course}/words`} title="Từ vựng">
        {(words) => <VocabBrowser words={words} levels={levels} cards={cards} />}
      </CourseResource>
    </div>
  );
}
