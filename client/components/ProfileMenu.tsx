"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { createProfile, currentProgressKey, listProfiles, PROFILE_NAME_LIMIT, selectProfile } from "@/lib/profiles";
import { useHydrated } from "@/lib/store";

function UserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
    </svg>
  );
}

function LocalProfileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [profiles, setProfiles] = useState(listProfiles);
  const [currentKey] = useState(currentProgressKey);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const current = profiles.find((profile) => profile.key === currentKey);

  useEffect(() => {
    function restore() {
      if (currentProgressKey() !== currentKey) window.location.reload();
    }
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, [currentKey]);

  function open() {
    const available = listProfiles();
    setProfiles(available);
    setError("");
    dialog.current?.showModal();
    if (!available.length) input.current?.focus();
  }

  function changeProfile(pick: () => string | null) {
    try {
      selectProfile(pick());
      // Tải lại toàn bộ trạng thái học khi chuyển hồ sơ.
      window.location.replace("/");
    } catch (cause) {
      setProfiles(listProfiles());
      setError(cause instanceof Error && !(cause instanceof DOMException) ? cause.message : "Trình duyệt chưa lưu được hồ sơ.");
    }
  }

  function create(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    changeProfile(() => createProfile(name));
  }

  return (
    <>
      <button className={`btn small account-button${current ? " ghost" : ""}`} type="button" aria-haspopup="dialog" aria-label={current ? `Hồ sơ ${current.name}` : undefined} onClick={open}>
        {current ? <span className="profile-avatar" aria-hidden="true">{Array.from(current.name)[0]?.toLocaleUpperCase("vi")}</span> : <UserIcon />}
        <span className="account-label">{current?.name ?? "Đăng nhập"}</span>
      </button>
      <dialog className="profile-dialog" ref={dialog} aria-labelledby="profile-title" aria-describedby="profile-description">
        <header className="profile-heading">
          <Image src="/icon.svg" alt="" width={56} height={56} unoptimized />
          <div>
            <h2 id="profile-title">{current ? "Hồ sơ học tập" : "Đăng nhập"}</h2>
            <p id="profile-description">Mỗi hồ sơ có tiến độ riêng trên trình duyệt này. Khi đổi hồ sơ, bạn sẽ về trang chủ.</p>
          </div>
          <button type="button" className="profile-close" aria-label="Đóng hồ sơ" onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div className="profile-body">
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
            <input id="profile-name" type="text" placeholder="Nhập tên hiển thị" autoComplete="nickname" required maxLength={PROFILE_NAME_LIMIT} ref={input} value={name} onChange={(event) => setName(event.target.value)} />
            {profiles.length === 0 && <p className="ipa">Hồ sơ đầu tiên tiếp tục từ tiến độ khách đã có.</p>}
            <div className="row">
              <button type="submit" className="btn small">Tạo hồ sơ</button>
              {current && <button type="button" className="btn ghost small" onClick={() => changeProfile(() => null)}>Đăng xuất</button>}
            </div>
          </form>
          {error && <p className="profile-error bad" role="alert">{error}</p>}
        </div>
      </dialog>
    </>
  );
}

export default function ProfileMenu() {
  return useHydrated() ? <LocalProfileMenu /> : <button className="btn small account-button" type="button" disabled><UserIcon />Đăng nhập</button>;
}
