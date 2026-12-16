"use client";

import Image from "next/image";
import Link from "next/link";
import { coursePath } from "@/lib/languages";
import { useCourse } from "./CourseContext";
import * as m from "motion/react-m";
import { earn } from "@/lib/motion";
import { useState } from "react";
import { achievementSummary } from "@/lib/achievements";
import { BadgesSkeleton, StatsSkeleton } from "@/components/CourseSkeleton";
import { useHydrated, useProgressActions, useProgress } from "@/lib/store";
import ConfirmDialog from "./ConfirmDialog";
import LevelCards from "./LevelCards";
import StudyHabit from "./StudyHabit";

type Badge = ReturnType<typeof achievementSummary>["badges"][number];

const MotionImage = m.create(Image);

function BadgeGrid({ badges, bestStreak }: { badges: Badge[]; bestStreak: number }) {
  return (
    <ul className="grid badge-grid" role="list">
      {badges.map((badge) => (
        <li className={`card badge${"target" in badge ? " streak-badge" : ""}`} data-earned={badge.earned} key={badge.id}>
          <MotionImage src={`/badges/${badge.id}.webp`} alt="" width={100} height={100} unoptimized {...(badge.earned ? earn : {})} />
          <h3>{badge.name}</h3>
          <p>{badge.goal}</p>
          <span className="tag">{badge.earned ? "Đã đạt" : "target" in badge ? `${bestStreak}/${badge.target} ngày` : "Chưa đạt"}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProgressView({ levels }: { levels: Parameters<typeof LevelCards>[0]["levels"] }) {
  const { code } = useCourse();
  const { resetProgress } = useProgressActions();
  const p = useProgress();
  const ready = useHydrated();
  const [confirming, setConfirming] = useState(false);
  const { completed, passed, bestStreak, generalBadges, streakBadges, badges } = achievementSummary(p);
  const stats: [number, string][] = [
    [completed, "bài hoàn thành"],
    [Object.keys(p.known).length, "từ đã thuộc"],
    [passed, "cấp độ đã thi đạt"],
  ];
  return (
    <>
      <StudyHabit />
      {ready ? (
        <div className="grid stats">
          {stats.map(([n, label]) => <div className="card" key={label}><b>{n}</b>{label}</div>)}
        </div>
      ) : <StatsSkeleton />}
      {ready ? <section className="achievements" aria-labelledby="achievements-title">
        <div className="achievements-heading">
          <h2 id="achievements-title">Huy hiệu thành tích</h2>
          <p className="ipa">Đã đạt {badges.filter((badge) => badge.earned).length}/{badges.length}</p>
        </div>
        <h3 className="badge-group-heading">Chuỗi ngày học</h3>
        <BadgeGrid badges={streakBadges} bestStreak={bestStreak} />
        <h3 className="badge-group-heading">Lộ trình và bài luyện</h3>
        <BadgeGrid badges={generalBadges} bestStreak={bestStreak} />
      </section> : <BadgesSkeleton />}
      <section><h2>Tiến độ từng cấp độ</h2><LevelCards levels={levels} /></section>
      <p><Link href={coursePath(code, "/bat-dau")}>Khảo sát lại trình độ</Link></p>
      <button className="btn danger-outline" type="button" aria-haspopup="dialog" onClick={() => setConfirming(true)}>
        Xoá tiến độ khóa này
      </button>
      <ConfirmDialog open={confirming} title="Xoá tiến độ khóa này?" confirmText="Xoá tiến độ"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          resetProgress();
          setConfirming(false);
        }}>
        <p>Thao tác này <b>không thể hoàn tác</b>. Bạn sẽ mất:</p>
        <ul>
          <li>Các bài đã hoàn thành và điểm bài thi</li>
          <li>Từ vựng đã đánh dấu thuộc</li>
          <li>Bài viết đã lưu</li>
          <li>Chuỗi ngày học và huy hiệu đã đạt</li>
        </ul>
        <p>Mục tiêu tuần của bạn được giữ nguyên. Tiến độ của các khóa khác không bị ảnh hưởng.</p>
      </ConfirmDialog>
    </>
  );
}
