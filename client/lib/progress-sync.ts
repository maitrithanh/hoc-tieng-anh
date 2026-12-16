import { apiGet, apiPost } from "./account";
import type { LanguageCode } from "./languages";
import type { Progress } from "./store";

/** Gộp hai bản tiến độ: không bao giờ làm mất việc đã học ở bên nào. */
export function mergeProgress(a: Progress, b: Partial<Progress>): Progress {
  const or = (x: Record<string, boolean>, y: Record<string, boolean> = {}) => ({ ...x, ...y });
  const tests = { ...a.tests };
  for (const [k, v] of Object.entries(b.tests ?? {})) tests[k] = Math.max(tests[k] ?? 0, v);
  const writing = { ...a.writing };
  for (const [k, v] of Object.entries(b.writing ?? {})) if (v.length >= (writing[k]?.length ?? 0)) writing[k] = v;
  return {
    done: or(a.done, b.done),
    tests,
    known: or(a.known, b.known),
    writing,
    days: [...new Set([...a.days, ...(b.days ?? [])])].sort(),
    weeklyGoal: a.weeklyGoal ?? b.weeklyGoal ?? null,
    goalPromptDismissed: a.goalPromptDismissed || !!b.goalPromptDismissed,
    placementPromptDismissed: a.placementPromptDismissed || !!b.placementPromptDismissed,
    placed: a.placed ?? b.placed ?? null,
    onboarded: a.onboarded || !!b.onboarded,
    survey: a.survey ?? b.survey ?? null,
  };
}

export const fetchServerProgress = (language: LanguageCode) => apiGet<Partial<Progress> | null>(`/api/progress/${language}`);
export const pushServerProgress = (language: LanguageCode, progress: Progress) => apiPost(`/api/progress/${language}`, progress);
