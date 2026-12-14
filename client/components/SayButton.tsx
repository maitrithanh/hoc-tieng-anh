"use client";

export function speak(text: string, rate = 0.95) {
  if (!("speechSynthesis" in window)) return alert("Trình duyệt này không hỗ trợ đọc văn bản.");
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

export default function SayButton({ text, label = "🔊", rate }: { text: string; label?: string; rate?: number }) {
  return (
    <button type="button" className="btn ghost small" onClick={() => speak(text, rate)} aria-label={`${label} ${text}`}>
      {label}
    </button>
  );
}
