"use client";

import { XIcon } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode, type RefObject } from "react";
import "@/app/entry-dialog.css";

type Props = {
  dialog: RefObject<HTMLDialogElement | null>;
  variant: "account" | "placement";
  title: string;
  description: string;
  art: ReactNode;
  children: ReactNode;
  onDismiss: () => void;
};

export default function EntryDialog({ dialog, variant, title, description, art, children, onDismiss }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!panel.open) panel.showModal();
    panel.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [dialog, title]);

  function dismiss() {
    dialog.current?.close();
    onDismiss();
  }

  return (
    <dialog ref={dialog} className={`entry-dialog ${variant}-dialog`} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onCancel={(event) => {
      if (event.target !== event.currentTarget) return; // `cancel` của <input type="file"> cũng nổi bọt lên đây
      event.preventDefault();
      dismiss();
    }}>
      <div className="entry-layout">
        <div className="entry-art">{art}</div>
        <div className="entry-content">
          <h2 className="entry-title" id={`${id}-title`} ref={heading} tabIndex={-1}>{title}</h2>
          <p className="entry-description" id={`${id}-description`}>{description}</p>
          {children}
        </div>
        <button className="btn ghost icon-button entry-close" type="button" aria-label="Đóng" onClick={dismiss}>
          <XIcon aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
