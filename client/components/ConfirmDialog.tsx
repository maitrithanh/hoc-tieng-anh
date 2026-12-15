"use client";

import { TriangleAlertIcon } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  title: string;
  confirmText: string;
  children: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
};

/** Hộp xác nhận cho thao tác không hoàn tác được: nói rõ hậu quả, nút xác nhận màu đỏ. */
export default function ConfirmDialog({ open, title, confirmText, children, onConfirm, onCancel }: Props) {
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
        onCancel();
      }}
      onClick={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
      <div className="confirm-icon" aria-hidden="true"><TriangleAlertIcon /></div>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="confirm-body" id={`${id}-body`}>{children}</div>
      <div className="confirm-actions">
        <button type="button" className="btn ghost" autoFocus onClick={onCancel}>Huỷ</button>
        <button type="button" className="btn danger" onClick={onConfirm}>{confirmText}</button>
      </div>
    </dialog>
  );
}
