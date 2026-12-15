"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LockKeyholeIcon, UserPlusIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { ContentSkeleton } from "@/components/CourseSkeleton";
import Mascot from "@/components/Mascot";
import "@/app/entry-dialog.css"; // thẻ đăng nhập dùng chung kiểu với hộp thoại, nhưng hộp thoại tải trễ
import { ACCOUNT_SESSION_CHANGED, ApiRequestError, apiGet, type AccountMode } from "@/lib/account";

// Hộp thoại chỉ tải khi người dùng mở.
const AccountDialog = dynamic(() => import("@/components/AccountDialog"));

export function useCourseResource<T>(path: string | null) {
  const [state, setState] = useState<{ path?: string; data?: T; error?: Error }>({});

  useEffect(() => {
    let controller: AbortController;
    if (!path) return;
    const resource = path;

    function refresh() {
      controller?.abort();
      const current = new AbortController();
      controller = current;
      apiGet<T>(resource, current.signal).then((data) => {
        if (!current.signal.aborted) setState({ path: resource, data });
      }).catch((error: Error) => {
        if (!current.signal.aborted) setState({ path: resource, error });
      });
    }

    function sessionChanged() {
      setState({});
      refresh();
    }

    refresh();
    window.addEventListener(ACCOUNT_SESSION_CHANGED, sessionChanged);
    return () => {
      controller?.abort();
      window.removeEventListener(ACCOUNT_SESSION_CHANGED, sessionChanged);
    };
  }, [path]);

  return state.path === path ? state : {};
}

function CourseSignIn() {
  const [mode, setMode] = useState<AccountMode>();
  return (
    <div className="card course-sign-in">
      <Mascot className="course-sign-in-mascot" pose="celebrating" eager />
      <div>
        <span className="course-sign-in-badge"><LockKeyholeIcon aria-hidden="true" /> Bài học đã khóa</span>
        <h2>Đăng nhập để tiếp tục</h2>
        <p>Bạn có thể học thử bài đầu của mỗi khóa. Đăng nhập để mở các bài và bài thi còn lại.</p>
        <div className="row button-row">
          <button type="button" className="btn" aria-haspopup="dialog" onClick={() => setMode("login")}>Đăng nhập</button>
          <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={() => setMode("register")}><UserPlusIcon aria-hidden="true" /> Tạo tài khoản</button>
        </div>
      </div>
      {mode && <AccountDialog initialMode={mode} onDismiss={() => setMode(undefined)} onSuccess={() => setMode(undefined)} />}
    </div>
  );
}

export default function CourseResource<T>({ path, children }: { path: string; children: (data: T) => ReactNode }) {
  const { data, error } = useCourseResource<T>(path);
  if (error instanceof ApiRequestError && error.status === 401) return <CourseSignIn />;
  if (error) return <p className="card bad" role="alert">{error.message}</p>;
  if (data === undefined) return <ContentSkeleton />;
  return children(data);
}
