"use client";

import { useState, type SubmitEvent } from "react";
import { apiPost } from "@/lib/account";
import { useHydrated } from "@/lib/store";
import StudyIcon from "./StudyIcon";
import { Textarea } from "./ui/textarea";

const MAX_COMMENT = 500;

function FeedbackForm() {
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    try {
      const from = document.referrer.startsWith(location.origin) ? new URL(document.referrer).pathname : null;
      await apiPost("/api/feedback", { comment: comment.trim(), page: from });
      setComment("");
      setStatus("Cảm ơn bạn! Góp ý đã được gửi tới đội ngũ LênTrình.");
    } catch {
      setStatus("Chưa gửi được góp ý. Bạn thử lại sau ít phút nhé.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="feedback-form" onSubmit={send}>
      <label className="feedback-comment" htmlFor="landing-comment">Nội dung góp ý</label>
      <Textarea id="landing-comment" rows={5} required minLength={3} maxLength={MAX_COMMENT} placeholder="Bạn thấy lỗi, muốn thêm tính năng hay có ý kiến gì? Cứ viết ở đây…" value={comment} onChange={(event) => {
        setComment(event.target.value);
        setStatus("");
      }} />
      <div className="feedback-actions">
        <button className="btn" type="submit" disabled={comment.trim().length < 3 || sending}>{sending ? "Đang gửi…" : "Gửi góp ý"}</button>
      </div>
      <p className="feedback-status" role="status">{status}</p>
    </form>
  );
}

export default function LandingFeedback() {
  const hydrated = useHydrated();

  return (
    <section className="card feedback-panel" id="gop-y" aria-labelledby="feedback-title">
      <div className="feedback-heading">
        <div>
          <h2 id="feedback-title">Góp ý cho LênTrình</h2>
          <p>Báo lỗi, đề xuất tính năng hay bất cứ điều gì bạn muốn nói. Mọi góp ý đều được đọc.</p>
        </div>
        <StudyIcon name="write" size={68} />
      </div>
      {hydrated && <FeedbackForm />}
    </section>
  );
}
