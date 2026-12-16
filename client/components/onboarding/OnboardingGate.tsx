"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAccount } from "@/lib/account";
import { coursePath } from "@/lib/languages";
import { isFreshLearner } from "@/lib/onboarding";
import { readProgress, syncProgress } from "@/lib/store";
import { useCourse } from "@/components/CourseContext";

/** Người học hoàn toàn mới vào trang chủ khóa thì đưa sang khảo sát đầu vào. Người đã có tiến độ (kể cả trên tài khoản) thì không đụng tới. */
export default function OnboardingGate() {
  const { code } = useCourse();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      const done = () => !controller.signal.aborted && setChecking(false);
      // Đường nhanh: máy này đã có tiến độ thì khỏi chờ mạng, hiện trang chủ ngay.
      if (!isFreshLearner(readProgress(code))) return done();
      try {
        // Đã đăng nhập: gộp tiến độ máy chủ trước, kẻo người dùng cũ trên máy mới bị coi là mới.
        if (await getAccount(controller.signal)) await syncProgress(code, true);
      } catch {}
      if (controller.signal.aborted) return;
      // Giữ màn che khi chuyển trang (không setChecking) để trang chủ không chớp lên trước.
      if (isFreshLearner(readProgress(code))) router.replace(coursePath(code, "/bat-dau"));
      else done();
    })();
    return () => controller.abort();
  }, [code, router]);

  return checking ? <div className="onb-gate" role="status" aria-label="Đang tải" /> : null;
}
