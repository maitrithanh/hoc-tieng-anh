import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import { getLessonArt } from "@/lib/lesson-art";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonStudy from "@/components/lesson/LessonStudy";
import LessonScene from "@/components/lesson/LessonScene";
import LessonTabs from "@/components/lesson/LessonTabs";
import Mascot, { type MascotPose } from "@/components/Mascot";
import StudyIcon from "@/components/StudyIcon";
import "@/app/lessons.css";

const TABS = [
  ["grammar", "Ngữ pháp"], ["vocab", "Từ vựng"], ["listen", "Nghe"], ["speak", "Nói"],
  ["read", "Đọc"], ["write", "Viết"], ["test", "Bài kiểm tra"],
] as const;
type Tab = (typeof TABS)[number][0];
type Props = PageProps<"/hoc/[language]/bai/[level]/[lesson]/[[...tab]]">;

const TAB_MASCOTS: Record<Tab, MascotPose> = {
  grammar: "reading",
  vocab: "reading",
  listen: "listening",
  speak: "listening",
  read: "reading",
  write: "reading",
  test: "exam",
};

async function load(params: Props["params"]) {
  const { language, level: id, lesson: number, tab: segments } = await params;
  const course = requireLanguage(language);
  if (segments && segments.length !== 1) notFound();
  const level = (await getCourseOutline(course.code)).find((entry) => entry.id === id);
  const index = level?.lessons.findIndex((lesson) => String(lesson.id) === number) ?? -1;
  const lesson = level?.lessons[index];
  const t = TABS.findIndex(([k]) => k === (segments?.[0] ?? "grammar"));
  if (!level || !lesson || t < 0) notFound();
  return { course, level, lesson, index, t };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level, lesson, t } = await load(params);
  const label = t === 0 && lesson.practice ? "Thực hành" : TABS[t][1];
  return { title: `${lesson.t} – ${label} (${levelLabel(level.id)})` };
}

export default async function LessonPage({ params }: Props) {
  const { course, level, lesson, index, t } = await load(params);
  const base = coursePath(course.code, `/bai/${level.id}/${lesson.id}`);
  const nextLesson = level.lessons[index + 1];
  const href = (i: number) => (i ? `${base}/${TABS[i][0]}` : base);
  const art = getLessonArt(course.code, level.id, lesson.id);
  const pose = TAB_MASCOTS[TABS[t][0]];

  return (
    <div className="wrap">
      <header className="lesson-heading" data-illustrated={art ? true : undefined} data-compact={t > 0 ? true : undefined}>
        <div className="lesson-heading-copy">
          <p className="crumb"><Link href={coursePath(course.code, `/cap-do/${level.id}`)}>{levelLabel(level.id)}</Link> › Bài {index + 1}</p>
          <h1>{lesson.t}</h1>
        </div>
        {art ? <LessonScene key={art} src={art} pose={pose} /> : <Mascot pose={pose} />}
      </header>
      <LessonTabs>
        {TABS.map(([k, label], i) => (
          <Link key={k} href={href(i)} scroll={false} aria-current={i === t ? "page" : undefined}>
            <StudyIcon name={k} size={28} />
            {k === "grammar" && lesson.practice ? "Thực hành" : label}
          </Link>
        ))}
      </LessonTabs>
      {/* key: đổi bài hoặc tab thì làm mới trạng thái câu trả lời */}
      <LessonStudy key={base} tab={TABS[t][0]} course={course.code} level={level.id} number={lesson.id} locale={course.locale} />
      <div className="row lesson-next">
        {t < TABS.length - 1 ? (
          <Link className="btn" href={href(t + 1)}>Tiếp: {TABS[t + 1][1]} →</Link>
        ) : nextLesson ? (
          <Link className="btn" href={coursePath(course.code, `/bai/${level.id}/${nextLesson.id}`)}>Bài tiếp theo →</Link>
        ) : (
          <Link className="btn" href={coursePath(course.code, `/bai-thi/${level.id}`)}>Thi cuối cấp độ →</Link>
        )}
      </div>
    </div>
  );
}
