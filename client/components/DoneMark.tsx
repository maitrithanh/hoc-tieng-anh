"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated, useProgress } from "@/lib/store";

export default function DoneMark({ id, done = "✅", todo = "" }: { id: string; done?: string; todo?: string }) {
  const ready = useHydrated();
  const finished = useProgress().done[id];
  return ready ? (finished ? done : todo) : <Skeleton className="skeleton-inline" />;
}
