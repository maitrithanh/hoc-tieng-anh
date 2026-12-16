import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import PaperIcon from "@/components/PaperIcon";
import { coursePath, languageNameInSentence } from "@/lib/languages";
import Link from "next/link";
import LevelCards from "@/components/LevelCards";
import HomeHero from "@/components/HomeHero";
import PracticeCard from "@/components/PracticeCard";
import StudyToday from "@/components/StudyToday";
import OnboardingGate from "@/components/onboarding/OnboardingGate";
import { lessonKey, levelSummaries } from "@/lib/course-content";
import "../../home.css";

const PRACTICE = [
  ["vocab", "reading", "Lật thẻ nhớ từ", "Nghe phát âm, lật nghĩa và đánh dấu từ đã thuộc.", "Mở flashcard", "/tu-vung/the"],
  ["listen", "listening", "Nghe từng câu", "Nghe hội thoại và luyện chép chính tả theo câu.", "Luyện nghe", null],
  ["test", "exam", "Thử sức với đề", "Thử sức với các câu hỏi trong lộ trình của bạn.", "Xem bài thi", "/bai-thi"],
] as const;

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
      <OnboardingGate />
      <HomeHero levels={levels} eyebrow={`${language.theme} · ${language.range}`} languageName={languageNameInSentence(language.name)} />
      <StudyToday levels={levels} />
      <section aria-labelledby="practice-title">
        <div className="home-section-heading">
          <h2 id="practice-title">Chọn cách bạn muốn luyện</h2>
          {language.code === "en" && <Link href={href("/ipa")}>Luyện IPA <PaperIcon name="arrow-up-right" size={15} /></Link>}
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
          <Link href={href("/lo-trinh")}>Xem tất cả bài học <PaperIcon name="arrow-up-right" size={15} /></Link>
        </div>
        <LevelCards levels={levelSummaries(course)} />
      </section>
    </div>
  );
}
