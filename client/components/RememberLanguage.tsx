"use client";

import { useEffect } from "react";
import { ACCOUNT_SESSION_CHANGED, getAccount, saveLanguage } from "@/lib/account";
import { syncProgress } from "@/lib/store";
import { LANGUAGE_STORAGE_KEY, rememberLearning } from "@/lib/languages";
import { useCourse } from "./CourseContext";

/** Vào khóa nào thì nhớ khóa đó: trong trình duyệt (khách) và trong tài khoản (nếu đã đăng nhập). */
export default function RememberLanguage() {
  const { code } = useCourse();

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {}
    rememberLearning(code);

    let controller: AbortController;
    function sync() {
      controller?.abort();
      const current = new AbortController();
      controller = current;
      getAccount(current.signal)
        .then(async (account) => {
          if (current.signal.aborted) return;
          await syncProgress(code, !!account);
          if (account && account.language !== code) await saveLanguage(code);
        })
        .catch(() => {});
    }
    sync();
    window.addEventListener(ACCOUNT_SESSION_CHANGED, sync);
    return () => {
      controller?.abort();
      window.removeEventListener(ACCOUNT_SESSION_CHANGED, sync);
    };
  }, [code]);

  return null;
}
