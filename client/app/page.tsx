"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ScreenSkeleton } from "@/components/CourseSkeleton";
import { getAccount } from "@/lib/account";
import { entryPath } from "@/lib/course-entry";
import { CHOOSE_LANGUAGE_PATH, findLanguage, LANGUAGE_STORAGE_KEY } from "@/lib/languages";

// Không có trang chủ riêng: vào thẳng khóa đã chọn (tài khoản trước, rồi đến trình duyệt), chưa chọn thì mới hỏi.
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    const remembered = () => {
      try {
        return localStorage.getItem(LANGUAGE_STORAGE_KEY);
      } catch {
        return null;
      }
    };
    getAccount(controller.signal)
      .catch(() => null)
      .then(async (account) => {
        if (controller.signal.aborted) return;
        const language = findLanguage(account?.language ?? remembered() ?? "");
        const path = language ? await entryPath(language.code, controller.signal) : CHOOSE_LANGUAGE_PATH;
        if (!controller.signal.aborted) router.replace(path);
      });
    return () => controller.abort();
  }, [router]);

  return <ScreenSkeleton />;
}
