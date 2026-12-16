"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated, useProgress } from "@/lib/store";
import StudyIcon from "@/components/StudyIcon";

export default function DoneMark({ id, todo = "" }: { id: string; todo?: string }) {
  const ready = useHydrated();
  const finished = useProgress((p) => p.done[id]);
  if (!ready) return <Skeleton className="skeleton-inline" />;
  if (!finished) return todo;
  return <span className="paper-status"><StudyIcon name="completion" size={18} /> Đã hoàn thành</span>;
}
