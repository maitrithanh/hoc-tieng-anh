import type { Ref } from "react";
import PaperIcon from "@/components/PaperIcon";
import ExamNavigator from "./ExamNavigator";

type PickerProps = {
  dialogRef: Ref<HTMLDialogElement>;
  answers: (string | null)[];
  marked: number[];
  current: number;
  busy: boolean;
  onSelect: (index: number) => void;
  onSubmit: () => void;
  onClose: () => void;
};

/** Danh sách câu hỏi dạng hộp thoại (màn hình nhỏ). */
export function ExamPicker({ dialogRef, answers, marked, current, busy, onSelect, onSubmit, onClose }: PickerProps) {
  return (
    <dialog className="exam-dialog exam-picker" aria-labelledby="exam-picker-title" ref={dialogRef}>
      <header className="exam-dialog-heading">
        <h2 id="exam-picker-title">Danh sách câu hỏi</h2>
        <button className="btn ghost icon-button" type="button" aria-label="Đóng danh sách câu hỏi" onClick={onClose}><PaperIcon name="close" /></button>
      </header>
      <ExamNavigator answers={answers} marked={marked} current={current} onSelect={onSelect} />
      <button className="btn" type="button" disabled={busy} onClick={onSubmit}>Nộp bài</button>
    </dialog>
  );
}

type ConfirmProps = { dialogRef: Ref<HTMLDialogElement>; unanswered: number; busy: boolean; onCancel: () => void; onConfirm: () => void };

export function ExamConfirm({ dialogRef, unanswered, busy, onCancel, onConfirm }: ConfirmProps) {
  return (
    <dialog className="exam-dialog" aria-labelledby="exam-confirm-title" ref={dialogRef}>
      <h2 id="exam-confirm-title">Nộp bài thi?</h2>
      <p>{unanswered ? `Bạn còn ${unanswered} câu chưa trả lời.` : "Bạn đã trả lời tất cả câu hỏi."} Kết quả và lời giải sẽ hiện sau khi chấm.</p>
      <div className="row button-row">
        <button className="btn ghost" type="button" onClick={onCancel}>Tiếp tục làm</button>
        <button className="btn" type="button" disabled={busy} onClick={onConfirm}>Xác nhận nộp</button>
      </div>
    </dialog>
  );
}
