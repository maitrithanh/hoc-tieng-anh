"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useCourse } from "@/components/CourseContext";
import type { LanguageCode } from "./languages";
import { currentProgressKey, loadProgress, progressStorageKey, saveProgress } from "./profiles";
import { dayKey } from "./text";
import { fetchServerProgress, mergeProgress, pushServerProgress } from "./progress-sync";

export type Progress = {
  done: Record<string, boolean>;
  tests: Record<string, number>;
  known: Record<string, boolean>;
  writing: Record<string, string>;
  days: string[];
  weeklyGoal: number | null;
  goalPromptDismissed: boolean;
  placementPromptDismissed: boolean;
  /** Cấp độ nên bắt đầu học theo bài thi xếp lớp; null nếu chưa thi. */
  placed: string | null;
};

const EMPTY: Progress = { done: {}, tests: {}, known: {}, writing: {}, days: [], weeklyGoal: null, goalPromptDismissed: false, placementPromptDismissed: false, placed: null };
const listeners = new Set<() => void>();
const cache = new Map<LanguageCode, { key: string; progress: Progress }>();

export function readProgress(language: LanguageCode = "en") {
  const key = currentProgressKey();
  const saved = cache.get(language);
  if (saved?.key === key) return saved.progress;
  const progress = { ...EMPTY, ...loadProgress(key, language) };
  cache.set(language, { key, progress });
  return progress;
}

export function subscribeProgress(listener: () => void, language: LanguageCode = "en") {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== progressStorageKey(currentProgressKey(), language)) return;
    cache.delete(language);
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function update(change: (p: Progress) => Partial<Progress>, language: LanguageCode = "en") {
  const key = currentProgressKey();
  const progress = readProgress(language);
  const next = { ...progress, ...change(progress) };
  cache.set(language, { key, progress: next });
  try {
    saveProgress(key, next, language);
  } catch {
    // chế độ riêng tư: chỉ mất tiến độ
  }
  listeners.forEach((l) => l());
  queuePush(language);
}

// Đã đăng nhập thì đẩy tiến độ lên máy chủ (gom các thay đổi liên tiếp). ponytail: lỗi mạng thì bỏ qua, lần đồng bộ sau sẽ gộp lại.
let signedIn = false;
const timers = new Map<LanguageCode, number>();
function queuePush(language: LanguageCode) {
  if (!signedIn) return;
  window.clearTimeout(timers.get(language));
  timers.set(language, window.setTimeout(() => pushServerProgress(language, readProgress(language)).catch(() => {}), 1200));
}

/** Gọi khi đã biết trạng thái đăng nhập: kéo tiến độ từ máy chủ, gộp với bản trong máy rồi đẩy bản gộp lên. */
export async function syncProgress(language: LanguageCode, isSignedIn: boolean) {
  signedIn = isSignedIn;
  if (!isSignedIn) return;
  const remote = await fetchServerProgress(language);
  const key = currentProgressKey();
  const merged = mergeProgress(readProgress(language), remote ?? {});
  cache.set(language, { key, progress: merged });
  try { saveProgress(key, merged, language); } catch {}
  listeners.forEach((l) => l());
  await pushServerProgress(language, merged);
}

export function studied(language: LanguageCode = "en") {
  const today = dayKey(new Date());
  update((p) => (p.days.includes(today) ? {} : { days: [...p.days, today] }), language);
}

export function useProgress() {
  const { code } = useCourse();
  return useSyncExternalStore(
    useCallback((listener) => subscribeProgress(listener, code), [code]),
    () => readProgress(code),
    () => EMPTY,
  );
}

export function useProgressActions() {
  const { code } = useCourse();
  return {
    update: (change: (p: Progress) => Partial<Progress>) => update(change, code),
    studied: () => studied(code),
    resetProgress: () => update(({ weeklyGoal, goalPromptDismissed, placementPromptDismissed }) => ({ ...EMPTY, weeklyGoal, goalPromptDismissed, placementPromptDismissed }), code),
  };
}

function subscribeDay(listener: () => void) {
  let timer: number;
  function schedule() {
    window.clearTimeout(timer);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    timer = window.setTimeout(refresh, midnight.getTime() - Date.now());
  }
  function refresh() {
    listener();
    schedule();
  }
  schedule();
  window.addEventListener("focus", refresh);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("focus", refresh);
  };
}

export const useToday = () => useSyncExternalStore(subscribeDay, () => dayKey(new Date()), () => "");

/** false khi render trên server / lần hydrate đầu — dùng cho nội dung ngẫu nhiên hoặc phụ thuộc trình duyệt. */
export const useHydrated = () => useSyncExternalStore(() => () => {}, () => true, () => false);
