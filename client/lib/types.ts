/** [câu hỏi, "đúng|sai|sai|sai", giải thích?] — đáp án đúng luôn đứng đầu, giao diện tự xáo trộn. */
export type Question = [string, string, string?];

export type Lesson = {
  id: number; // Mã cố định trong cấp độ, không đổi khi sắp xếp lại bài.
  t: string; // tên bài
  scenario?: string;
  g: { h: string; x: string; f: string; ex: [string, string][]; m: string }; // ngữ pháp (x, m cho phép HTML)
  v: string[]; // "từ|phiên âm|nghĩa|ví dụ"
  d: string[]; // hội thoại "Tên: câu"
  lq: Question[]; // câu hỏi nghe
  r: string; // bài đọc
  rq: Question[]; // câu hỏi đọc
  w: [string, string][]; // [tiếng Việt, "đáp án|đáp án khác"]
  p: [string, string]; // [đề viết, bài mẫu]
  q: Question[]; // kiểm tra cuối bài
};

export type Level = { id: string; band: string; name: string; goal: string; lessons: Lesson[] };

export type Word = { word: string; ipa: string; vi: string; ex: string };

export type LessonContent = Omit<Lesson, "id" | "t" | "q" | "lq" | "rq">;

export type CourseLevel = Omit<Level, "lessons"> & {
  examCount: number;
  lessons: { id: number; t: string; topic: string; practice: boolean; preview: boolean }[];
};

export type CourseWord = Word & { level: string; topic?: string };

export type QuizSpec =
  | { kind: "lesson" | "listen" | "read" | "sample"; level: string; lesson: number }
  | { kind: "exam"; level: string }
  | { kind: "placement" | "ipa" };

export type QuizAttempt = { id: string; seconds: number | null; questions: { q: string; options: string[] }[] };

export type QuizResult = { score: number; marks: boolean[]; feedback: { right: string; why?: string | null }[] };

export type IpaData = {
  groups: { id: string; title: string; sounds: [string, string, string][] }[];
  pairs: { words: [[string, string], [string, string]]; answer: 0 | 1; focus: [string, string] }[];
};
