"use client";

import Link from "next/link";
import FlowStages from "@/components/flow/FlowStages";
import StudyIcon from "@/components/StudyIcon";
import LessonTabs from "@/components/lesson/LessonTabs";
import { useHydrated, useProgress } from "@/lib/store";
import { STAGES, STEPS, firstStepOf, stageIndex, stepIndex, stepsOf, type StepKey } from "@/lib/lesson-flow";

/** Đầu bài học: đang ở giai đoạn nào, bước nào; chỉ hiện các bước con của giai đoạn hiện tại (không bày cả 7 tab). */
export default function LessonFlow({ id, current, hrefs, labels = {} }: { id: string; current: StepKey; hrefs: Record<StepKey, string>; labels?: Partial<Record<StepKey, string>> }) {
  const stage = stageIndex(current);
  const siblings = stepsOf(STAGES[stage].key);
  const hydrated = useHydrated();
  const done = useProgress((p) => Boolean(p.done[id]));
  // Ở bước Kết quả mà bài chưa hoàn thành thì các giai đoạn trước chưa được tick.
  const checked = current === "result" && hydrated && !done ? 0 : stage;
  return (
    <>
      <FlowStages label="Các giai đoạn của bài học" current={stage} checked={checked} stages={STAGES.map(({ key, label }) => ({ key, label, href: hrefs[firstStepOf(key)] }))} />
      {siblings.length > 1 && (
        <LessonTabs>
          {siblings.map(({ key, label }) => (
            <Link key={key} href={hrefs[key]} scroll={false} aria-current={key === current ? "page" : undefined}>
              <StudyIcon name={key as Exclude<StepKey, "result">} size={28} />
              {labels[key] ?? label}
            </Link>
          ))}
        </LessonTabs>
      )}
      <p className="flow-count">Bước {stepIndex(current) + 1}/{STEPS.length} · {STAGES[stage].label}</p>
    </>
  );
}
