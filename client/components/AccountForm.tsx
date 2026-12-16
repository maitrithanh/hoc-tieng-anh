"use client";

import Image from "next/image";
import PaperIcon from "@/components/PaperIcon";
import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import { authenticate, type Account, type AccountMode } from "@/lib/account";
import AccountAvatar from "./AccountAvatar";
import { Input } from "./ui/input";

export default function AccountForm({ mode, email, onEmailChange, busy, onBusyChange, onSuccess }: {
  mode: AccountMode;
  email: string;
  onEmailChange: (email: string) => void;
  busy: boolean;
  onBusyChange: (busy: boolean) => void;
  onSuccess: (account: Account) => void;
}) {
  const registering = mode === "register";
  const id = useId();
  const avatarInput = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    if (!avatarInput.current?.files?.length) data.delete("avatar");
    onBusyChange(true);
    setError("");

    try {
      onSuccess(await authenticate(mode, data));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Hãy thử lại.");
      onBusyChange(false);
    }
  }

  return (
    <form className="account-form" onSubmit={submit} aria-busy={busy}>
      {registering && (
        <div className="account-photo-picker">
          {preview ? (
            <Image className="account-photo-preview" src={preview} width={72} height={72} alt="Ảnh đã chọn" unoptimized />
          ) : <AccountAvatar />}
          <div className="account-photo-controls">
            <p>Ảnh đại diện</p>
            <div className="account-photo-buttons">
              <input
                id={`${id}-avatar`}
                className="sr-only account-photo-input"
                ref={avatarInput}
                type="file"
                name="avatar"
                accept="image/jpeg,image/png,image/webp"
                aria-describedby={`${id}-avatar-help`}
                disabled={busy}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  setPreview(file ? URL.createObjectURL(file) : "");
                }}
              />
              <label htmlFor={`${id}-avatar`} className="account-photo-action"><PaperIcon name="camera" /> {preview ? "Chọn ảnh khác" : "Tải ảnh lên"}</label>
              {preview && <button type="button" className="account-photo-action" disabled={busy} onClick={() => {
                if (avatarInput.current) avatarInput.current.value = "";
                setPreview("");
              }}>Bỏ ảnh</button>}
            </div>
            <small id={`${id}-avatar-help`}>JPG, PNG hoặc WebP · tối đa 2 MB</small>
          </div>
        </div>
      )}
      {registering && (
        <label className="account-field">
          Tên hiển thị
          <span className="account-control"><PaperIcon name="user" /><Input name="name" placeholder="Ví dụ: Nguyễn Văn An" autoComplete="name" required maxLength={100} /></span>
        </label>
      )}
      <label className="account-field">
        Email
        <span className="account-control"><PaperIcon name="mail" /><Input name="email" type="email" placeholder="ban@example.com" autoComplete="username" required maxLength={254} value={email} onChange={(event) => onEmailChange(event.target.value)} /></span>
      </label>
      <div className="account-field">
        <label htmlFor={`${id}-password`}>Mật khẩu</label>
        <div className="account-control account-password">
          <PaperIcon name="lock" />
          <Input id={`${id}-password`} name="password" type={visible ? "text" : "password"} placeholder={registering ? "Tối thiểu 8 ký tự" : "Nhập mật khẩu"} autoComplete={registering ? "new-password" : "current-password"} required minLength={registering ? 8 : undefined} maxLength={128} aria-describedby={registering ? `${id}-password-help` : undefined} />
          <button className="account-password-toggle" type="button" aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"} onClick={() => setVisible(!visible)}>
            {visible ? <PaperIcon name="eye-off" /> : <PaperIcon name="eye" />}
          </button>
        </div>
        {registering && <span className="account-field-help" id={`${id}-password-help`}>Ít nhất 8 ký tự.</span>}
      </div>
      {registering && (
        <label className="account-field">
          Nhập lại mật khẩu
          <span className="account-control"><PaperIcon name="lock" /><Input name="password_confirmation" type={visible ? "text" : "password"} placeholder="Nhập lại mật khẩu" autoComplete="new-password" required minLength={8} maxLength={128} /></span>
        </label>
      )}
      {error && <p className="account-form-error" role="alert"><PaperIcon name="error" />{error}</p>}
      <button type="submit" className="btn account-submit" disabled={busy}>{busy ? "Đang xử lý…" : registering ? "Đăng ký" : "Đăng nhập"}<PaperIcon name="arrow-right" /></button>
    </form>
  );
}
