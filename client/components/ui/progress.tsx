"use client";

import * as m from "motion/react-m";

/** Thanh tiến độ: phần đã đầy chạy mượt tới giá trị mới (thay cho <progress> vì không animate được phần ruột gốc). */
export function Progress({ value, max, className = "", ...aria }: { value: number; max: number; className?: string; "aria-label"?: string; "aria-hidden"?: boolean }) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className={`progress ${className}`} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} {...aria}>
      <m.span className="progress-fill" initial={{ width: 0 }} animate={{ width: `${percent}%` }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.3, 1] }} />
    </div>
  );
}
