import { Progress } from "@/components/ui/progress";
import PaperIcon from "@/components/PaperIcon";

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
      <Progress value={answered} max={answers.length} aria-label="Số câu đã trả lời" />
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
              {answer !== null && <PaperIcon name="check" className="answered-check" size={11} strokeWidth={3} />}
              {flagged && <PaperIcon name="bookmark" size={11} />}
            </button>
          );
        })}
      </nav>
      <div className="exam-navigator-legend">
        <span><PaperIcon name="check" size={13} /> Đã trả lời</span>
        <span><PaperIcon name="bookmark" size={13} /> Xem lại</span>
      </div>
    </>
  );
}
