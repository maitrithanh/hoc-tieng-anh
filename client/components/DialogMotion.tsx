"use client";

import { animate } from "motion/react";
import { useEffect } from "react";

const SHEET = "(max-width: 680px), (hover: none) and (pointer: coarse)";
const FULL_SCREEN = "(max-width: 990px), (hover: none) and (pointer: coarse)";
const EASE = [0.2, 0.8, 0.3, 1] as const;

/** Chuyển động vào của từng loại hộp thoại; điện thoại thì trượt lên như bottom sheet, hồ sơ phủ kín màn hình. */
function entrance(dialog: HTMLDialogElement) {
  const has = (name: string) => dialog.classList.contains(name);
  if (has("profile-dialog") && matchMedia(FULL_SCREEN).matches) return { keyframes: { opacity: [0.55, 1] }, duration: 0.22 };
  if ((has("entry-dialog") || has("confirm-dialog")) && matchMedia(SHEET).matches) return { keyframes: { opacity: [0.6, 1], y: [32, 0] }, duration: 0.24 };
  if (has("entry-dialog")) return { keyframes: { opacity: [0.55, 1], y: [12, 0], scale: [0.98, 1] }, duration: 0.26 };
  if (has("profile-dialog") || has("confirm-dialog") || has("goal-dialog")) return { keyframes: { opacity: [0.5, 1], y: [8, 0], scale: [0.985, 1] }, duration: 0.22 };
  return { keyframes: { opacity: [0, 1], y: [10, 0], scale: [0.98, 1] }, duration: 0.2 };
}

/**
 * Hộp thoại gốc <dialog> được mở bằng showModal() ở nhiều nơi: theo dõi thuộc tính `open` để chạy chuyển động vào ở một chỗ duy nhất.
 * Nền mờ (::backdrop) không animate được trực tiếp nên đọc biến --backdrop-o kế thừa từ hộp thoại.
 */
export default function DialogMotion() {
  useEffect(() => {
    const observer = new MutationObserver((records) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (const { target, oldValue } of records) {
        if (!(target instanceof HTMLDialogElement) || !target.open || oldValue !== null) continue;
        const { keyframes, duration } = entrance(target);
        animate(target, keyframes, { duration, ease: EASE });
        animate(target, { "--backdrop-o": [0, 1] }, { duration: 0.2, ease: "easeOut" });
      }
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"], attributeOldValue: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
