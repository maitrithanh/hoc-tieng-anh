"use client";

import * as m from "motion/react-m";
import { starPick } from "@/lib/motion";
import Image from "next/image";
import { useState, type SubmitEvent } from "react";
import { useHydrated } from "@/lib/store";
import StudyIcon from "./StudyIcon";
import { Textarea } from "./ui/textarea";

const STORAGE_KEY = "lentrinh-feedback";
const RATINGS = [1, 2, 3, 4, 5];
const MAX_COMMENT = 500;

type Feedback = { rating: number; comment: string };

function readFeedback(): Feedback {
  try {
    const saved: Partial<Feedback> | null = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (typeof saved?.rating === "number" && RATINGS.includes(saved.rating) && typeof saved.comment === "string") {
      return { rating: saved.rating, comment: saved.comment.slice(0, MAX_COMMENT) };
    }
  } catch {
    // Trình duyệt có thể chặn truy cập bộ nhớ.
  }
  return { rating: 0, comment: "" };
}

function FeedbackForm() {
  const [feedback, setFeedback] = useState(readFeedback);
  const [status, setStatus] = useState("");

  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...feedback, comment: feedback.comment.trim() }));
      setStatus("Đã lưu góp ý trong trình duyệt này.");
    } catch {
      setStatus("Trình duyệt chưa lưu được. Bạn vẫn có thể sao chép nội dung.");
    }
  }

  async function copy() {
    try {
      const comment = feedback.comment.trim();
      await navigator.clipboard.writeText(`Góp ý cho LênTrình · ${feedback.rating}/5 sao${comment ? `\n${comment}` : ""}`);
      setStatus("Đã sao chép góp ý để bạn chia sẻ.");
    } catch {
      setStatus("Chưa thể sao chép tự động. Bạn có thể chọn và sao chép trong ô góp ý.");
    }
  }

  return (
    <form className="feedback-form" onSubmit={save}>
      <fieldset>
        <legend className="sr-only">Số sao đánh giá</legend>
        <div className="feedback-stars">
          {RATINGS.map((score) => (
            <label key={score} data-filled={score <= feedback.rating}>
              <input className="sr-only" type="radio" name="rating" value={score} required checked={score === feedback.rating} onChange={() => {
                setFeedback({ ...feedback, rating: score });
                setStatus("");
              }} />
              <MotionImage src="/icons/feedback-star.webp" alt="" width={40} height={40} unoptimized {...(score === feedback.rating ? starPick : {})} />
              <span className="sr-only">{score} sao</span>
            </label>
          ))}
        </div>
        <p className="feedback-rating">{feedback.rating ? `${feedback.rating}/5 sao` : "Chọn từ 1 đến 5 sao"}</p>
      </fieldset>
      <label className="feedback-comment" htmlFor="landing-comment">Nhận xét <span>Không bắt buộc</span></label>
      <Textarea id="landing-comment" rows={3} maxLength={MAX_COMMENT} placeholder="Điều bạn thích hoặc muốn cải thiện…" value={feedback.comment} onChange={(event) => {
        setFeedback({ ...feedback, comment: event.target.value });
        setStatus("");
      }} />
      <div className="feedback-actions">
        <button className="btn" type="submit">Lưu góp ý</button>
        <button className="btn ghost" type="button" disabled={!feedback.rating} onClick={copy}>Sao chép</button>
      </div>
      <p className="feedback-status" role="status">{status}</p>
    </form>
  );
}

const MotionImage = m.create(Image);

export default function LandingFeedback() {
  const hydrated = useHydrated();

  return (
    <section className="card feedback-panel" id="gop-y" aria-labelledby="feedback-title">
      <div className="feedback-heading">
        <div>
          <h2 id="feedback-title">Đánh giá LênTrình</h2>
          <p>Góp ý lưu trên thiết bị này. Bạn có thể sao chép để chia sẻ.</p>
        </div>
        <StudyIcon name="write" size={68} />
      </div>
      {hydrated && <FeedbackForm />}
    </section>
  );
}
