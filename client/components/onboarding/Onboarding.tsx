"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCourse } from "@/components/CourseContext";
import { useAccount } from "@/lib/use-account";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import Lottie from "@/components/Lottie";
import FlowStages from "@/components/flow/FlowStages";
import Mascot from "@/components/Mascot";
import PaperIcon from "@/components/PaperIcon";
import StudyIcon, { type StudyIconName } from "@/components/StudyIcon";
import { coursePath, languageNameInSentence, levelLabel } from "@/lib/languages";
import { stepIn } from "@/lib/motion";
import { MINUTES, WEEKLY_DAYS, recommendLevel, type Survey } from "@/lib/onboarding";
import { useProgressActions } from "@/lib/store";

type Level = { id: string; name: string; first: { id: number; title: string } | null };
type Choice<T> = { value: T; title: string; hint: string; icon: StudyIconName };

const EXPERIENCE: Choice<Survey["experience"]>[] = [
  { value: "never", title: "Chưa biết gì", hint: "Mới bắt đầu, chưa học bao giờ", icon: "roadmap" },
  { value: "few", title: "Biết vài từ", hint: "Chào hỏi và một ít từ rời rạc", icon: "vocab" },
  { value: "basic", title: "Giao tiếp cơ bản", hint: "Hỏi đáp, kể chuyện đơn giản", icon: "speak" },
  { value: "fluent", title: "Khá tự tin", hint: "Đọc, viết, trò chuyện khá thoải mái", icon: "goal-trophy" },
];
const GOAL: Choice<Survey["goals"][number]>[] = [
  { value: "travel", title: "Đi du lịch", hint: "Hỏi đường, gọi món, giao tiếp nhanh", icon: "listen" },
  { value: "work", title: "Công việc", hint: "Email, họp hành, trao đổi chuyên môn", icon: "write" },
  { value: "exam", title: "Thi cử", hint: "Ôn chắc ngữ pháp và từ vựng", icon: "test" },
  { value: "fun", title: "Cho vui", hint: "Học nhẹ nhàng theo sở thích", icon: "read" },
];
const TIME: Choice<Survey["minutes"]>[] = MINUTES.map((value, i) => ({
  value, title: `${value} phút`, hint: `${["Nhẹ nhàng", "Đều đặn", "Tập trung", "Chuyên sâu"][i]} · ${WEEKLY_DAYS[value]} ngày/tuần`, icon: "progress",
}));

const STAGES = ["Khảo sát", "Trình độ", "Kế hoạch"];
// 0-2: ba câu khảo sát, 3: trình độ đề xuất, 4: xác nhận kế hoạch.
const stageOf = (screen: number) => Math.max(screen - 2, 0);

function Choices<T extends string | number>({ label, items, value, onPick }: { label: string; items: Choice<T>[]; value?: T | T[]; onPick: (value: T) => void }) {
  const multi = Array.isArray(value);
  const checked = (item: T) => multi ? value.includes(item) : value === item;
  return (
    <div className="onb-choices" role={multi ? "group" : "radiogroup"} aria-label={label}>
      {items.map((item) => (
        <button key={item.value} type="button" role={multi ? "checkbox" : "radio"} aria-checked={checked(item.value)} className="onb-choice" onClick={() => onPick(item.value)}>
          <StudyIcon name={item.icon} size={56} />
          <span><strong>{item.title}</strong><small>{item.hint}</small></span>
        </button>
      ))}
    </div>
  );
}

/** Huy hiệu cấp độ; cấp không có huy hiệu thì dùng mascot. */
function LevelHero({ id, pose }: { id: string; pose: "journey" | "celebrating" }) {
  return (
    <div className="onb-mascot onb-hero">
      {hasLevelBadge(id) ? <ExamBadge level={id} size={256} /> : <Mascot pose={pose} />}
      <Lottie src="/lottie/sparkle.json" loop className="onb-fx-sparkle" />
    </div>
  );
}

