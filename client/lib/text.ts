import type { LanguageCode } from "./languages.ts";

const SHORT: Record<string, string> = {
  "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
  "can't": "cannot", "won't": "will not", "i've": "i have", "i'll": "i will", "haven't": "have not", "hasn't": "has not",
};

export const norm = (s: string) =>
  s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(" ").filter(Boolean)
    .map((w) => SHORT[w] ?? w).join(" ");

export function normalizeAnswer(text: string, language: LanguageCode) {
  if (language === "en") return norm(text);
  return text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, "");
}

/** Tỉ lệ từ hoặc ký tự của câu mẫu xuất hiện đúng thứ tự (LCS). */
export function similarity(target: string, said: string, language: LanguageCode = "en") {
  const tokens = (text: string) => {
    const normalized = normalizeAnswer(text, language);
    return language === "en" ? normalized.split(" ").filter(Boolean) : Array.from(normalized);
  };
  const a = tokens(target);
  const b = tokens(said);
  if (!a.length) return 0;
  let prev: number[] = Array(b.length + 1).fill(0);
  for (const w of a) {
    const cur = [0];
    b.forEach((x, j) => cur.push(w === x ? prev[j] + 1 : Math.max(prev[j + 1], cur[j])));
    prev = cur;
  }
  return prev[b.length] / a.length;
}

/** Trình độ = chỉ số bậc cao nhất đạt liên tiếp từ A1 (đúng >= 3/4 mỗi bậc); -1 nếu chưa đạt A1. */
export function placement(scores: number[]) {
  let level = -1;
  while (level + 1 < scores.length && scores[level + 1] >= 3) level++;
  return level;
}

export const QUESTIONS_PER_LEVEL = 4;

/** Kết quả xếp lớp: điểm từng cấp, cấp đã đạt (-1 nếu chưa đạt A1) và cấp nên bắt đầu học. */
export function placementResult(marks: boolean[], levels: string[]) {
  const scores = levels.map((_, i) => marks.slice(i * QUESTIONS_PER_LEVEL, (i + 1) * QUESTIONS_PER_LEVEL).filter(Boolean).length);
  const reached = placement(scores);
  return { scores, reached, start: levels[Math.min(reached + 1, levels.length - 1)] };
}

/** Ngày theo giờ địa phương, dạng YYYY-MM-DD. */
export const dayKey = (d: Date) => d.toLocaleDateString("sv");

/** Số ngày học liên tiếp; hôm nay chưa học thì vẫn tính chuỗi đến hôm qua. */
export function streak(days: string[], now = new Date()) {
  const studied = new Set(days);
  const d = new Date(now);
  if (!studied.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (studied.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** So ngày lịch ở UTC để một ngày vẫn cách ngày kế tiếp đúng 1 dù có đổi giờ mùa hè. */
export function longestStreak(days: string[]) {
  const ordered = [...new Set(days)].sort();
  let previous = -Infinity;
  let length = 0;
  let best = 0;
  for (const key of ordered) {
    const day = Date.parse(`${key}T00:00:00Z`) / 86_400_000;
    if (!Number.isFinite(day)) continue;
    length = day === previous + 1 ? length + 1 : 1;
    best = Math.max(best, length);
    previous = day;
  }
  return best;
}

export const speakerless = (line: string) => line.replace(/^[\w. ]+:\s*/, "");

export const shuffle = <T>(items: T[]) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
