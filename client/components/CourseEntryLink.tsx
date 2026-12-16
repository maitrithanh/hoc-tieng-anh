"use client";

import { useRouter } from "next/navigation";
import { useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { entryPath, looksFresh } from "@/lib/course-entry";
import type { LanguageCode } from "@/lib/languages";
import { ScreenSkeleton } from "./CourseSkeleton";
import { MotionLink } from "./motion";

/** Link vào khóa: người học mới đi thẳng tới /bat-dau, không qua trang chủ khóa. Người đã có tiến độ đi link thường. */
export default function CourseEntryLink({ code, children, ...props }: { code: LanguageCode; children?: ReactNode } & Omit<ComponentProps<typeof MotionLink>, "children">) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !looksFresh(code)) return;
    event.preventDefault();
    setBusy(true);
    entryPath(code).then((path) => router.push(path));
  };
  return <MotionLink {...props} onClick={onClick}>{children}{busy && createPortal(<ScreenSkeleton />, document.body)}</MotionLink>;
}
