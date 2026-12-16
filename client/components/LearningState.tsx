"use client";

import PaperIcon from "@/components/PaperIcon";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ripple } from "@/lib/motion";
import { useEffect, useState } from "react";
import { readLearning, type LanguageCode } from "@/lib/languages";
import { readProgress } from "@/lib/store";

/** Số bài đã hoàn thành nếu người dùng đã học ngôn ngữ này, ngược lại null. Chỉ biết sau khi chạy ở trình duyệt. */
function useLearned(code: LanguageCode) {
  const [learned, setLearned] = useState<number | null>(null);
  useEffect(() => {
    if (!readLearning().includes(code)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc localStorage chỉ có ở trình duyệt
    setLearned(Object.values(readProgress(code).done).filter(Boolean).length);
  }, [code]);
  return learned;
}

export function LearningBadge({ code }: { code: LanguageCode }) {
  const learned = useLearned(code);
  const still = useReducedMotion();
  if (learned === null) return null;
  return (
    <span className="atlas-learning">
      <i aria-hidden="true">{!still && <m.span {...ripple} />}</i>
      Đang học{learned > 0 && <b>{learned} bài</b>}
    </span>
  );
}

export function LearningAction({ code }: { code: LanguageCode }) {
  const learned = useLearned(code);
  return <>{learned === null ? "Vào học" : "Học tiếp"} <span><PaperIcon name="arrow-right" /></span></>;
}
