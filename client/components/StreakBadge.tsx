"use client";

import Image from "next/image";
import Link from "next/link";
import { useCourse } from "@/components/CourseContext";
import { Skeleton } from "@/components/ui/skeleton";
import { coursePath } from "@/lib/languages";
import { useHydrated, useProgress, useToday } from "@/lib/store";
import { streak } from "@/lib/text";

/** Số ngày học liên tiếp, bấm vào để xem trang Tiến độ. */
export default function StreakBadge() {
  const { code } = useCourse();
  const ready = useHydrated();
  const days = useProgress((p) => p.days);
  const today = useToday();
  const count = ready && today ? streak(days, new Date(`${today}T12:00:00`)) : 0;

  return (
    <Link className="nav-streak" href={coursePath(code, "/tien-do")} data-active={count > 0}
      aria-label={ready ? `Chuỗi ${count} ngày học liên tiếp. Xem tiến độ` : "Xem tiến độ"}>
      <Image src="/icons/streak.webp" alt="" width={28} height={28} unoptimized />
      {ready ? <b className="streak-count">{count}</b> : <Skeleton className="streak-count" />}
    </Link>
  );
}
