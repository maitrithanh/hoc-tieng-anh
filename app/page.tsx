import Image from "next/image";
import Link from "next/link";
import LandingFeedback from "@/components/LandingFeedback";
import LevelCards from "@/components/LevelCards";
import Quiz from "@/components/Quiz";
import StudyIcon from "@/components/StudyIcon";
import StudyToday from "@/components/StudyToday";
import { LEVELS, allWords, lessonKey } from "@/data";
import { levelSummaries } from "@/lib/summaries";
import "./home.css";

const PRACTICE = [
  ["vocab", "Lật thẻ nhớ từ", "Nghe phát âm, lật nghĩa và đánh dấu từ đã thuộc.", "Mở flashcard", "/tu-vung/the"],
  ["listen", "Nghe từng câu", "Nghe hội thoại và luyện chép chính tả theo câu.", "Luyện nghe", "/bai/a1/1/listen"],
  ["test", "Thử sức với đề", "Thi xếp lớp 24 câu hoặc chọn bài thi cuối cấp.", "Xem bài thi", "/bai-thi"],
] as const;

const FAQ = [
  ["Tôi mất gốc thì bắt đầu từ đâu?", "Vào A1, học lần lượt từ bài 1. Mỗi ngày một bài là đủ."],
  ["Tiến độ được lưu ở đâu?", "Trong trình duyệt trên máy bạn. Xoá dữ liệu trình duyệt hoặc đổi máy thì tiến độ không đi theo."],
  ["Luyện nói cần gì?", "Micro và trình duyệt hỗ trợ nhận giọng nói, ví dụ Chrome hoặc Edge."],
];

export default function Home() {
  const levels = LEVELS.map(({ id, lessons }) => ({ id, lessons: lessons.map(({ t }, i) => ({ key: lessonKey(id, i), title: t })) }));

  return (
    <div className="wrap home">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-range">Lộ trình tiếng Anh A1–C2</p>
          <h1>Học tiếng Anh,<br /><span>vững từng bước.</span></h1>
          <p className="hero-description">Luyện nghe, nói, đọc và viết qua từng bài học, với giải thích bằng tiếng Việt.</p>
          <div className="row">
            <Link className="btn" href="#hoc-hom-nay">Học hôm nay <span aria-hidden="true">↓</span></Link>
            <Link className="btn ghost" href="/bai-thi/xep-lop">Thi xếp lớp</Link>
          </div>
        </div>
        <div className="hero-visual">
          <Image className="hero-art" src="/art/journey.webp" width={864} height={576} alt="" loading="eager" fetchPriority="high" unoptimized />
        </div>
      </div>
      <StudyToday levels={levels} words={allWords()} />
      <section aria-labelledby="practice-title">
        <h2 id="practice-title">Chọn cách bạn muốn luyện</h2>
        <div className="grid quick-practice">
          {PRACTICE.map(([icon, title, text, action, href]) => (
            <Link className="card practice-card" data-tone={icon} href={href} key={href}>
              <div className="practice-copy"><h3>{title}</h3><p>{text}</p></div>
              <StudyIcon name={icon} size={100} />
              <span className="practice-action">{action} <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-levels">
        <div className="home-section-heading">
          <h2>Lộ trình A1–C2</h2>
          <Link href="/lo-trinh">Xem tất cả bài học <span aria-hidden="true">↗</span></Link>
        </div>
        <LevelCards levels={levelSummaries()} />
      </section>
      <section>
        <h2>Thử một câu</h2>
        <Quiz
          submitText="Xem lời giải"
          questions={[["She ___ to school every day.", "goes|go|going|gone", "Chủ ngữ “she” + thói quen hằng ngày → hiện tại đơn, động từ thêm -es."]]}
        />
      </section>
      <div className="landing-end">
        <section className="home-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Câu hỏi thường gặp</h2>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}<span aria-hidden="true">+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <LandingFeedback />
      </div>
    </div>
  );
}
