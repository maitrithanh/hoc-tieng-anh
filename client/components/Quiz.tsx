"use client";

import AiExplain from "@/components/AiExplain";
import { useEffect, useId, useRef, useState, type Ref, type SubmitEvent } from "react";
import LessonCelebration from "@/components/lesson/LessonCelebration";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { apiPost } from "@/lib/account";
import { useProgressActions } from "@/lib/store";
import type { QuizAttempt, QuizResult, QuizSpec } from "@/lib/types";
import { useCourse } from "./CourseContext";

type Options = {
  submitText?: string;
  formRef?: Ref<HTMLFormElement>;
  celebrateAt?: number;
  onDone?: (score: number, marks: boolean[]) => void;
};

export function startQuiz(course: string, spec: QuizSpec) {
  return apiPost<QuizAttempt>(`/api/courses/${course}/quizzes`, spec);
}

export function submitQuiz(course: string, attempt: string, answers: (string | null)[]) {
  return apiPost<QuizResult>(`/api/courses/${course}/quizzes/${attempt}/submit`, { answers });
}

export default function Quiz({ spec, ...props }: Options & { spec: QuizSpec }) {
  const { code } = useCourse();
  const [attempt, setAttempt] = useState<QuizAttempt>();
  const [error, setError] = useState("");
  const { kind } = spec;
  const level = "level" in spec ? spec.level : undefined;
  const lesson = "lesson" in spec ? spec.lesson : undefined;

  useEffect(() => {
    let active = true;
    const input = { kind, level, lesson } as QuizSpec;
    startQuiz(code, input).then((value) => {
      if (active) setAttempt(value);
    }).catch((cause: Error) => {
      if (active) setError(cause.message);
    });
    return () => { active = false; };
  }, [code, kind, level, lesson]);

  if (error) return <p className="card bad" role="alert">{error}</p>;
  if (!attempt) return <p className="card" role="status">Đang tải câu hỏi…</p>;
  return <QuizForm key={attempt.id} attempt={attempt} {...props} />;
}

export function QuizForm({ attempt, submitText = "Nộp bài", formRef, celebrateAt, onDone }: Options & { attempt: QuizAttempt }) {
  const { code } = useCourse();
  const { studied } = useProgressActions();
  const name = useId();
  const { questions } = attempt;
  const [picked, setPicked] = useState<(string | null)[]>([]);
  const [result, setResult] = useState<QuizResult>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (submitting.current || result) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      const answers = questions.map((_, i) => picked[i] ?? null);
      const report = await submitQuiz(code, attempt.id, answers);
      setResult(report);
      studied();
      onDone?.(report.score, report.marks);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa nộp được bài.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <form className="stack" ref={formRef} onSubmit={submit}>
      {questions.map((item, i) => {
        const feedback = result?.feedback[i];
        return (
          <div className="card" key={i}>
            <fieldset disabled={busy || !!result}>
              <legend id={`${name}-${i}-question`}>{i + 1}. {item.q}</legend>
              <RadioGroup name={`${name}-${i}`} aria-labelledby={`${name}-${i}-question`} value={picked[i] ?? ""} disabled={busy || !!result} onValueChange={(answer) => setPicked((previous) => Object.assign([...previous], { [i]: answer }))}>
                {item.options.map((option, j) => {
                  const mark = feedback ? (option === feedback.right ? " right" : picked[i] === option ? " wrong" : "") : "";
                  const id = `${name}-${i}-${j}`;
                  return (
                    <label className={`opt${mark}`} key={option} htmlFor={id}>
                      <RadioGroupItem value={option} id={id} />
                      {option}
                    </label>
                  );
                })}
              </RadioGroup>
            </fieldset>
            {result && (
              <p>
                <span className={result.marks[i] ? "ok" : "bad"}>
                  {result.marks[i] ? "Đúng!" : picked[i] ? "Chưa đúng." : "Bạn chưa chọn."}
                </span>{" "}
                {feedback?.why}
              </p>
            )}
            {result && !result.marks[i] && <AiExplain context={{ question: item.q, options: item.options, right: feedback?.right, picked: picked[i] ?? undefined, why: feedback?.why }} />}
          </div>
        );
      })}
      {error && <p className="bad" role="alert">{error}</p>}
      <div className="row">
        <button className="btn" disabled={busy || !!result}>{busy ? "Đang nộp…" : submitText}</button>
        <b role="status">{result && `Bạn đúng ${result.score}/${questions.length} câu.`}</b>
        {result && celebrateAt !== undefined && result.score / questions.length >= celebrateAt && <LessonCelebration mascot />}
      </div>
    </form>
  );
}
