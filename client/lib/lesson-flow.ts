/**
 * Luồng của một bài học: Học → Luyện tập → Kiểm tra → Kết quả.
 * Mỗi giai đoạn gồm một hoặc nhiều bước; người học đi lần lượt từng bước (vẫn có thể quay lại).
 */
export const STAGES = [
  { key: "learn", label: "Học" },
  { key: "practice", label: "Luyện tập" },
  { key: "test", label: "Kiểm tra" },
  { key: "result", label: "Kết quả" },
] as const;

export const STEPS = [
  { key: "grammar", label: "Ngữ pháp", stage: "learn" },
  { key: "vocab", label: "Từ vựng", stage: "learn" },
  { key: "listen", label: "Nghe", stage: "practice" },
  { key: "speak", label: "Nói", stage: "practice" },
  { key: "read", label: "Đọc", stage: "practice" },
  { key: "write", label: "Viết", stage: "practice" },
  { key: "test", label: "Bài kiểm tra", stage: "test" },
  { key: "result", label: "Kết quả", stage: "result" },
] as const;

export type StageKey = (typeof STAGES)[number]["key"];
export type StepKey = (typeof STEPS)[number]["key"];

export const stepIndex = (key: StepKey) => STEPS.findIndex((step) => step.key === key);
export const stageIndex = (key: StepKey) => STAGES.findIndex((stage) => stage.key === STEPS[stepIndex(key)].stage);
export const stepsOf = (stage: StageKey) => STEPS.filter((step) => step.stage === stage);
export const firstStepOf = (stage: StageKey) => stepsOf(stage)[0].key;

/** Bước kế tiếp (undefined nếu đã ở bước cuối). */
export const nextStep = (key: StepKey) => STEPS[stepIndex(key) + 1]?.key;

/** Điểm bài kiểm tra vừa làm: chỉ giữ trong phiên để màn hình Kết quả hiển thị; "đã hoàn thành" thì lưu bền trong tiến độ. */
const scoreKey = (id: string) => `lentrinh:lesson-score:${id}`;

export function saveLessonScore(id: string, score: number, total: number) {
  try {
    sessionStorage.setItem(scoreKey(id), JSON.stringify({ score, total }));
  } catch {
    // Chế độ riêng tư: màn hình Kết quả chỉ không hiện điểm.
  }
}

export function readLessonScore(id: string): { score: number; total: number } | undefined {
  try {
    const saved = JSON.parse(sessionStorage.getItem(scoreKey(id)) ?? "null");
    return Number.isInteger(saved?.score) && saved?.total > 0 ? saved : undefined;
  } catch {
    return undefined;
  }
}
