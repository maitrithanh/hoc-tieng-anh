"use client";

import { ArrowRightIcon, Clock3Icon, ListChecksIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { coursePath, languageNameInSentence } from "@/lib/languages";
import { useCourse } from "./CourseContext";
import EntryDialog from "./EntryDialog";
import Mascot from "./Mascot";
import ExamBadge from "./exam/ExamBadge";

export default function PlacementOnboarding({ questionCount, onChoose }: {
  questionCount: number;
  onChoose: (choice: "exam" | "study") => void;
}) {
  const course = useCourse();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <EntryDialog dialog={dialog} variant="placement"
      title="Bạn muốn thử sức trước khi học?"
      description={`Làm bài xếp lớp để tìm điểm bắt đầu phù hợp cho lộ trình ${languageNameInSentence(course.name)} của bạn.`}
      onDismiss={() => onChoose("study")}
      art={<>
        <Mascot className="entry-mascot" pose="exam" />
        <div className="placement-art-badges" aria-hidden="true">
          <ExamBadge level="a1" size={68} />
          <ExamBadge level="b1" size={76} />
          <ExamBadge level="c2" size={68} />
        </div>
      </>}
    >
      <ul className="placement-facts" aria-label="Thông tin bài xếp lớp">
        <li><ListChecksIcon aria-hidden="true" /> {questionCount} câu</li>
        <li><Clock3Icon aria-hidden="true" /> 12 phút</li>
      </ul>
      <p className="placement-range">Nhận gợi ý cấp độ và xem huy hiệu {course.range} sau khi nộp bài.</p>
      <div className="placement-actions">
        <Link className="btn" href={coursePath(course.code, "/bai-thi/xep-lop")} onNavigate={() => {
          dialog.current?.close();
          onChoose("exam");
        }}>Làm bài xếp lớp <ArrowRightIcon aria-hidden="true" /></Link>
        <button type="button" className="btn ghost" onClick={() => {
          dialog.current?.close();
          onChoose("study");
        }}>Bắt đầu học</button>
      </div>
    </EntryDialog>
  );
}
