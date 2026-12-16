"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { createStore, useStore } from "zustand";
import { useCourse } from "@/components/CourseContext";
import type { LanguageCode } from "./languages";
import { currentProgressKey, loadProgress, progressStorageKey, saveProgress } from "./profiles";
import type { Survey } from "./onboarding";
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
  /** Đã qua trang khảo sát đầu vào (hoặc bỏ qua) của khóa này. */
  onboarded: boolean;
  /** Câu trả lời khảo sát gần nhất; null nếu chưa khảo sát. */
  survey: Survey | null;
};

const EMPTY: Progress = { done: {}, tests: {}, known: {}, writing: {}, days: [], weeklyGoal: null, goalPromptDismissed: false, placementPromptDismissed: false, placed: null, onboarded: false, survey: null };

/** Mỗi ngôn ngữ một ngăn, gắn với khóa hồ sơ đã nạp. Nguồn sự thật là localStorage; store giữ bản đã nạp để component đăng ký theo từng phần. */
type Slot = { key: string; progress: Progress };
const store = createStore<Partial<Record<LanguageCode, Slot>>>(() => ({}));

const setSlot = (language: LanguageCode, key: string, progress: Progress) => store.setState({ [language]: { key, progress } });

/** Đọc tiến độ; chưa nạp (hoặc đã đổi hồ sơ) thì nạp từ localStorage. Chỉ gọi trong effect/sự kiện, không gọi khi render. */
export function readProgress(language: LanguageCode = "en") {
  const key = currentProgressKey();
  const slot = store.getState()[language];
  if (slot?.key === key) return slot.progress;
  const progress = { ...EMPTY, ...loadProgress(key, language) };
  setSlot(language, key, progress);
  return progress;
}

/** Báo khi tiến độ của một ngôn ngữ đổi (kể cả từ tab khác). */
export function subscribeProgress(listener: () => void, language: LanguageCode = "en") {
  return store.subscribe((state, previous) => {
    if (state[language]?.progress !== previous[language]?.progress) listener();
  });
}

// Tab khác ghi vào localStorage: nạp lại ngăn tương ứng.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    for (const language of Object.keys(store.getState()) as LanguageCode[]) {
      if (event.key !== null && event.key !== progressStorageKey(currentProgressKey(), language)) continue;
      store.setState({ [language]: undefined });
      readProgress(language);
    }
  });
}

export function update(change: (p: Progress) => Partial<Progress>, language: LanguageCode = "en") {
  const key = currentProgressKey();
  const progress = readProgress(language);
  const next = { ...progress, ...change(progress) };
  setSlot(language, key, next);
  try {
    saveProgress(key, next, language);
  } catch {
    // chế độ riêng tư: chỉ mất tiến độ
  }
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

/** Đẩy lên máy chủ ngay, không chờ gom: dùng cho thông tin bắt buộc phải lưu (kết quả khảo sát) để không mất khi đóng tab hay đổi thiết bị. */
export function flushProgress(language: LanguageCode = "en") {
  if (!signedIn) return Promise.resolve();
  window.clearTimeout(timers.get(language));
  return pushServerProgress(language, readProgress(language)).catch(() => queuePush(language)); // lỗi mạng: thử lại sau 1,2 giây
}

/** Gọi khi đã biết trạng thái đăng nhập: kéo tiến độ từ máy chủ, gộp với bản trong máy rồi đẩy bản gộp lên. */
export async function syncProgress(language: LanguageCode, isSignedIn: boolean) {
  signedIn = isSignedIn;
  if (!isSignedIn) return;
  const remote = await fetchServerProgress(language);
  const key = currentProgressKey();
  const merged = mergeProgress(readProgress(language), remote ?? {});
  setSlot(language, key, merged);
  try { saveProgress(key, merged, language); } catch {}
  await pushServerProgress(language, merged);
}

export function studied(language: LanguageCode = "en") {
  const today = dayKey(new Date());
  update((p) => (p.days.includes(today) ? {} : { days: [...p.days, today] }), language);
}

/** Tiến độ của khóa đang học. Truyền `select` để chỉ render lại khi phần đó đổi (kết quả phải là giá trị ổn định). */
export function useProgress(): Progress;
export function useProgress<T>(select: (progress: Progress) => T): T;
export function useProgress<T>(select?: (progress: Progress) => T) {
  const { code } = useCourse();
  useEffect(() => { readProgress(code); }, [code]);
  return useStore(store, (slots) => {
    const progress = slots[code]?.progress ?? EMPTY;
    return select ? select(progress) : progress;
  });
}

export function useProgressActions() {
  const { code } = useCourse();
  return useMemo(() => ({
    update: (change: (p: Progress) => Partial<Progress>) => update(change, code),
    studied: () => studied(code),
    flush: () => flushProgress(code),
    resetProgress: () => update(({ weeklyGoal, goalPromptDismissed, placementPromptDismissed, onboarded, survey }) => ({ ...EMPTY, weeklyGoal, goalPromptDismissed, placementPromptDismissed, onboarded, survey }), code),
  }), [code]);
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