function PlanHero({ id }: { id: string }) {
  return (
    <div className="onb-hero" aria-hidden="true">
      {hasLevelBadge(id) ? (
        <div className="onb-badge-illustration">
          <ExamBadge level={id} size={192} />
          <Image src="/art/onboarding-swallow.webp" width={512} height={512} alt="" unoptimized />
        </div>
      ) : <Image src="/art/onboarding-plan.webp" width={512} height={512} alt="" unoptimized />}
      <Lottie src="/lottie/sparkle.json" loop className="onb-fx-sparkle" />
    </div>
  );
}

export default function Onboarding({ levels }: { levels: Level[] }) {
  const course = useCourse();
  const router = useRouter();
  const { update, flush } = useProgressActions();
  const { account } = useAccount();
  const [screen, setScreen] = useState(0);
  const [answers, setAnswers] = useState<Partial<Survey>>({});
  const [start, setStart] = useState<Level>();
  const ids = levels.map((level) => level.id);
  const lowest = levels[0];
  const recommended = levels.find((level) => level.id === (answers.experience ? recommendLevel(answers.experience, ids) : lowest?.id)) ?? lowest;
  const language = languageNameInSentence(course.name);
  const href = (path: string) => coursePath(course.code, path);
  const answer = (change: Partial<Survey>) => {
    setAnswers((previous) => ({ ...previous, ...change }));
    setScreen((current) => current + 1);
  };

  /** Lưu khảo sát và cấp bắt đầu; goal tuần chỉ đặt khi người học chưa tự đặt. */
  function save(level: Level, survey: Survey | null) {
    update((p) => ({
      onboarded: true, placed: level.id, placementPromptDismissed: true, goalPromptDismissed: survey ? true : p.goalPromptDismissed,
      ...(survey ? { survey, weeklyGoal: p.weeklyGoal ?? WEEKLY_DAYS[survey.minutes] } : {}),
    }));
    flush(); // thông tin bắt buộc phải lưu: lên máy chủ ngay khi đã đăng nhập
  }
  const survey = (): Survey | null => answers.experience && answers.goals?.length && answers.minutes ? answers as Survey : null;

  if (!lowest) return null;
  const chosen = start ?? recommended;
  const canExam = course.placement && levels.length > 1;
  const examFirst = recommended !== lowest; // đã tự nhận khá hơn người mới thì khuyến khích thi để xác nhận
  const begin = (level: Level) => { setStart(level); save(level, survey()); setScreen(4); };
  const examButton = (
    <button type="button" className={examFirst ? "btn" : "btn ghost"} onClick={() => {
      save(recommended, survey());
      router.push(href("/bai-thi/xep-lop"));
    }}>Làm bài xếp lớp (≈12 phút) để chính xác hơn <PaperIcon name="arrow-right" /></button>
  );
  const goals = GOAL.filter((item) => answers.goals?.includes(item.value)).map((item) => item.title).join(", ");
  const level = (item: Level) => `${levelLabel(item.id)} · ${item.name}`;

  return (
    <section className="onb" aria-labelledby="onb-title">
      <header className="onb-head">
        <p className="onb-eyebrow">Học {language} · bước đầu tiên</p>
        <h1 id="onb-title">{screen === 3 ? "Điểm bắt đầu của bạn" : screen === 4 ? "Kế hoạch của bạn đã sẵn sàng" : `Để mình chọn đúng cấp cho bạn`}</h1>
      </header>
      <FlowStages label="Các bước làm quen" current={stageOf(screen)}
        stages={STAGES.map((label, i) => ({ key: label, label, onSelect: i < stageOf(screen) ? () => setScreen(i === 0 ? 0 : 3) : undefined }))} />

      <div className="card onb-card">
        <m.div key={screen} {...stepIn}>
          {screen < 3 && <p className="flow-count">Câu {screen + 1}/3</p>}
          {screen === 0 && <>
            <h2>Bạn đã biết {language} đến đâu?</h2>
            <Choices label="Trình độ hiện tại" items={EXPERIENCE} value={answers.experience} onPick={(experience) => answer({ experience })} />
          </>}
          {screen === 1 && <>
            <h2>Bạn học {language} để làm gì? <small className="onb-multi">Chọn được nhiều</small></h2>
            <Choices label="Mục tiêu học (chọn được nhiều)" items={GOAL} value={answers.goals ?? []}
              onPick={(goal) => setAnswers((p) => ({ ...p, goals: p.goals?.includes(goal) ? p.goals.filter((g) => g !== goal) : [...(p.goals ?? []), goal] }))} />
          </>}
          {screen === 2 && <>
            <h2>Mỗi ngày bạn dành được bao lâu?</h2>
            <Choices label="Thời gian mỗi ngày" items={TIME} value={answers.minutes} onPick={(minutes) => answer({ minutes })} />
          </>}

          {screen === 3 && <div className="onb-result">
            <LevelHero id={recommended.id} pose={recommended === lowest ? "journey" : "celebrating"} />
            <div>
              <p className="onb-label">Cấp đề xuất</p>
              <p className="onb-level">{level(recommended)}</p>
              <p className="onb-note">
                {recommended === lowest
                  ? "Bạn sẽ đi từ nền tảng, từng bước một, không bị ngợp."
                  : `Dựa trên câu trả lời của bạn, ta bỏ qua phần quá dễ và vào thẳng ${levelLabel(recommended.id)}.`}
                {canExam && examFirst && " Làm bài xếp lớp để có kết quả chính xác hơn."}
              </p>
              {account === null && (recommended !== lowest || canExam) && (
                <p className="onb-note">Bạn cần đăng nhập để học từ bài thứ hai trở đi{canExam && " và làm bài xếp lớp"}. Khách vẫn học thử được bài đầu của mỗi khóa.</p>
              )}
              <div className="onb-actions">
                {canExam && examFirst && examButton}
                <button type="button" className={canExam && examFirst ? "btn ghost" : "btn"} onClick={() => begin(recommended)}>
                  Bắt đầu từ {levelLabel(recommended.id)}
                </button>
                {canExam && !examFirst && examButton}
              </div>
            </div>
          </div>}

          {screen === 4 && <div className="onb-result">
            {course.code === "en" ? <PlanHero id={chosen.id} /> : <LevelHero id={chosen.id} pose="celebrating" />}
            <div>
              <ul className="onb-plan" aria-label="Kế hoạch học">
                <li><span>Bắt đầu từ</span><strong>{level(chosen)}</strong></li>
                {goals && <li><span>Mục tiêu</span><strong>{goals}</strong></li>}
                {answers.minutes && <li><span>Nhịp học</span><strong>{answers.minutes} phút/ngày · {WEEKLY_DAYS[answers.minutes]} ngày/tuần</strong></li>}
                {chosen.first && <li><span>Bài đầu tiên</span><strong>{chosen.first.title}</strong></li>}
              </ul>
              <div className="onb-actions">
                <Link className="btn" href={chosen.first ? href(`/bai/${chosen.id}/${chosen.first.id}`) : href("/lo-trinh")}>Vào bài đầu tiên <PaperIcon name="arrow-right" /></Link>
                <Link className="btn ghost" href={href("/lo-trinh")}>Xem lộ trình</Link>
              </div>
            </div>
          </div>}
        </m.div>
        <div className="onb-foot">
          {screen > 0
            ? <button type="button" className="btn ghost" onClick={() => setScreen(screen - 1)}><PaperIcon name="arrow-left" /> Quay lại</button>
            : <Link className="btn ghost" href="/ngon-ngu"><PaperIcon name="arrow-left" /> Đổi ngôn ngữ</Link>}
          {screen < 4 && <button type="button" className="onb-skip" onClick={() => {
            save(lowest, null);
            router.push(href(""));
          }}>Bỏ qua, bắt đầu từ đầu ({levelLabel(lowest.id)})</button>}
          {screen === 1 && <button type="button" className="btn onb-primary" disabled={!answers.goals?.length} onClick={() => setScreen(2)}>Tiếp tục <PaperIcon name="arrow-right" /></button>}
        </div>
      </div>
    {screen === 4 && <Lottie src="/lottie/confetti.json" className="onb-fx-confetti" />}
    </section>
  );
}
