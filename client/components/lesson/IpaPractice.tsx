"use client";
import { ArrowDownIcon, ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import CourseResource from "@/components/course/CourseResource";
import IpaListening from "./IpaListening";
import IpaSoundTile from "./IpaSoundTile";
import Quiz from "@/components/Quiz";
import type { IpaData } from "@/lib/types";

export default function IpaPractice() {
  return (
    <CourseResource<IpaData> path="/api/courses/en/ipa">
      {(data) => <Practice {...data} />}
    </CourseResource>
  );
}

function Practice({ groups, pairs }: IpaData) {
  return (
    <div>
      <header className="page-heading ipa-hero">
        <div>
          <h1>Luyện IPA tiếng Anh</h1>
          <p>Chạm vào từng thẻ âm để nghe từ mẫu theo giọng Anh-Anh.</p>
          <a className="ipa-chart-link" href="#ipa-chart-title">Tra bảng âm <ArrowDownIcon size={15} aria-hidden="true" /></a>
        </div>
        <div className="ipa-hero-art" aria-hidden="true">
          <Image src="/ipa/paper-phonetics.webp" alt="" width={780} height={520} loading="eager" unoptimized />
        </div>
      </header>
      <div className="ipa-practice-grid">
        <section aria-labelledby="ipa-listen-title">
          <div className="ipa-section-heading">
            <h2 id="ipa-listen-title">Nghe và phân biệt âm</h2>
            <Image src="/ipa/listening.webp" alt="" width={360} height={270} unoptimized />
          </div>
          <IpaListening pairs={pairs} />
        </section>
        <section aria-labelledby="ipa-chart-title">
          <div className="ipa-section-heading">
            <h2 id="ipa-chart-title">Bảng âm IPA</h2>
          </div>
          <div className="ipa-chart">
            {groups.map(({ id, title, sounds }, index) => (
              <details key={id} data-group={id} open={index === 0}>
                <summary>
                  <Image src={`/ipa/${id}.webp`} alt="" width={360} height={270} unoptimized />
                  <span>{title} <small className="ipa">{sounds.length} âm</small></span>
                  <ChevronDownIcon className="ipa-group-arrow" size={18} aria-hidden="true" />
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
      </div>
      <section aria-labelledby="ipa-quiz-title">
        <h2 id="ipa-quiz-title">Đọc phiên âm và chọn từ</h2>
        <Quiz spec={{ kind: "ipa" }} submitText="Xem kết quả" />
      </section>
    </div>
  );
}
