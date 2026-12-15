"use client";

import { ArrowLeftIcon, ArrowRightIcon, BookmarkIcon, Clock3Icon, LayoutGridIcon, XIcon } from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { Account } from "@/lib/account";
import { levelLabel } from "@/lib/languages";
import { useProgressActions } from "@/lib/store";
import { placementResult } from "@/lib/text";
import type { QuizAttempt, QuizResult } from "@/lib/types";
import CourseResource from "./course/CourseResource";
import { useCourse } from "./CourseContext";
import ExamIntro from "./exam/ExamIntro";
import ExamNavigator from "./exam/ExamNavigator";
import { splitExamPrompt } from "./exam/ExamQuestion";
import ExamResults from "./exam/ExamResults";
import { startQuiz, submitQuiz } from "./Quiz";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

type Props = { id: string; levels: string[]; count: number };

type Draft = {
  attempt: QuizAttempt;
  deadline: number;
  current: number;
  answers: (string | null)[];
  marked: number[];
};

function readDraft(key: string): Draft | undefined {
  try {
    const contents = sessionStorage.getItem(key);
    if (!contents) return;
    const saved: Draft = JSON.parse(contents);
    if (saved?.attempt?.id && saved.attempt.questions.length > 0 && saved.deadline > Date.now() &&
      saved.current >= 0 && saved.current < saved.attempt.questions.length &&
      saved.answers.length === saved.attempt.questions.length && Array.isArray(saved.marked)) return saved;
  } catch {
    // Các chế độ riêng tư có thể chặn lưu nháp.
  }
}

function remaining(deadline: number) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

function ExamClock({ deadline, onExpire }: { deadline: number; onExpire: () => void }) {
  const [seconds, setSeconds] = useState(() => remaining(deadline));
  const expire = useEffectEvent(onExpire);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const left = remaining(deadline);
      setSeconds(left);
      if (!left) {
        window.clearInterval(timer);
        expire();
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);

  return (
    <div className="exam-clock" data-urgent={seconds <= 60} role="timer" aria-label="Thời gian còn lại">
      <Clock3Icon size={18} aria-hidden="true" />
      <time>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</time>
    </div>
  );
}

export default function Exam(props: Props) {
  const { code } = useCourse();

  return (
    <div className="wrap exam-page">
      <CourseResource<Account> path="/api/auth/me">
        {(account) => <ExamRun key={account.id} storageKey={`lentrinh:exam:${account.id}:${code}:${props.id}`} {...props} />}
      </CourseResource>
    </div>
  );
}

