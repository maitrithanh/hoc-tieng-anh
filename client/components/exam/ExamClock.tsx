"use client";

import { useEffect, useEffectEvent, useState } from "react";
import PaperIcon from "@/components/PaperIcon";
import { remainingSeconds } from "@/lib/exam-draft";

const pad = (value: number) => String(value).padStart(2, "0");

export default function ExamClock({ deadline, onExpire }: { deadline: number; onExpire: () => void }) {
  const [seconds, setSeconds] = useState(() => remainingSeconds(deadline));
  const expire = useEffectEvent(onExpire);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const left = remainingSeconds(deadline);
      setSeconds(left);
      if (!left) {
        window.clearInterval(timer);
        expire();
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);

  return (
    <div className="exam-clock" data-urgent={seconds <= 60} role="timer" aria-label="Thời gian còn lại">
      <PaperIcon name="clock" size={18} />
      <time>{pad(Math.floor(seconds / 60))}:{pad(seconds % 60)}</time>
    </div>
  );
}
