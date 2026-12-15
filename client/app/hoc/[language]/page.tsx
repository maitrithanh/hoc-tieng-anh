import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath, languageNameInSentence } from "@/lib/languages";
import Link from "next/link";
import LandingFeedback from "@/components/LandingFeedback";
import LevelCards from "@/components/LevelCards";
import Mascot from "@/components/Mascot";
import PracticeCard from "@/components/PracticeCard";
import Quiz from "@/components/Quiz";
import StudyToday from "@/components/StudyToday";
import { lessonKey, levelSummaries } from "@/lib/course-content";
import "../../home.css";

const PRACTICE = [
  ["vocab", "reading", "Lật thẻ nhớ từ", "Nghe phát âm, lật nghĩa và đánh dấu từ đã thuộc.", "Mở flashcard", "/tu-vung/the"],
  ["listen", "listening", "Nghe từng câu", "Nghe hội thoại và luyện chép chính tả theo câu.", "Luyện nghe", null],
  ["test", "exam", "Thử sức với đề", "Thử sức với các câu hỏi trong lộ trình của bạn.", "Xem bài thi", "/bai-thi"],
] as const;

const FAQ = [
  ["Tôi mất gốc thì bắt đầu từ đâu?", "Bắt đầu từ bài đầu tiên trong lộ trình. Mỗi ngày một bài là đủ."],
  ["Tiến độ được lưu ở đâu?", "Trong trình duyệt trên máy bạn. Xoá dữ liệu trình duyệt hoặc đổi máy thì tiến độ không đi theo."],
  ["Luyện nói cần gì?", "Micro và trình duyệt hỗ trợ nhận giọng nói, ví dụ Chrome hoặc Edge."],
];

export default async function Home({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const course = await getCourseOutline(language.code);
  const href = (path: string) => coursePath(language.code, path);
  const firstLevel = course[0];
  const firstLesson = firstLevel?.lessons[0];
  const levels = course.map(({ id, lessons }) => ({
    id, lessons: lessons.map((lesson) => ({ id: lesson.id, key: lessonKey(id, lesson.id), title: lesson.t })),
  }));

  return (
    <div className="wrap home">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-range">{language.theme} · {language.range}</p>
          <h1>Học {languageNameInSentence(language.name)},<br /><span>vững từng bước.</span></h1>
          <p className="hero-description">Luyện nghe, nói, đọc và viết qua từng bài học, với giải thích bằng tiếng Việt.</p>
          <div className="row button-row">
            <Link className="btn" href="#hoc-hom-nay">Học hôm nay <span aria-hidden="true">↓</span></Link>
            <Link className="btn ghost" href={href(language.placement ? "/bai-thi/xep-lop" : "/lo-trinh")}>{language.placement ? "Thi xếp lớp" : "Xem lộ trình"}</Link>
          </div>
        </div>
        <div className="hero-visual">
          <Mascot className="hero-art" pose="journey" eager />
        </div>
      </div>
      <StudyToday levels={levels} />
      <section aria-labelledby="practice-title">
        <div className="home-section-heading">
          <h2 id="practice-title">Chọn cách bạn muốn luyện</h2>
          {language.code === "en" && <Link href={href("/ipa")}>Luyện IPA <span aria-hidden="true">↗</span></Link>}
        </div>
        <div className="grid quick-practice">
          {PRACTICE.map(([tone, pose, title, text, action, path]) => (
            <PracticeCard key={tone} tone={tone} pose={pose} title={title} text={text} action={action} href={href(path ?? (firstLesson ? `/bai/${firstLevel.id}/${firstLesson.id}/listen` : "/lo-trinh"))} />
          ))}
        </div>
      </section>
      <section className="home-levels">
        <div className="home-section-heading">
          <h2>Lộ trình {language.range}</h2>
          <Link href={href("/lo-trinh")}>Xem tất cả bài học <span aria-hidden="true">↗</span></Link>
        </div>
        <LevelCards levels={levelSummaries(course)} />
      </section>
      {firstLesson && (
        <section>
          <h2>Thử một câu</h2>
          <Quiz submitText="Xem lời giải" spec={{ kind: "sample", level: firstLevel.id, lesson: firstLesson.id }} />
        </section>
      )}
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
