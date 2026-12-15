"use client";

import { useEffect, useState, type ReactNode } from "react";
import { LockKeyholeIcon } from "lucide-react";
import AccountDialog from "@/components/AccountDialog";
import { ACCOUNT_SESSION_CHANGED, ApiRequestError, apiGet, type AccountMode } from "@/lib/account";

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
      <span className="course-sign-in-icon"><LockKeyholeIcon aria-hidden="true" /></span>
      <div>
        <h2>Đăng nhập để tiếp tục</h2>
        <p>Bạn có thể học thử bài đầu của mỗi khóa. Đăng nhập để mở các bài và bài thi còn lại.</p>
        <div className="row button-row">
          <button type="button" className="btn" aria-haspopup="dialog" onClick={() => setMode("login")}>Đăng nhập</button>
          <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={() => setMode("register")}>Tạo tài khoản</button>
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
  if (data === undefined) return <p className="card" role="status">Đang tải nội dung…</p>;
  return children(data);
}
