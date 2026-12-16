"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated, useProgress } from "@/lib/store";

export default function BestScore({ level }: { level: string }) {
  const ready = useHydrated();
  const score = useProgress((p) => p.tests[level]);
  return <p className="ipa">{!ready ? <Skeleton className="skeleton-inline" style={{ width: "14ch" }} /> : score == null ? "Chưa thi" : `Điểm cao nhất: ${score}%`}</p>;
}
