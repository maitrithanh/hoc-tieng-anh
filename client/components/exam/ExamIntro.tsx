import { ArrowRightIcon, Clock3Icon, ListChecksIcon } from "lucide-react";
import Mascot from "@/components/Mascot";
import ExamBadge from "./ExamBadge";

export default function ExamIntro({ title, minutes, count, levels, busy, error, onStart }: {
  title: string;
  minutes: number;
  count: number;
  levels?: string[];
  busy: boolean;
  error: string;
  onStart: () => void;
}) {
  return (
    <>
      <section className="exam-intro">
        <div className="exam-intro-copy">
          <h1>{title}</h1>
          <p>{levels ? "Kiểm tra nhanh để tìm cấp độ phù hợp và bắt đầu lộ trình của bạn." : "Ôn lại những gì đã học và xem lời giải sau khi nộp bài."}</p>
          <div className="exam-facts">
            <span><ListChecksIcon size={17} aria-hidden="true" />{count} câu</span>
            <span><Clock3Icon size={17} aria-hidden="true" />{minutes} phút</span>
          </div>
          <button className="btn" type="button" disabled={busy} onClick={onStart}>{busy ? "Đang tạo đề…" : "Bắt đầu làm bài"}<ArrowRightIcon size={18} aria-hidden="true" /></button>
          {error && <p className="bad" role="alert">{error}</p>}
        </div>
        <Mascot pose="exam" className="exam-intro-art" eager />
      </section>
      <div className="exam-intro-guide">
        <section className="card">
          <h2>Trước khi bắt đầu</h2>
          <ul>
            <li>Bạn có thể đổi câu, sửa đáp án và đánh dấu câu cần xem lại.</li>
            <li>Khi màn hình thi đang mở, bài tự nộp lúc hết giờ. Lời giải hiển thị sau khi chấm.</li>
            {levels ? <li>Kết quả là đánh giá tham khảo để chọn lộ trình học.</li> : <li>Trả lời đúng từ 70% để đạt.</li>}
          </ul>
        </section>
        {levels && (
          <section className="card">
            <h2>Huy hiệu trình độ</h2>
            <ul className="exam-badge-strip" role="list">
              {levels.map((level) => <li key={level}><ExamBadge level={level} size={68} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
