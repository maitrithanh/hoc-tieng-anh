"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, PlusIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ACCOUNT_SESSION_CHANGED, accountAvatarUrl, getAccount, logoutAccount, type Account, type AccountMode } from "@/lib/account";
import { currentProgressKey, listProfiles, selectProfile } from "@/lib/profiles";
import { coursePath, findLanguage, readLearning, CHOOSE_LANGUAGE_PATH, type LanguageCode } from "@/lib/languages";
import { useHydrated } from "@/lib/store";
import { Skeleton } from "@/components/ui/skeleton";
import AccountAvatar from "./AccountAvatar";
import { useCourse } from "./CourseContext";
import Mascot from "./Mascot";
import ThemeSetting from "./ThemeSetting";

// Hộp thoại chỉ tải khi người dùng mở.
const AccountDialog = dynamic(() => import("@/components/AccountDialog"));

function AccountSummary({ course, name, avatar, loading }: { course: string; name?: string; avatar?: string; loading?: boolean }) {
  if (loading) {
    return (
      <>
        <Skeleton className="skeleton-circle" style={{ width: 36, height: 36 }} />
        <span className="account-copy">
          <Skeleton style={{ width: 72, height: 12, marginBottom: 5 }} />
          <Skeleton style={{ width: 52, height: 10 }} />
        </span>
        <ChevronDownIcon className="account-chevron" aria-hidden="true" />
      </>
    );
  }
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
  const [learning, setLearning] = useState(readLearning);
  const [currentKey] = useState(currentProgressKey);
  const [error, setError] = useState("");
  const [account, setAccount] = useState<Account | null>();
  const [mode, setMode] = useState<AccountMode>();
  const [accountError, setAccountError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const current = profiles.find((profile) => profile.key === currentKey);
  const avatar = account ? accountAvatarUrl(account.avatar_url) : undefined;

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
    setLearning(readLearning());
    setError("");
    const panel = dialog.current;
    if (!panel) return;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }

  function openAuth(nextMode: AccountMode) {
    dialog.current?.close();
    setMode(nextMode);
  }

  function returnToProfile(user?: Account) {
    if (user) setAccount(user);
    setMode(undefined);
    open();
  }

  function changeProfile(key: string | null) {
    try {
      selectProfile(key);
      // Tải lại toàn bộ trạng thái học khi chuyển hồ sơ.
      window.location.reload();
    } catch (cause) {
      setProfiles(listProfiles());
      setError(cause instanceof Error && !(cause instanceof DOMException) ? cause.message : "Trình duyệt chưa lưu được hồ sơ.");
    }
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
        <AccountSummary course={course.name} name={account?.name ?? current?.name} avatar={avatar} loading={account === undefined && !current} />
      </button>
      <dialog
        className="profile-dialog"
        ref={dialog}
        aria-labelledby="profile-title"
      >
        <header className="profile-heading">
          <h2 id="profile-title" ref={heading} tabIndex={-1}>Tài khoản</h2>
          <button type="button" className="btn ghost icon-button profile-close" aria-label="Đóng menu tài khoản" onClick={() => dialog.current?.close()}><XIcon aria-hidden="true" /></button>
        </header>
        <div className="profile-body">
          <div className="profile-group">
          <div className="profile-account-panel">
            {account ? (
              <div className="profile-signed-in">
                <AccountAvatar src={avatar} />
                <div className="profile-account-identity">
                  <strong>{account.name}</strong>
                  <small>{account.email}</small>
                </div>
                <button type="button" className="profile-signout" disabled={leaving} onClick={signOut}>Đăng xuất</button>
              </div>
            ) : (
              <div className="button-row">
                <button type="button" className="btn" aria-haspopup="dialog" onClick={() => openAuth("register")}>Đăng ký</button>
                <button type="button" className="btn ghost" aria-haspopup="dialog" onClick={() => openAuth("login")}>Đăng nhập</button>
              </div>
            )}
            {accountError && <p className="profile-error bad" role="alert">{accountError}</p>}
          </div>
          <div className="profile-languages">
            <p className="profile-group-label" id="learning-title">Ngôn ngữ đang học</p>
            <ul role="list" aria-labelledby="learning-title">
              {[course.code, ...learning.filter((code) => code !== course.code)].map((code) => findLanguage(code)).filter((language) => language !== undefined).map((language) => {
                const active = language.code === course.code;
                return (
                  <li key={language.code}>
                    <Link className="profile-language" href={coursePath(language.code as LanguageCode)} aria-current={active ? "true" : undefined} onNavigate={() => dialog.current?.close()}>
                      <span className="profile-course-art" aria-hidden="true"><Mascot pose="reading" variant={language.code as LanguageCode} /></span>
                      <span className="profile-course-info"><strong>{language.name}</strong><span>{language.range}</span></span>
                      {active ? <span className="profile-language-state"><CheckIcon aria-hidden="true" /> Đang học</span> : <span className="profile-language-state">Chuyển <ArrowRightIcon aria-hidden="true" /></span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href={CHOOSE_LANGUAGE_PATH} className="profile-add-language" onNavigate={() => dialog.current?.close()}>
              <span aria-hidden="true"><PlusIcon /></span> Học thêm ngôn ngữ
            </Link>
          </div>
            <ThemeSetting />
          </div>
          {profiles.length > 0 && (
            <div role="group" aria-labelledby="saved-profiles-title">
              <h3 className="profile-local-heading" id="saved-profiles-title">Hồ sơ đã lưu</h3>
              <ul className="profile-list" role="list">
                {profiles.map(({ key, name: label }) => (
                  <li key={key}>
                    <button type="button" className="profile-option" disabled={key === currentKey} onClick={() => changeProfile(key)}>
                      <span>{label}</span>
                      {key === currentKey ? <small>Đang dùng</small> : <span aria-hidden="true">→</span>}
                    </button>
                  </li>
                ))}
              </ul>
              {current && <button type="button" className="btn ghost" onClick={() => changeProfile(null)}>Về hồ sơ khách</button>}
              {error && <p className="profile-error bad" role="alert">{error}</p>}
            </div>
          )}
        </div>
      </dialog>
      {mode && <AccountDialog initialMode={mode} onDismiss={returnToProfile} onSuccess={returnToProfile} />}
    </>
  );
}

export default function ProfileMenu() {
  const course = useCourse();
  return useHydrated() ? <AccountMenu /> : (
    <button className="btn ghost account-button" type="button" disabled>
      <AccountSummary course={course.name} loading />
    </button>
  );
}
