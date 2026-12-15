"use client";

import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import { languageNameInSentence } from "@/lib/languages";
import { useHydrated, useProgressActions } from "@/lib/store";
import { useCourse } from "./CourseContext";
import Mascot from "./Mascot";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import "@/app/weekly-goal.css";

const presets = [
  { days: 3, label: "Khởi động", icon: "starter" },
  { days: 5, label: "Đều đặn", icon: "steady" },
  { days: 7, label: "Mỗi ngày", icon: "daily" },
];
const choices = [1, 2, 3, 4, 5, 6, 7];
const options = [
  ...presets.map(({ days, label, icon }) => ({ value: String(days), label, note: `${days} ngày/tuần`, icon })),
  { value: "custom", label: "Tự chọn", note: "Từ 1 đến 7 ngày/tuần", icon: "custom" },
];

function goalDraft(weeklyGoal: number | null) {
  const days = weeklyGoal ?? presets[0].days;
  return { days, custom: !presets.some((preset) => preset.days === days) };
}

export default function WeeklyGoalSetup({ weeklyGoal, autoOpen }: { weeklyGoal: number | null; autoOpen: boolean }) {
  const course = useCourse();
  const { update } = useProgressActions();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const hydrated = useHydrated();
  const [draft, setDraft] = useState(() => goalDraft(weeklyGoal));

  useEffect(() => {
    const panel = dialog.current;
    if (autoOpen && hydrated && weeklyGoal === null && panel && !panel.open) {
      panel.showModal();
      title.current?.focus({ preventScroll: true });
    }
  }, [autoOpen, hydrated, weeklyGoal]);

  function open() {
    setDraft(goalDraft(weeklyGoal));
    dialog.current?.showModal();
    title.current?.focus({ preventScroll: true });
  }

  function dismiss() {
    update(() => ({ goalPromptDismissed: true }));
  }

  function save(days: number | null) {
    update(() => ({ weeklyGoal: days, goalPromptDismissed: true }));
    dialog.current?.close();
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    save(draft.days);
  }

  return (
    <>
      <button type="button" className="btn ghost habit-goal-trigger" aria-haspopup="dialog" onClick={open}>
        {weeklyGoal === null ? "Đặt mục tiêu" : "Đổi mục tiêu"}
        <ArrowRightIcon aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="goal-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onCancel={dismiss}>
        <div className="goal-layout">
          <div className="goal-cover">
            <div className="goal-intro">
              <h2 id={`${id}-title`} ref={title} tabIndex={-1}>Chọn nhịp học của bạn</h2>
              <p id={`${id}-description`}>Bạn muốn học {languageNameInSentence(course.name)} mấy ngày mỗi tuần?</p>
            </div>
            <Mascot className="goal-mascot" pose="journey" />
          </div>
          <form className="goal-form" onSubmit={submit}>
            <RadioGroup className="goal-presets" aria-label="Nhịp học mỗi tuần" value={draft.custom ? "custom" : String(draft.days)} onValueChange={(choice) => {
              setDraft((current) => choice === "custom" ? { ...current, custom: true } : { days: Number(choice), custom: false });
            }}>
              {options.map(({ value, label, note, icon }) => (
                <label key={value} className="goal-option" htmlFor={`${id}-${value}`}>
                  <span className="goal-option-icon" aria-hidden="true">
                    <Image src={`/icons/weekly-goal/${icon}.webp`} alt="" width={144} height={144} unoptimized />
                  </span>
                  <span className="goal-option-copy"><strong>{label}</strong><span>{note}</span></span>
                  <RadioGroupItem id={`${id}-${value}`} value={value} />
                </label>
              ))}
            </RadioGroup>
            {draft.custom && (
              <RadioGroup className="goal-days" aria-label="Số ngày học tự chọn" value={String(draft.days)} onValueChange={(value) => setDraft({ days: Number(value), custom: true })}>
                {choices.map((days) => (
                  <RadioGroupItem className="goal-day" key={days} aria-label={`${days} ngày`} value={String(days)}>{days}</RadioGroupItem>
                ))}
              </RadioGroup>
            )}
            <div className="goal-footer">
              <div className="goal-actions">
                <button type="button" className="btn ghost" onClick={() => { dismiss(); dialog.current?.close(); }}>
                  {weeklyGoal === null ? "Để sau" : "Hủy"}
                </button>
                <button type="submit" className="btn">Lưu mục tiêu <ArrowRightIcon aria-hidden="true" /></button>
              </div>
              {weeklyGoal !== null && <button className="goal-clear" type="button" onClick={() => save(null)}>Bỏ mục tiêu</button>}
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
