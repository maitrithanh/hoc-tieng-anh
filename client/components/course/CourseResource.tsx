"use client";

import { useState, type ReactNode } from "react";
import PaperIcon from "@/components/PaperIcon";
import dynamic from "next/dynamic";
import useSWR from "swr";
import { ContentSkeleton } from "@/components/CourseSkeleton";
import Mascot from "@/components/Mascot";
import "@/app/entry-dialog.css"; // thẻ đăng nhập dùng chung kiểu với hộp thoại, nhưng hộp thoại tải trễ
import { ApiRequestError, apiGet, type AccountMode } from "@/lib/account";
import "@/lib/session-cache";

// Hộp thoại chỉ tải khi người dùng mở.
const AccountDialog = dynamic(() => import("@/components/AccountDialog"));

// Cache dùng chung theo đường dẫn: chuyển tab rồi quay lại hiện ngay, đồng thời kiểm tra lại ở nền.
// Nhiều component cùng đọc một đường dẫn chỉ tốn một request.
export function useCourseResource<T>(path: string | null) {
  const { data, error } = useSWR<T, Error>(path, (key: string) => apiGet<T>(key), {
    revalidateOnFocus: false,
    shouldRetryOnError: (error) => !(error instanceof ApiRequestError),
  });
  return { data, error };
}

function CourseSignIn({ title }: { title?: string }) {
  const [mode, setMode] = useState<AccountMode>();
  return (
    <div className="card course-sign-in">
      {title && <h1 className="sr-only">{title}</h1>}
      <Mascot className="course-sign-in-mascot" pose="celebrating" eager />
      <div>
        <span className="course-sign-in-badge"><PaperIcon name="lock" /> Bài học đã khóa</span>
        <h2>Đăng nhập để tiếp tục</h2>
        <p>Bạn có thể học thử bài đầu của mỗi khóa. Đăng nhập để mở các bài và bài thi còn lại.</p>
        <div className="row button-row">
          <button type="button" className="btn" aria-haspopup="dialog" onClick={() => setMode("login")}>Đăng nhập</button>
          <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={() => setMode("register")}><PaperIcon name="user-plus" /> Tạo tài khoản</button>
        </div>
      </div>
      {mode && <AccountDialog initialMode={mode} onDismiss={() => setMode(undefined)} onSuccess={() => setMode(undefined)} />}
    </div>
  );
}

/** `title`: tiêu đề trang (h1), chỉ hiện cho trình đọc màn hình khi nội dung bị khóa, để trang luôn có một h1. */
export default function CourseResource<T>({ path, title, children }: { path: string; title?: string; children: (data: T) => ReactNode }) {
  const { data, error } = useCourseResource<T>(path);
  if (error instanceof ApiRequestError && error.status === 401) return <CourseSignIn title={title} />;
  if (error) return <p className="card bad" role="alert">{error.message}</p>;
  if (data === undefined) return <ContentSkeleton />;
  return children(data);
}
