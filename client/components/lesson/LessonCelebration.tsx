"use client";

import * as m from "motion/react-m";
import { burst, pop } from "@/lib/motion";
import Mascot from "@/components/Mascot";
import StudyIcon from "@/components/StudyIcon";

// Hướng văng (x, y, độ xoay) và màu của sáu mảnh giấy.
const PAPERS: [number, number, number, string?][] = [
  [-25, -20, -80], [-9, -28, 95, "#dc7f85"], [14, -28, -100, "#64af9c"], [29, -17, 135], [26, 8, -130, "#a197d8"], [-26, 6, 110, "#64af9c"],
];

export default function LessonCelebration({ mascot = false }: { mascot?: boolean }) {
  return (
    <span className="lesson-celebration" aria-hidden="true">
      {mascot ? (
        <Mascot className="lesson-celebration-mascot" pose="celebrating" />
      ) : (
        <m.span className="lesson-celebration-check" {...pop(0, 0.42)}><StudyIcon name="completion" size={22} /></m.span>
      )}
      <span className="lesson-paper-burst">
        {PAPERS.map(([x, y, turn, color], index) => <m.i key={index} style={color ? { background: color } : undefined} {...burst(x, y, turn)} />)}
      </span>
    </span>
  );
}
