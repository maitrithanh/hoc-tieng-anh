"use client";

import { useEffect, useRef, useState } from "react";
import { choose, createDraft, goTo, parseDraft, toggleMark, unansweredCount, type Draft } from "@/lib/exam-draft";
import { levelLabel } from "@/lib/languages";
import { useProgressActions } from "@/lib/store";
import { placementResult } from "@/lib/text";
import type { QuizResult } from "@/lib/types";
import { useCourse } from "../CourseContext";
import { startQuiz, submitQuiz } from "../Quiz";

export type ExamProps = { id: string; levels: string[]; count: number };

const loadDraft = (key: string) => {
  try {
    return parseDraft(sessionStorage.getItem(key));
  } catch {
    return undefined; // Chế độ riêng tư có thể chặn đọc nháp.
  }
};

function saveDraft(key: string, draft: Draft | undefined) {
  try {
    if (draft) sessionStorage.setItem(key, JSON.stringify(draft));
    else sessionStorage.removeItem(key);
  } catch {
    // Bài đang mở vẫn dùng được khi trình duyệt chặn lưu nháp.
  }
}

const errorMessage = (cause: unknown, fallback: string) => (cause instanceof Error ? cause.message : fallback);
const bringToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

/** Toàn bộ trạng thái và thao tác của một lượt thi; giao diện chỉ việc hiển thị. */
export function useExamRun({ id, levels, storageKey }: ExamProps & { storageKey: string }) {
  const { code } = useCourse();
  const { update, studied } = useProgressActions();
  const placement = id === "xep-lop";
  const [draft, setDraft] = useState(() => loadDraft(storageKey));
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

  useEffect(() => saveDraft(storageKey, result ? undefined : draft), [storageKey, draft, result]);

  useEffect(() => {
    if (!attempt || current === undefined || result) return;
    questionHeading.current?.focus({ preventScroll: true });
    questionHeading.current?.scrollIntoView({ block: "nearest" });
  }, [attempt, current, result]);

  async function start() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const prepared = await startQuiz(code, placement ? { kind: "placement" } : { kind: "exam", level: id });
      setDraft(createDraft(prepared, prepared.seconds ?? (placement ? 12 : 15) * 60));
      bringToTop();
    } catch (cause) {
      setError(errorMessage(cause, "Chưa tạo được bài thi."));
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
      if (placement) {
        update(() => ({ placed: placementResult(graded.marks, levels).start, placementPromptDismissed: true }));
      } else {
        const percent = Math.round(graded.score / graded.marks.length * 100);
        update((p) => ({ tests: { ...p.tests, [id]: Math.max(percent, p.tests[id] ?? 0) } }));
      }
      setResult(graded);
      bringToTop();
    } catch (cause) {
      setError(errorMessage(cause, "Chưa nộp được bài thi."));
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

  const edit = (change: (draft: Draft) => Draft) => setDraft((previous) => previous && change(previous));

  return {
    placement,
    title: placement ? "Đánh giá trình độ tiếng Anh" : `Thi cuối cấp độ ${levelLabel(id)}`,
    minutes: placement ? 12 : 15,
    draft, result, busy, expired, error,
    unanswered: draft ? unansweredCount(draft) : 0,
    refs: { picker, confirm, questionHeading },
    start, submit, retry,
    expire: () => { setExpired(true); void submit(); },
    goTo(target: number) {
      picker.current?.close();
      edit((d) => goTo(d, target));
    },
    choose: (answer: string) => edit((d) => choose(d, answer)),
    mark: () => edit(toggleMark),
    requestSubmit() {
      picker.current?.close();
      if (expired) void submit();
      else confirm.current?.showModal();
    },
  };
}
