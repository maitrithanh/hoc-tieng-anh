"use client";

import { useSyncExternalStore } from "react";
import { currentProgressKey, loadProgress, saveProgress } from "./profiles";
import { dayKey } from "./text";

export type Progress = {
  done: Record<string, boolean>;
  tests: Record<string, number>;
  known: Record<string, boolean>;
  writing: Record<string, string>;
  days: string[];
};

const EMPTY: Progress = { done: {}, tests: {}, known: {}, writing: {}, days: [] };
const listeners = new Set<() => void>();
let cache: Progress | null = null;
let storageKey: string | undefined;

export function readProgress() {
  storageKey ??= currentProgressKey();
  cache ??= { ...EMPTY, ...loadProgress(storageKey) };
  return cache;
}

export function subscribeProgress(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== storageKey) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function update(change: (p: Progress) => Partial<Progress>) {
  const key = storageKey ??= currentProgressKey();
  const progress = readProgress();
  cache = { ...progress, ...change(progress) };
  try {
    saveProgress(key, cache);
  } catch {
    // chế độ riêng tư: chỉ mất tiến độ
  }
  listeners.forEach((l) => l());
}

export function studied() {
  const today = dayKey(new Date());
  update((p) => (p.days.includes(today) ? {} : { days: [...p.days, today] }));
}

export const resetProgress = () => update(() => EMPTY);

export const useProgress = () => useSyncExternalStore(subscribeProgress, readProgress, () => EMPTY);

/** false khi render trên server / lần hydrate đầu — dùng cho nội dung ngẫu nhiên hoặc phụ thuộc trình duyệt. */
export const useHydrated = () => useSyncExternalStore(() => () => {}, () => true, () => false);
