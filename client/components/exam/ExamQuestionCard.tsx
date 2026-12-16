import type { Ref } from "react";
import * as m from "motion/react-m";
import { stepIn } from "@/lib/motion";
import PaperIcon from "@/components/PaperIcon";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { splitExamPrompt } from "./ExamQuestion";

type Props = {
  index: number;
  total: number;
  prompt: string;
  options: string[];
  answer: string | null;
  flagged: boolean;
  locked: boolean;
  locale: string;
  error: string;
  expired: boolean;
  headingRef: Ref<HTMLHeadingElement>;
  onChoose: (answer: string) => void;
  onMark: () => void;
  onRetry: () => void;
};

export default function ExamQuestionCard({ index, total, prompt, options, answer, flagged, locked, locale, error, expired, headingRef, onChoose, onMark, onRetry }: Props) {
  const { question, passage } = splitExamPrompt(prompt);
  return (
    <m.section key={index} className="card exam-question" aria-labelledby="exam-question-title" {...stepIn}>
      <div className="exam-question-top">
        <span className="tag">Câu {index + 1} / {total}</span>
        <button className="btn ghost exam-flag" type="button" aria-label="Đánh dấu xem lại" aria-pressed={flagged} disabled={locked} onClick={onMark}>
          <PaperIcon name="bookmark" size={16} /> Xem lại
        </button>
      </div>
      {passage && <blockquote className="exam-passage" lang={locale}>{passage}</blockquote>}
      <h2 id="exam-question-title" ref={headingRef} tabIndex={-1}>{question}</h2>
      <RadioGroup className="exam-answer-list" aria-labelledby="exam-question-title" value={answer ?? ""} disabled={locked} onValueChange={onChoose}>
        {options.map((option, i) => (
          <label className="exam-option" key={option} htmlFor={`exam-option-${i}`}>
            <RadioGroupItem id={`exam-option-${i}`} value={option} className="exam-option-letter">{String.fromCharCode(65 + i)}</RadioGroupItem>
            <span>{option}</span>
          </label>
        ))}
      </RadioGroup>
      {error && (
        <div className="exam-submit-error">
          <p className="bad" role="alert">{error}</p>
          {expired && <button className="btn ghost" type="button" onClick={onRetry}>Bắt đầu bài mới</button>}
        </div>
      )}
    </m.section>
  );
}
