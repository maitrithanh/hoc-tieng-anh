"use client";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCourse } from "@/components/CourseContext";
import { coursePath } from "@/lib/languages";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { achievementSummary } from "@/lib/achievements";
import { readProgress, subscribeProgress } from "@/lib/store";

type Badge = ReturnType<typeof achievementSummary>["badges"][number];

export default function AchievementNotice() {
  const { code } = useCourse();
  const [badges, setBadges] = useState<Badge[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let previous = achievementSummary(readProgress(code)).badges;
    return subscribeProgress(() => {
      const current = achievementSummary(readProgress(code)).badges;
      const gained = current.filter((badge, index) => badge.earned && !previous[index].earned);
      const lost = previous.some((badge, index) => badge.earned && !current[index].earned);
      previous = current;

      if (gained.length || lost) {
        setBadges((shown) => [...shown.filter((badge) => current.some((item) => item.id === badge.id && item.earned)), ...gained]);
      }
    }, code);
  }, [code]);

  return (
    <>
      <p className="sr-only" role="status">
        {badges.length > 0 && `Đã mở huy hiệu ${badges.map((badge) => badge.name).join(", ")}.`}
      </p>
      <AnimatePresence initial={false}>
        {badges.length > 0 && (
          <m.aside
            key="achievement-notice"
            className="card achievement-notice"
            aria-labelledby="achievement-notice-title"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 8, transition: { type: "tween", duration: 0.16, ease: "easeIn" } }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
          >
            <h2 id="achievement-notice-title">Huy hiệu mới</h2>
            <ul role="list">
              {badges.map(({ id, name }) => (
                <li key={id}><Image src={`/badges/${id}.webp`} alt="" width={44} height={44} unoptimized /> <b>{name}</b></li>
              ))}
            </ul>
            <div className="row button-row">
              <Link className="btn" href={coursePath(code, "/tien-do#achievements-title")} onClick={() => setBadges([])}>Xem huy hiệu</Link>
              <button className="btn ghost" type="button" onClick={() => setBadges([])}>Đóng</button>
            </div>
          </m.aside>
        )}
      </AnimatePresence>
    </>
  );
}
