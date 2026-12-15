"use client";

import { PlayIcon, TurtleIcon, Volume2Icon } from "lucide-react";
import { useCourse } from "@/components/CourseContext";

export function speak(text: string, rate = 0.95, locale = "en-US") {
  if (!("speechSynthesis" in window)) return alert("Trình duyệt này không hỗ trợ đọc văn bản.");
  const u = new SpeechSynthesisUtterance(text);
  u.lang = locale;
  u.rate = rate;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

const ICONS = { "🔊": Volume2Icon, "▶": PlayIcon, "🐢": TurtleIcon } as const;

/** Nhãn bắt đầu bằng emoji được đổi sang icon vector; nhãn "🔊" trơn là nút chỉ có icon. */
export default function SayButton({ text, label = "🔊", rate, voiceLocale }: { text: string; label?: string; rate?: number; voiceLocale?: string }) {
  const { locale } = useCourse();
  const glyph = (Object.keys(ICONS) as (keyof typeof ICONS)[]).find((key) => label.startsWith(key));
  const Icon = glyph && ICONS[glyph];
  const caption = glyph ? label.slice(glyph.length).trim() : label;
  return (
    <button type="button" className={`btn ghost${caption ? "" : " icon-button say-icon"}`} onClick={() => speak(text, rate, voiceLocale ?? locale)} aria-label={`${caption || "Nghe"} ${text}`}>
      {Icon && <Icon aria-hidden="true" />}
      {caption}
    </button>
  );
}
