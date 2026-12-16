"use client";

import PaperIcon from "@/components/PaperIcon";
import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  title: string;
  confirmText: string;
  children: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  /** Khi nhấn Esc hoặc bấm ra ngoài; mặc định giống nút Huỷ. */
  onDismiss?: () => void;
  cancelText?: string;
  tone?: "danger" | "primary";
  icon?: ReactNode;
};

/** Hộp xác nhận cho thao tác không hoàn tác được: nói rõ hậu quả, nút xác nhận màu đỏ. */
export default function ConfirmDialog({ open, title, confirmText, children, onConfirm, onCancel, onDismiss = onCancel, cancelText = "Huỷ", tone = "danger", icon }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (open && !panel.open) panel.showModal();
    if (!open && panel.open) panel.close();
  }, [open]);

  return (
    <dialog ref={dialog} className="confirm-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-body`}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => { if (event.target === event.currentTarget) onDismiss(); }}>
      <div className="confirm-icon" aria-hidden="true" data-tone={tone}>{icon ?? <PaperIcon name="warning" />}</div>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="confirm-body" id={`${id}-body`}>{children}</div>
      <div className="confirm-actions">
        <button type="button" className="btn ghost" autoFocus onClick={onCancel}>{cancelText}</button>
        <button type="button" className={tone === "danger" ? "btn danger" : "btn"} onClick={onConfirm}>{confirmText}</button>
      </div>
    </dialog>
  );
}
