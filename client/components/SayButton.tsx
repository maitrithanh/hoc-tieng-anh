"use client";

import { useCourse } from "@/components/CourseContext";
import PaperIcon from "@/components/PaperIcon";

/** Đọc to `text`. `onEnd` chạy khi đọc xong hoặc bị ngắt (để giao diện bỏ trạng thái "đang phát"). Trả về false nếu trình duyệt không hỗ trợ. */
export function speak(text: string, rate = 0.95, locale = "en-US", onEnd?: () => void) {
  if (!("speechSynthesis" in window)) {
    alert("Trình duyệt này không hỗ trợ đọc văn bản.");
    return false;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = locale;
  u.rate = rate;
  if (onEnd) u.onend = u.onerror = onEnd;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return true;
}

export default function SayButton({ text, label, icon = label ? undefined : "volume", rate, voiceLocale }: {
  text: string;
  label?: string;
  icon?: "volume" | "play" | "turtle";
  rate?: number;
  voiceLocale?: string;
}) {
  const { locale } = useCourse();
  return (
    <button type="button" className={`btn ghost${label ? "" : " icon-button say-icon"}`} onClick={() => speak(text, rate, voiceLocale ?? locale)} aria-label={`${label || "Nghe"} ${text}`}>
      {icon && <PaperIcon name={icon} />}
      {label}
    </button>
  );
}
