"use client";

import { useProgress } from "@/lib/store";

export default function DoneMark({ id, done = "✅", todo = "" }: { id: string; done?: string; todo?: string }) {
  return useProgress().done[id] ? done : todo;
}
