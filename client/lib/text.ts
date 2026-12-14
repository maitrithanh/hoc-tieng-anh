const SHORT: Record<string, string> = {
  "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
  "can't": "cannot", "won't": "will not", "i've": "i have", "i'll": "i will", "haven't": "have not", "hasn't": "has not",
};

export const norm = (s: string) =>
  s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(" ").filter(Boolean)
    .map((w) => SHORT[w] ?? w).join(" ");

/** Tỉ lệ từ của câu mẫu xuất hiện đúng thứ tự trong câu của người học (LCS). */
export function similarity(target: string, said: string) {
  const a = norm(target).split(" ");
  const b = norm(said).split(" ");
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

/** Ngày theo giờ địa phương, dạng YYYY-MM-DD. */
export const dayKey = (d: Date) => d.toLocaleDateString("sv");

/** Số ngày học liên tiếp; hôm nay chưa học thì vẫn tính chuỗi đến hôm qua. */
export function streak(days: string[], now = new Date()) {
  const d = new Date(now);
  if (!days.includes(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.includes(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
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
