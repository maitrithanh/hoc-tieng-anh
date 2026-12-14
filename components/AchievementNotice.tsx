"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { achievementSummary } from "@/lib/achievements";
import { readProgress, subscribeProgress } from "@/lib/store";

type Badge = ReturnType<typeof achievementSummary>["badges"][number];

export default function AchievementNotice() {
  const [badges, setBadges] = useState<Badge[]>([]);

  useEffect(() => {
    let previous = achievementSummary(readProgress()).badges;
    return subscribeProgress(() => {
      const current = achievementSummary(readProgress()).badges;
      const gained = current.filter((badge, index) => badge.earned && !previous[index].earned);
      const lost = previous.some((badge, index) => badge.earned && !current[index].earned);
      previous = current;

      if (gained.length || lost) {
        setBadges((shown) => [...shown.filter((badge) => current.some((item) => item.id === badge.id && item.earned)), ...gained]);
      }
    });
  }, []);

  return (
    <>
      <p className="sr-only" role="status">
        {badges.length > 0 && `Đã mở huy hiệu ${badges.map((badge) => badge.name).join(", ")}.`}
      </p>
      {badges.length > 0 && (
        <aside className="card achievement-notice" aria-labelledby="achievement-notice-title">
          <h2 id="achievement-notice-title">Huy hiệu mới</h2>
          <ul role="list">
            {badges.map(({ id, name }) => (
              <li key={id}><Image src={`/badges/${id}.webp`} alt="" width={44} height={44} unoptimized /> <b>{name}</b></li>
            ))}
          </ul>
          <div className="row">
            <Link className="btn small" href="/tien-do#achievements-title" onClick={() => setBadges([])}>Xem huy hiệu</Link>
            <button className="btn ghost small" type="button" onClick={() => setBadges([])}>Đóng</button>
          </div>
        </aside>
      )}
    </>
  );
}
