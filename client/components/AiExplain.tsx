"use client";

import * as m from "motion/react-m";
import { useState } from "react";
import PaperIcon from "@/components/PaperIcon";
import { useCourse } from "@/components/CourseContext";
import { apiPost } from "@/lib/account";
import { useAccount } from "@/lib/use-account";
import { reveal } from "@/lib/motion";
import "@/app/ai-explain.css";

export type AiContext = { question: string; options?: string[]; right?: string; picked?: string; why?: string | null };

/**
 * "Hỏi AI" cho một câu trong bài. Server trả lại câu trả lời đã lưu nếu người học khác từng hỏi cùng ngữ cảnh,
 * nên lần hỏi lặp lại nhanh và không tốn lượt gọi Gemini. Khách cần đăng nhập vì lượt hỏi tính theo tài khoản.
 */
export default function AiExplain({ context }: { context: AiContext }) {
  const { code } = useCourse();
  const { account } = useAccount();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  async function ask() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await apiPost<{ answer: string }>("/api/ai/explain", {
        language: code,
        question: question.trim() || undefined,
        context: { ...context, why: context.why || undefined },
      });
      setAnswer(result.answer);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "AI chưa trả lời được.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ai-explain">
      <button type="button" className="btn ghost ai-explain-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <PaperIcon name="help" size={16} /> Hỏi AI về câu này
      </button>
      {open && (
        <m.div className="ai-explain-panel" {...reveal(0)}>
          {account === null ? (
            <p>Hãy đăng nhập (menu Tài khoản ở góc trên) để hỏi AI. Lượt hỏi được tính theo tài khoản.</p>
          ) : (
            <>
              <label htmlFor="ai-question">Bạn muốn hỏi gì? <small>(để trống để AI giải thích vì sao đáp án đúng)</small></label>
              <textarea id="ai-question" rows={2} maxLength={300} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ví dụ: Khi nào dùng am, is, are?" />
              <button type="button" className="btn" disabled={busy || account === undefined} onClick={ask}>{busy ? "AI đang trả lời…" : "Gửi câu hỏi"}</button>
              {error && <p className="bad" role="alert">{error}</p>}
              {answer && <p className="ai-explain-answer" role="status">{answer}</p>}
            </>
          )}
        </m.div>
      )}
    </div>
  );
}
