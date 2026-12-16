"use client";

import PaperIcon from "@/components/PaperIcon";
import type { Account } from "@/lib/account";
import CourseResource from "./course/CourseResource";
import { useCourse } from "./CourseContext";
import ExamClock from "./exam/ExamClock";
import { ExamConfirm, ExamPicker } from "./exam/ExamDialogs";
import ExamIntro from "./exam/ExamIntro";
import ExamNavigator from "./exam/ExamNavigator";
import ExamQuestionCard from "./exam/ExamQuestionCard";
import ExamResults from "./exam/ExamResults";
import { useExamRun, type ExamProps } from "./exam/useExamRun";

export default function Exam(props: ExamProps) {
  const { code } = useCourse();

  return (
    <div className="wrap exam-page">
      <CourseResource<Account> path="/api/auth/me" title="Bài thi">
        {(account) => <ExamRun key={account.id} storageKey={`lentrinh:exam:${account.id}:${code}:${props.id}`} {...props} />}
      </CourseResource>
    </div>
  );
}

function ExamRun({ storageKey, ...props }: ExamProps & { storageKey: string }) {
  const { locale } = useCourse();
  const exam = useExamRun({ ...props, storageKey });
  const { draft, result, busy, expired, refs } = exam;

  if (!draft) return <ExamIntro title={exam.title} minutes={exam.minutes} count={props.count} levels={exam.placement ? props.levels : undefined} busy={busy} error={exam.error} onStart={exam.start} />;
  if (result) return <ExamResults id={props.id} levels={props.levels} attempt={draft.attempt} result={result} answers={draft.answers} onRetry={exam.retry} />;

  const { answers, marked, current: index } = draft;
  const finalQuestion = index === answers.length - 1;
  const { q, options } = draft.attempt.questions[index];
  const submitLabel = busy ? "Đang nộp…" : "Nộp bài";

  return (
    <div className="exam-session">
      <header className="exam-session-header">
        <h1>{exam.title}</h1>
        <div className="exam-session-tools">
          <ExamClock deadline={draft.deadline} onExpire={exam.expire} />
          <button className="btn ghost icon-button exam-picker-trigger" type="button" aria-label="Mở danh sách câu hỏi" aria-haspopup="dialog" onClick={() => refs.picker.current?.showModal()}>
            <PaperIcon name="grid" />
          </button>
        </div>
      </header>

      <div className="exam-layout">
        <div className="exam-workspace">
          <ExamQuestionCard
            index={index} total={answers.length} prompt={q} options={options} answer={answers[index]}
            flagged={marked.includes(index)} locked={busy || expired} locale={locale} error={exam.error} expired={expired}
            headingRef={refs.questionHeading} onChoose={exam.choose} onMark={exam.mark} onRetry={exam.retry}
          />
          <div className="exam-step-actions">
            <button type="button" className="btn ghost exam-previous" disabled={index === 0 || busy} onClick={() => exam.goTo(index - 1)} aria-label="Câu trước">
              <PaperIcon name="arrow-left" size={18} /><span>Câu trước</span>
            </button>
            {!finalQuestion && <button className="btn exam-next" type="button" disabled={busy} onClick={() => exam.goTo(index + 1)}>Câu tiếp <PaperIcon name="arrow-right" size={18} /></button>}
            <button className={`btn exam-mobile-submit${finalQuestion ? "" : " ghost"}`} type="button" disabled={busy} onClick={exam.requestSubmit}>{submitLabel}</button>
            {finalQuestion && <button className="btn exam-desktop-submit" type="button" disabled={busy} onClick={exam.requestSubmit}>{submitLabel}</button>}
          </div>
        </div>

        <aside className="card exam-sidebar" aria-labelledby="exam-sidebar-title">
          <h2 id="exam-sidebar-title">Danh sách câu hỏi</h2>
          <ExamNavigator answers={answers} marked={marked} current={index} onSelect={exam.goTo} />
          <button className="btn" type="button" disabled={busy} onClick={exam.requestSubmit}>{submitLabel}</button>
        </aside>
      </div>

      <ExamPicker dialogRef={refs.picker} answers={answers} marked={marked} current={index} busy={busy} onSelect={exam.goTo} onSubmit={exam.requestSubmit} onClose={() => refs.picker.current?.close()} />
      <ExamConfirm dialogRef={refs.confirm} unanswered={exam.unanswered} busy={busy} onCancel={() => refs.confirm.current?.close()} onConfirm={() => void exam.submit()} />
    </div>
  );
}
