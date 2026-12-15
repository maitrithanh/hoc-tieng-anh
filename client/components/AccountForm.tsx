"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { authenticate, type Account, type AccountMode } from "@/lib/account";
import AccountAvatar from "./AccountAvatar";
import { Input } from "./ui/input";

export default function AccountForm({ mode, onSuccess, onCancel }: { mode: AccountMode; onSuccess: (account: Account) => void; onCancel: () => void }) {
  const registering = mode === "register";
  const avatarInput = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!avatarInput.current?.files?.length) data.delete("avatar");
    setBusy(true);
    setError("");
    try {
      onSuccess(await authenticate(mode, data));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Hãy thử lại.");
      setBusy(false);
    }
  }

  return (
    <form className="account-form" onSubmit={submit}>
      {registering && (
        <div className="account-photo-picker">
          {preview ? (
            <Image className="account-photo-preview" src={preview} width={54} height={54} alt="Ảnh đã chọn" unoptimized />
          ) : <AccountAvatar />}
          <div className="account-photo-controls">
            <div className="account-photo-buttons">
              <input
                id="account-avatar-file"
                className="sr-only account-photo-input"
                ref={avatarInput}
                type="file"
                name="avatar"
                accept="image/jpeg,image/png,image/webp"
                aria-describedby={preview ? "account-avatar-help" : undefined}
                disabled={busy}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  setPreview(file ? URL.createObjectURL(file) : "");
                }}
              />
              <label htmlFor="account-avatar-file" className="btn ghost">{preview ? "Chọn ảnh khác" : "Tải ảnh đại diện"}</label>
              {preview && <button type="button" className="btn ghost" disabled={busy} onClick={() => {
                if (avatarInput.current) avatarInput.current.value = "";
                setPreview("");
              }}>Bỏ ảnh</button>}
            </div>
            {preview && <p id="account-avatar-help">JPG, PNG hoặc WebP · tối đa 2 MB</p>}
          </div>
        </div>
      )}
      {registering && <label>Tên hiển thị<Input name="name" autoComplete="name" required maxLength={100} /></label>}
      <label>Email<Input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
      <label>Mật khẩu<Input name="password" type="password" autoComplete={registering ? "new-password" : "current-password"} required minLength={registering ? 8 : undefined} maxLength={128} /></label>
      {registering && <label>Nhập lại mật khẩu<Input name="password_confirmation" type="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>}
      {error && <p className="bad" role="alert">{error}</p>}
      <div className="row button-row">
        <button className="btn" type="submit" disabled={busy}>{busy ? "Đang xử lý…" : registering ? "Đăng ký" : "Đăng nhập"}</button>
        <button className="btn ghost" type="button" disabled={busy} onClick={onCancel}>Quay lại</button>
      </div>
    </form>
  );
}
