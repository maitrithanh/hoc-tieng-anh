"use client";

import { useCourse } from "@/components/CourseContext";

export function speak(text: string, rate = 0.95, locale = "en-US") {
  if (!("speechSynthesis" in window)) return alert("Trình duyệt này không hỗ trợ đọc văn bản.");
  const u = new SpeechSynthesisUtterance(text);
  u.lang = locale;
  u.rate = rate;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

export default function SayButton({ text, label = "🔊", rate, voiceLocale }: { text: string; label?: string; rate?: number; voiceLocale?: string }) {
  const { locale } = useCourse();
  return (
    <button type="button" className={`btn ghost${label === "🔊" ? " icon-button" : ""}`} onClick={() => speak(text, rate, voiceLocale ?? locale)} aria-label={`${label} ${text}`}>
      {label}
    </button>
  );
}