function ExamRun({ id, levels, count, storageKey }: Props & { storageKey: string }) {
  const { code, locale } = useCourse();
  const { update, studied } = useProgressActions();
  const placementExam = id === "xep-lop";
  const title = placementExam ? "Đánh giá trình độ tiếng Anh" : `Thi cuối cấp độ ${levelLabel(id)}`;
  const minutes = placementExam ? 12 : 15;
  const [draft, setDraft] = useState(() => readDraft(storageKey));
  const [result, setResult] = useState<QuizResult>();
  const [busy, setBusy] = useState(false);
  const [expired, setExpired] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const picker = useRef<HTMLDialogElement>(null);
  const confirm = useRef<HTMLDialogElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const attempt = draft?.attempt.id;
  const current = draft?.current;

  useEffect(() => {
    try {
      if (!draft || result) sessionStorage.removeItem(storageKey);
      else sessionStorage.setItem(storageKey, JSON.stringify(draft));
    } catch {
      // Bài đang mở vẫn dùng được khi trình duyệt chặn lưu nháp.
    }
  }, [storageKey, draft, result]);

  useEffect(() => {
    if (!attempt || current === undefined || result) return;
    questionHeading.current?.focus({ preventScroll: true });
    questionHeading.current?.scrollIntoView({ block: "nearest" });
  }, [attempt, current, result]);

  function bringToTop() {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function start() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const prepared = await startQuiz(code, placementExam ? { kind: "placement" } : { kind: "exam", level: id });
      const seconds = prepared.seconds ?? minutes * 60;
      setDraft({
        attempt: prepared,
        deadline: Date.now() + seconds * 1000,
        current: 0,
        answers: Array.from({ length: prepared.questions.length }, () => null),
        marked: [],
      });
      bringToTop();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa tạo được bài thi.");
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    if (!draft || result || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    picker.current?.close();
    confirm.current?.close();
    try {
      const graded = await submitQuiz(code, draft.attempt.id, draft.answers);
      studied();
      if (placementExam) {
        const { start } = placementResult(graded.marks, levels);
        update(() => ({ placed: start, placementPromptDismissed: true }));
      } else {
        const percent = Math.round(graded.score / graded.marks.length * 100);
        update((p) => ({ tests: { ...p.tests, [id]: Math.max(percent, p.tests[id] ?? 0) } }));
      }
      setResult(graded);
      bringToTop();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa nộp được bài thi.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  function retry() {
    setDraft(undefined);
    setResult(undefined);
    setExpired(false);
    setError("");
    bringToTop();
  }

  if (!draft) return <ExamIntro title={title} minutes={minutes} count={count} levels={placementExam ? levels : undefined} busy={busy} error={error} onStart={start} />;
  if (result) return <ExamResults id={id} levels={levels} attempt={draft.attempt} result={result} answers={draft.answers} onRetry={retry} />;

  const { answers, marked } = draft;
  const index = draft.current;
  const { q, options } = draft.attempt.questions[index];
  const { question, passage } = splitExamPrompt(q);
  const unanswered = answers.filter((answer) => answer === null).length;
  const flagged = marked.includes(index);
  const finalQuestion = index === answers.length - 1;

  function goTo(target: number) {
    picker.current?.close();
    setDraft((current) => current && { ...current, current: target });
  }

  function choose(answer: string) {
    setDraft((current) => current && {
      ...current, answers: current.answers.map((value, i) => i === current.current ? answer : value),
    });
  }

  function mark() {
    setDraft((current) => current && {
      ...current,
      marked: current.marked.includes(current.current) ? current.marked.filter((i) => i !== current.current) : [...current.marked, current.current],
    });
  }

  function requestSubmit() {
    picker.current?.close();
    if (expired) void submit();
    else confirm.current?.showModal();
  }

  return (
    <div className="exam-session">
      <header className="exam-session-header">
        <h1>{title}</h1>
        <div className="exam-session-tools">
          <ExamClock deadline={draft.deadline} onExpire={() => { setExpired(true); void submit(); }} />
          <button className="btn ghost icon-button exam-picker-trigger" type="button" aria-label="Mở danh sách câu hỏi" aria-haspopup="dialog" onClick={() => picker.current?.showModal()}>
            <LayoutGridIcon aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="exam-layout">
        <div className="exam-workspace">
          <section className="card exam-question" aria-labelledby="exam-question-title">
            <div className="exam-question-top">
              <span className="tag">Câu {index + 1} / {answers.length}</span>
              <button className="btn ghost exam-flag" type="button" aria-label="Đánh dấu xem lại" aria-pressed={flagged} disabled={busy || expired} onClick={mark}>
                <BookmarkIcon size={16} aria-hidden="true" /> Xem lại
              </button>
            </div>
            {passage && <blockquote className="exam-passage" lang={locale}>{passage}</blockquote>}
            <h2 id="exam-question-title" ref={questionHeading} tabIndex={-1}>{question}</h2>
            <RadioGroup className="exam-answer-list" aria-labelledby="exam-question-title" value={answers[index] ?? ""} disabled={busy || expired} onValueChange={choose}>
              {options.map((option, i) => {
                const inputId = `exam-option-${i}`;
                return (
                  <label className="exam-option" key={option} htmlFor={inputId}>
                    <RadioGroupItem id={inputId} value={option} className="exam-option-letter">{String.fromCharCode(65 + i)}</RadioGroupItem>
                    <span>{option}</span>
                  </label>
                );
              })}
            </RadioGroup>
            {error && (
              <div className="exam-submit-error">
                <p className="bad" role="alert">{error}</p>
                {expired && <button className="btn ghost" type="button" onClick={retry}>Bắt đầu bài mới</button>}
              </div>
            )}
          </section>

          <div className="exam-step-actions">
            <button type="button" className="btn ghost exam-previous" disabled={index === 0 || busy} onClick={() => goTo(index - 1)} aria-label="Câu trước">
              <ArrowLeftIcon size={18} aria-hidden="true" /><span>Câu trước</span>
            </button>
            {!finalQuestion && <button className="btn exam-next" type="button" disabled={busy} onClick={() => goTo(index + 1)}>Câu tiếp <ArrowRightIcon size={18} aria-hidden="true" /></button>}
            <button className={`btn exam-mobile-submit${finalQuestion ? "" : " ghost"}`} type="button" disabled={busy} onClick={requestSubmit}>{busy ? "Đang nộp…" : "Nộp bài"}</button>
            {finalQuestion && <button className="btn exam-desktop-submit" type="button" disabled={busy} onClick={requestSubmit}>{busy ? "Đang nộp…" : "Nộp bài"}</button>}
          </div>
        </div>

        <aside className="card exam-sidebar" aria-labelledby="exam-sidebar-title">
          <h2 id="exam-sidebar-title">Danh sách câu hỏi</h2>
          <ExamNavigator answers={answers} marked={marked} current={index} onSelect={goTo} />
          <button className="btn" type="button" disabled={busy} onClick={requestSubmit}>{busy ? "Đang nộp…" : "Nộp bài"}</button>
        </aside>
      </div>

      <dialog className="exam-dialog exam-picker" aria-labelledby="exam-picker-title" ref={picker}>
        <header className="exam-dialog-heading">
          <h2 id="exam-picker-title">Danh sách câu hỏi</h2>
          <button className="btn ghost icon-button" type="button" aria-label="Đóng danh sách câu hỏi" onClick={() => picker.current?.close()}><XIcon aria-hidden="true" /></button>
        </header>
        <ExamNavigator answers={answers} marked={marked} current={index} onSelect={goTo} />
        <button className="btn" type="button" disabled={busy} onClick={requestSubmit}>Nộp bài</button>
      </dialog>

      <dialog className="exam-dialog" aria-labelledby="exam-confirm-title" ref={confirm}>
        <h2 id="exam-confirm-title">Nộp bài thi?</h2>
        <p>{unanswered ? `Bạn còn ${unanswered} câu chưa trả lời.` : "Bạn đã trả lời tất cả câu hỏi."} Kết quả và lời giải sẽ hiện sau khi chấm.</p>
        <div className="row button-row">
          <button className="btn ghost" type="button" onClick={() => confirm.current?.close()}>Tiếp tục làm</button>
          <button className="btn" type="button" disabled={busy} onClick={() => void submit()}>Xác nhận nộp</button>
        </div>
      </dialog>
    </div>
  );
}
