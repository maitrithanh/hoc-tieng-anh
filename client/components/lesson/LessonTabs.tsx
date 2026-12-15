"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

export default function LessonTabs({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const tabs = nav.current;
    const selected = tabs?.querySelector('[aria-current="page"]');
    if (!tabs || !selected || tabs.scrollWidth <= tabs.clientWidth) return;

    const frame = tabs.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    const inset = 8;
    if (item.right > frame.right - inset) tabs.scrollLeft += item.right - frame.right + inset;
    if (item.left < frame.left + inset) tabs.scrollLeft += item.left - frame.left - inset;
  }, [pathname]);

  return <nav ref={nav} className="tabs lesson-tabs" aria-label="Phần của bài học">{children}</nav>;
}
