import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import PaperIcon from "@/components/PaperIcon";
import { coursePath, levelLabel } from "@/lib/languages";
import { getLessonArt } from "@/lib/lesson-art";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonStudy from "@/components/lesson/LessonStudy";
import LessonScene from "@/components/lesson/LessonScene";
import LessonFlow from "@/components/lesson/LessonFlow";
import LessonResult from "@/components/lesson/LessonResult";
import Mascot, { type MascotPose } from "@/components/Mascot";
import { lessonKey } from "@/lib/course-content";
import { STEPS, type StepKey } from "@/lib/lesson-flow";
import "@/app/lessons.css";

type Tab = StepKey;
type Props = PageProps<"/hoc/[language]/bai/[level]/[lesson]/[[...tab]]">;

const TAB_MASCOTS: Record<Tab, MascotPose> = {
  grammar: "reading",
  vocab: "reading",
  listen: "listening",
  speak: "listening",
  read: "reading",
  write: "reading",
  test: "exam",
  result: "celebrating",
};

async function load(params: Props["params"]) {
  const { language, level: id, lesson: number, tab: segments } = await params;
  const course = requireLanguage(language);
  if (segments && segments.length !== 1) notFound();
  const level = (await getCourseOutline(course.code)).find((entry) => entry.id === id);
  const index = level?.lessons.findIndex((lesson) => String(lesson.id) === number) ?? -1;
  const lesson = level?.lessons[index];
  const t = STEPS.findIndex(({ key }) => key === (segments?.[0] ?? "grammar"));
  if (!level || !lesson || t < 0) notFound();
  return { course, level, lesson, index, t };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level, lesson, t } = await load(params);
  const label = t === 0 && lesson.practice ? "Thực hành" : STEPS[t].label;
  return { title: `${lesson.t} – ${label} (${levelLabel(level.id)})` };
}

export default async function LessonPage({ params }: Props) {
  const { course, level, lesson, index, t } = await load(params);
  const base = coursePath(course.code, `/bai/${level.id}/${lesson.id}`);
  const nextLesson = level.lessons[index + 1];
  const step = STEPS[t];
  const hrefOf = (key: StepKey) => (key === "grammar" ? base : `${base}/${key}`);
  const hrefs = Object.fromEntries(STEPS.map(({ key }) => [key, hrefOf(key)])) as Record<StepKey, string>;
  const art = getLessonArt(course.code, level.id, lesson.id);
  const pose = TAB_MASCOTS[step.key];
  const following = STEPS[t + 1];
  const next = nextLesson
    ? { href: coursePath(course.code, `/bai/${level.id}/${nextLesson.id}`), label: "Bài tiếp theo" }
    : { href: coursePath(course.code, `/bai-thi/${level.id}`), label: "Thi cuối cấp độ" };

  return (
    <div className="wrap">
      <header className="lesson-heading" data-illustrated={art ? true : undefined} data-compact={t > 0 ? true : undefined}>
        <div className="lesson-heading-copy">
          <p className="crumb"><Link href={coursePath(course.code, `/cap-do/${level.id}`)}>{levelLabel(level.id)}</Link> › Bài {index + 1}</p>
          <h1>{lesson.t}</h1>
        </div>
        {art ? <LessonScene key={art} src={art} pose={pose} /> : <Mascot pose={pose} />}
      </header>
      <LessonFlow id={lessonKey(level.id, lesson.id)} current={step.key} hrefs={hrefs} labels={lesson.practice ? { grammar: "Thực hành" } : undefined} />
      {step.key === "result"
        ? <LessonResult id={lessonKey(level.id, lesson.id)} title={lesson.t} next={next} testHref={hrefs.test} reviewHref={hrefs.grammar} />
        : (
          <>
            {/* key: đổi bài hoặc bước thì làm mới trạng thái câu trả lời */}
            <LessonStudy key={base} tab={step.key} course={course.code} level={level.id} number={lesson.id} locale={course.locale} />
            <div className="flow-actions lesson-next">
              {t > 0 && <Link className="btn ghost" href={hrefOf(STEPS[t - 1].key)}><PaperIcon name="arrow-left" /> Quay lại</Link>}
              <Link className="btn" href={hrefOf(following.key)}>{step.key === "test" ? "Xem kết quả" : `Tiếp: ${following.label}`} <PaperIcon name="arrow-right" /></Link>
            </div>
          </>
        )}
    </div>
  );
}
