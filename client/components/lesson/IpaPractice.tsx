"use client";
import DetailsIcon from "@/components/DetailsIcon";
import PaperIcon from "@/components/PaperIcon";
import Image from "next/image";
import CourseResource from "@/components/course/CourseResource";
import IpaListening from "./IpaListening";
import IpaSoundTile from "./IpaSoundTile";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import FlowStages from "@/components/flow/FlowStages";
import Mascot from "@/components/Mascot";
import { coursePath } from "@/lib/languages";
import { STAGES } from "@/lib/lesson-flow";
import Quiz from "@/components/Quiz";
import type { IpaData } from "@/lib/types";

export default function IpaPractice() {
  return (
    <CourseResource<IpaData> path="/api/courses/en/ipa">
      {(data) => <Practice {...data} />}
    </CourseResource>
  );
}

const NEXT = ["Tiếp: Luyện nghe", "Tiếp: Kiểm tra", "Xem kết quả"];
const HINT = [
  "Chạm vào từng thẻ để nghe từ mẫu. Làm quen các nhóm âm trước khi luyện.",
  "Nghe từ rồi chọn đúng âm bạn nghe được. Không tính điểm, cứ thử thoải mái.",
  "Đọc phiên âm và chọn từ đúng. Bài này cho ra điểm ở bước cuối.",
  "",
];

/** Luồng học IPA: mỗi lúc chỉ một bước (Học → Luyện tập → Kiểm tra → Kết quả), để người học luôn biết mình đang ở đâu và làm gì tiếp. */
function Practice({ groups, pairs }: IpaData) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState<{ score: number; total: number } | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const stages = STAGES.map(({ key, label }, i) => ({ key, label, onSelect: () => setStep(i) }));
  const go = (to: number) => () => setStep(to);

  return (
    <div ref={top} className="ipa-flow">
      <FlowStages stages={stages} current={step} label="Các bước luyện IPA" />
      <p className="flow-count">Bước {step + 1}/4 · {STAGES[step].label}</p>
      {HINT[step] && <p className="ipa-flow-hint">{HINT[step]}</p>}

      {step === 0 && (
        <section aria-labelledby="ipa-chart-title">
          <h2 id="ipa-chart-title" className="sr-only">Bảng âm IPA</h2>
          <div className="ipa-chart">
            {groups.map(({ id, title, sounds }, index) => (
              <details key={id} data-group={id} open={index === 0}>
                <summary>
                  <Image src={`/ipa/${id}.webp`} alt="" width={360} height={270} unoptimized />
                  <span>{title} <small className="ipa">{sounds.length} âm</small></span>
                  <DetailsIcon rotate={180} className="details-icon"><PaperIcon name="chevron-down" className="ipa-group-arrow" size={18} /></DetailsIcon>
                </summary>
                <ul className="ipa-sound-list" role="list">
                  {sounds.map(([sound, word, transcription]) => (
                    <li key={sound}>
                      <IpaSoundTile sound={sound} word={word} transcription={transcription} />
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="ipa">Tham khảo <a href="https://dictionary.cambridge.org/help/phonetics.html">bảng ký hiệu của Cambridge Dictionary</a>.</p>
        </section>
      )}

      {step === 1 && (
        <section aria-labelledby="ipa-listen-title" className="ipa-flow-narrow">
          <div className="ipa-section-heading">
            <h2 id="ipa-listen-title">Nghe và phân biệt âm</h2>
            <Image src="/ipa/listening.webp" alt="" width={360} height={270} unoptimized />
          </div>
          <IpaListening pairs={pairs} />
        </section>
      )}

      {step === 2 && (
        <section aria-labelledby="ipa-quiz-title" className="ipa-flow-narrow">
          <h2 id="ipa-quiz-title">Đọc phiên âm và chọn từ</h2>
          <Quiz spec={{ kind: "ipa" }} submitText="Nộp bài" onDone={(value, marks) => { setScore({ score: value, total: marks.length }); setStep(3); }} />
        </section>
      )}

      {step === 3 && (
        <section className="card lesson-result ipa-result" data-passed={score && score.score / score.total >= 0.6 ? "" : undefined} aria-labelledby="ipa-result-title">
          <Mascot className="lesson-result-mascot" pose={score && score.score / score.total >= 0.6 ? "celebrating" : "reading"} />
          <div className="lesson-result-body">
            <h2 id="ipa-result-title">{score ? `Bạn đúng ${score.score}/${score.total} câu` : "Chưa có kết quả"}</h2>
            <p>{!score ? "Hãy làm bài kiểm tra ở bước 3 để xem mình đang ở đâu."
              : score.score / score.total >= 0.6 ? "Tốt lắm! Bạn đã nắm được các âm chính. Luyện thêm mỗi ngày để nhớ lâu."
              : "Chưa đạt 60%. Ôn lại bảng âm và luyện nghe một lượt rồi thử lại."}</p>
            <div className="row button-row">
              {score && score.score / score.total >= 0.6
                ? <Link className="btn" href={coursePath("en", "/lo-trinh")}>Về lộ trình <PaperIcon name="arrow-right" /></Link>
                : <button type="button" className="btn" onClick={go(score ? 0 : 2)}>{score ? "Ôn lại bảng âm" : "Làm bài kiểm tra"}</button>}
              <button type="button" className="btn ghost" onClick={go(2)}>{score ? "Làm lại bài kiểm tra" : "Quay lại"}</button>
            </div>
          </div>
        </section>
      )}

      {step < 3 && (
        <div className="flow-actions">
          {step > 0 ? <button type="button" className="btn ghost" onClick={go(step - 1)}><PaperIcon name="arrow-left" /> Quay lại</button> : <span />}
          {step < 2 && <button type="button" className="btn" onClick={go(step + 1)}>{NEXT[step]} <PaperIcon name="arrow-right" /></button>}
        </div>
      )}
    </div>
  );
}
