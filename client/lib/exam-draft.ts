import type { QuizAttempt } from "./types.ts";

/** Bản nháp bài thi đang làm: lưu trong sessionStorage để tải lại trang không mất bài. */
export type Draft = {
  attempt: QuizAttempt;
  deadline: number;
  current: number;
  answers: (string | null)[];
  marked: number[];
};

export const createDraft = (attempt: QuizAttempt, seconds: number, now = Date.now()): Draft => ({
  attempt,
  deadline: now + seconds * 1000,
  current: 0,
  answers: attempt.questions.map(() => null),
  marked: [],
});

/** Đọc lại bản nháp đã lưu; trả về undefined nếu hỏng, hết giờ hoặc không khớp đề. */
export function parseDraft(contents: string | null, now = Date.now()): Draft | undefined {
  if (!contents) return;
  try {
    const saved: Draft = JSON.parse(contents);
    const total = saved?.attempt?.questions?.length ?? 0;
    const valid = saved?.attempt?.id && total > 0 && saved.deadline > now &&
      saved.current >= 0 && saved.current < total &&
      saved.answers.length === total && Array.isArray(saved.marked);
    return valid ? saved : undefined;
  } catch {
    return undefined;
  }
}

export const goTo = (draft: Draft, current: number): Draft => ({ ...draft, current });

export const choose = (draft: Draft, answer: string): Draft => ({
  ...draft,
  answers: draft.answers.map((value, i) => (i === draft.current ? answer : value)),
});

export const toggleMark = (draft: Draft): Draft => ({
  ...draft,
  marked: draft.marked.includes(draft.current)
    ? draft.marked.filter((i) => i !== draft.current)
    : [...draft.marked, draft.current],
});

export const unansweredCount = (draft: Draft) => draft.answers.filter((answer) => answer === null).length;

export const remainingSeconds = (deadline: number, now = Date.now()) => Math.max(0, Math.ceil((deadline - now) / 1000));
