"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ContentSkeleton } from "@/components/CourseSkeleton";

/** Chỉ dựng (và gọi API của) phần nặng khi người dùng cuộn gần tới; trước đó giữ chỗ để trang không giật. */
export default function InView({ children, margin = "300px" }: { children: ReactNode; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const element = ref.current;
    if (seen || !element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [seen, margin]);

  return <div ref={ref}>{seen ? children : <ContentSkeleton />}</div>;
}
