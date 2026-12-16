import type { Progress } from "./store";

export const EXPERIENCES = ["never", "few", "basic", "fluent"] as const;
export const GOALS = ["travel", "work", "exam", "fun"] as const;
export const MINUTES = [5, 10, 20, 30] as const;

export type Survey = { experience: (typeof EXPERIENCES)[number]; goals: (typeof GOALS)[number][]; minutes: (typeof MINUTES)[number] };

/** Số cấp cần nhảy lên so với cấp thấp nhất theo mức tự đánh giá; bị chặn bởi số cấp thật của khóa. ponytail: đoán thô, bài xếp lớp mới là phép đo chính xác. */
const LEVELS_ABOVE_START = { never: 0, few: 0, basic: 1, fluent: 3 } as const;

/** Cấp đề xuất bắt đầu, lấy từ danh sách cấp thật của khóa (thấp → cao); rỗng thì null. */
export function recommendLevel(experience: Survey["experience"], levelIds: string[]) {
  return levelIds[Math.min(LEVELS_ABOVE_START[experience], levelIds.length - 1)] ?? null;
}

/** Thời lượng mỗi ngày → số ngày học mỗi tuần (khớp mục tiêu tuần 1–7 ngày). */
export const WEEKLY_DAYS = { 5: 3, 10: 5, 20: 6, 30: 7 } as const;

/** Khóa đã có dấu vết học hoặc đã khảo sát: không chuyển người học về trang khảo sát. */
export function isFreshLearner(p: Progress) {
  return !p.onboarded && !p.placed && p.weeklyGoal === null && !p.placementPromptDismissed && !p.goalPromptDismissed &&
    p.days.length === 0 && ![p.done, p.tests, p.known, p.writing].some((record) => Object.keys(record).length > 0);
}
