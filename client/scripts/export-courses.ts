import { getLevels, lessonKey } from "../data/index.ts";
import { LANGUAGES } from "../lib/languages.ts";

const languages = [
  { code: "vi", locale: "vi-VN", name: "Tiếng Việt", native_name: "Tiếng Việt" },
  ...LANGUAGES.map(({ code, locale, name, nativeName }) => ({ code, locale, name, native_name: nativeName })),
];

const courses = LANGUAGES.map(({ code, name, description, theme, placement }) => ({
  slug: code,
  language: code,
  instruction_language: "vi",
  title: name,
  description,
  theme,
  has_placement: placement,
  levels: getLevels(code).map(({ id, band, name, goal, lessons }, levelIndex) => ({
    code: id, band, title: name, goal, position: levelIndex + 1,
    lessons: lessons.map(({ id: lessonId, t, ...content }, lessonIndex) => ({
      slug: lessonKey(id, lessonId), title: t, position: lessonIndex + 1, content,
    })),
  })),
}));

process.stdout.write(JSON.stringify({ languages, courses }));
