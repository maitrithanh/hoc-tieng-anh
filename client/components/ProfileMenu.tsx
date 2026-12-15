"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { ACCOUNT_SESSION_CHANGED, accountAvatarUrl, getAccount, logoutAccount, type Account, type AccountMode } from "@/lib/account";
import { createProfile, currentProgressKey, listProfiles, PROFILE_NAME_LIMIT, selectProfile } from "@/lib/profiles";
import { useHydrated } from "@/lib/store";
import AccountAvatar from "./AccountAvatar";
import AccountForm from "./AccountForm";
import { useCourse } from "./CourseContext";
import Mascot from "./Mascot";
import { Input } from "./ui/input";

function AccountSummary({ course, name, avatar }: { course: string; name?: string; avatar?: string }) {
  return (
    <>
      <AccountAvatar src={avatar} />
      <span className="account-copy">
        <span className="account-label">{name ?? "Tài khoản"}</span>
        <span className="account-course">{course}</span>
      </span>
      <ChevronDownIcon className="account-chevron" aria-hidden="true" />
    </>
  );
}

function AccountMenu() {
  const course = useCourse();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [profiles, setProfiles] = useState(listProfiles);
  const [currentKey] = useState(currentProgressKey);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [account, setAccount] = useState<Account | null>();
  const [mode, setMode] = useState<AccountMode>();
  const [accountError, setAccountError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const current = profiles.find((profile) => profile.key === currentKey);
  const avatar = account ? accountAvatarUrl(account.avatar_url) : undefined;
  const authMode = account ? undefined : mode;

  useEffect(() => {
    const panel = dialog.current;
    if (!panel?.open) return;
    panel.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [authMode]);

  useEffect(() => {
    let controller: AbortController;
    function refresh() {
      controller?.abort();
      const current = new AbortController();
      controller = current;
      getAccount(current.signal).then((loaded) => {
        if (!current.signal.aborted) setAccount(loaded);
      }).catch(() => {
        if (!current.signal.aborted) setAccount((previous) => previous ?? null);
      });
    }
    refresh();
    window.addEventListener(ACCOUNT_SESSION_CHANGED, refresh);
    return () => {
      controller?.abort();
      window.removeEventListener(ACCOUNT_SESSION_CHANGED, refresh);
    };
  }, []);

  useEffect(() => {
    function restore() {
      if (currentProgressKey() !== currentKey) window.location.reload();
    }
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, [currentKey]);

  function open() {
    setProfiles(listProfiles());
    setError("");
    dialog.current?.showModal();
  }

  function changeProfile(pick: () => string | null) {
    try {
      selectProfile(pick());
      // Tải lại toàn bộ trạng thái học khi chuyển hồ sơ.
      window.location.reload();
    } catch (cause) {
      setProfiles(listProfiles());
      setError(cause instanceof Error && !(cause instanceof DOMException) ? cause.message : "Trình duyệt chưa lưu được hồ sơ.");
    }
  }

  function create(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    changeProfile(() => createProfile(name));
  }

  async function signOut() {
    setLeaving(true);
    setAccountError("");
    try {
      await logoutAccount();
      setMode(undefined);
      setAccount(null);
    } catch (cause) {
      setAccountError(cause instanceof Error ? cause.message : "Hãy thử lại.");
    } finally {
      setLeaving(false);
    }
  }

  return (
    <>
      <button className="btn ghost account-button" type="button" aria-haspopup="dialog" onClick={open}>
        <AccountSummary course={course.name} name={account?.name ?? current?.name} avatar={avatar} />
      </button>
      <dialog
        className="profile-dialog"
        ref={dialog}
        aria-labelledby="profile-title"
        aria-describedby={authMode ? undefined : "profile-description"}
        onClose={() => setMode(undefined)}
      >
        <header className="profile-heading">
          <Image src="/icon.png" alt="" width={56} height={56} unoptimized />
          <div>
            <h2 id="profile-title" ref={heading} tabIndex={-1}>
              {authMode === "register" ? "Tạo tài khoản" : authMode === "login" ? "Đăng nhập" : "Tài khoản"}
            </h2>
            {!authMode && <p id="profile-description">Quản lý tài khoản và hồ sơ học.</p>}
          </div>
          <button type="button" className="btn ghost icon-button profile-close" aria-label="Đóng hồ sơ" onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div className="profile-body">
          {authMode ? (
            <AccountForm key={authMode} mode={authMode} onSuccess={(user) => {
              setAccount(user);
              setMode(undefined);
            }} onCancel={() => setMode(undefined)} />
          ) : (
            <>
              <Link href="/" className="profile-course-link" onNavigate={() => dialog.current?.close()}>
                <span className="profile-course-art" aria-hidden="true">
                  <Mascot pose="reading" />
                </span>
                <span className="profile-course-info">
                  <span>Khóa đang học</span>
                  <strong>{course.name}</strong>
                </span>
                <span className="profile-course-action">Đổi ngôn ngữ <ArrowRightIcon aria-hidden="true" /></span>
              </Link>
              <div className="profile-account-panel">
                {account ? (
                  <div className="profile-signed-in">
                    <AccountAvatar src={avatar} />
                    <div className="profile-account-identity">
                      <strong>{account.name}</strong>
                      <small>{account.email}</small>
                    </div>
                    <button type="button" className="btn ghost" disabled={leaving} onClick={signOut}>Đăng xuất</button>
                  </div>
                ) : (
                  <div className="button-row">
                    <button type="button" className="btn" onClick={() => setMode("register")}>Đăng ký</button>
                    <button type="button" className="btn ghost" onClick={() => setMode("login")}>Đăng nhập</button>
                  </div>
                )}
                {accountError && <p className="profile-error bad" role="alert">{accountError}</p>}
              </div>
              <h3 className="profile-local-heading">Hồ sơ học trên trình duyệt</h3>
              <p className="ipa profile-local-help">Mỗi hồ sơ lưu tiến độ học riêng trong trình duyệt này.</p>
              {profiles.length > 0 && (
                <ul className="profile-list" role="list" aria-label="Hồ sơ đã lưu">
                  {profiles.map(({ key, name: label }) => (
                    <li key={key}>
                      <button type="button" className="profile-option" disabled={key === currentKey} onClick={() => changeProfile(() => key)}>
                        <span>{label}</span>
                        {key === currentKey ? <small>Đang dùng</small> : <span aria-hidden="true">→</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <form onSubmit={create}>
                <label className="profile-label" htmlFor="profile-name">Tên hồ sơ mới</label>
                <Input id="profile-name" type="text" placeholder="Nhập tên hiển thị" autoComplete="nickname" required maxLength={PROFILE_NAME_LIMIT} value={name} onChange={(event) => setName(event.target.value)} />
                {profiles.length === 0 && <p className="ipa">Hồ sơ đầu tiên tiếp tục từ tiến độ khách đã có.</p>}
                <div className="row button-row">
                  <button type="submit" className="btn">Tạo hồ sơ</button>
                  {current && <button type="button" className="btn ghost" onClick={() => changeProfile(() => null)}>Về hồ sơ khách</button>}
                </div>
              </form>
              {error && <p className="profile-error bad" role="alert">{error}</p>}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

export default function ProfileMenu() {
  const course = useCourse();
  return useHydrated() ? <AccountMenu /> : (
    <button className="btn ghost account-button" type="button" disabled>
      <AccountSummary course={course.name} />
    </button>
  );
}
