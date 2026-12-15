"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Account, AccountMode } from "@/lib/account";
import { languageNameInSentence } from "@/lib/languages";
import AccountForm from "./AccountForm";
import { useCourse } from "./CourseContext";
import EntryDialog from "./EntryDialog";
import Mascot from "./Mascot";

export default function AccountDialog({ initialMode, onDismiss, onSuccess }: {
  initialMode: AccountMode;
  onDismiss: () => void;
  onSuccess: (account: Account) => void;
}) {
  const course = useCourse();
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const registering = mode === "register";

  return (
    <EntryDialog dialog={dialog} variant="account" onDismiss={onDismiss}
      title={registering ? "Tạo tài khoản" : "Đăng nhập"}
      description={`Mở bài học và bài thi trong khóa ${languageNameInSentence(course.name)}.`}
      art={<>
        <Image className="entry-brand" src="/brand/lentrinh-logo-transparent.webp" alt="LênTrình" width={142} height={47} unoptimized />
        <Mascot className="entry-mascot" pose="journey" />
        <p className="entry-course-label">{course.name} <span>· {course.range}</span></p>
      </>}
    >
      <AccountForm key={mode} mode={mode} email={email} onEmailChange={setEmail} busy={busy} onBusyChange={setBusy} onSuccess={(account) => {
        if (!dialog.current?.open) return;
        dialog.current.close();
        onSuccess(account);
      }} />
      <p className="account-switch">
        {registering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
        <button type="button" disabled={busy} onClick={() => setMode(registering ? "login" : "register")}>
          {registering ? "Đăng nhập" : "Đăng ký"}
        </button>
      </p>
    </EntryDialog>
  );
}
