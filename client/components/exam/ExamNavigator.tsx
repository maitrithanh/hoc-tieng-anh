import { BookmarkIcon, CheckIcon } from "lucide-react";

export default function ExamNavigator({ answers, marked, current, onSelect }: {
  answers: (string | null)[];
  marked: number[];
  current: number;
  onSelect: (index: number) => void;
}) {
  const answered = answers.filter(Boolean).length;

  return (
    <>
      <div className="exam-navigator-summary">
        <span>Đã trả lời</span><strong>{answered}/{answers.length}</strong>
      </div>
      <progress value={answered} max={answers.length} aria-label="Số câu đã trả lời" />
      <nav className="exam-question-grid" aria-label="Chuyển câu hỏi">
        {answers.map((answer, i) => {
          const flagged = marked.includes(i);
          return (
            <button
              key={i}
              type="button"
              data-answered={answer !== null}
              aria-current={i === current ? "step" : undefined}
              aria-label={`Câu ${i + 1}, ${answer !== null ? "đã trả lời" : "chưa trả lời"}${flagged ? ", đã đánh dấu" : ""}`}
              onClick={() => onSelect(i)}
            >
              {i + 1}
              {answer !== null && <CheckIcon className="answered-check" size={11} strokeWidth={3} aria-hidden="true" />}
              {flagged && <BookmarkIcon size={11} aria-hidden="true" />}
            </button>
          );
        })}
      </nav>
      <div className="exam-navigator-legend">
        <span><CheckIcon size={13} aria-hidden="true" /> Đã trả lời</span>
        <span><BookmarkIcon size={13} aria-hidden="true" /> Xem lại</span>
      </div>
    </>
  );
}
