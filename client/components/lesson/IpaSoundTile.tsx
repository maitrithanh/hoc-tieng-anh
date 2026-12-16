"use client";

import * as m from "motion/react-m";
import { useRef, useState } from "react";
import PaperIcon from "@/components/PaperIcon";
import { speak } from "@/components/SayButton";

/** Thẻ âm: chạm để nghe từ mẫu; khi đang đọc thì sáng lên và loa nhấp nhô. Nhấn (lún xuống) do GestureMotion lo. */
export default function IpaSoundTile({ sound, word, transcription }: { sound: string; word: string; transcription: string }) {
  const [playing, setPlaying] = useState(false);
  const run = useRef(0); // chặn sự kiện "kết thúc" của lần đọc cũ khi bấm lại liên tiếp

  function play() {
    const id = ++run.current;
    const stop = () => run.current === id && setPlaying(false);
    setPlaying(speak(word, 0.95, "en-GB", stop));
    window.setTimeout(stop, 4000); // một số trình duyệt không có giọng đọc nên không bao giờ báo "kết thúc"
  }

  return (
    <button
      type="button"
      className="ipa-sound-card"
      data-playing={playing || undefined}
      aria-label={`Nghe ${word}, âm /${sound}/, phiên âm /${transcription}/`}
      onClick={play}
    >
      <strong className="ipa-symbol">/{sound}/</strong>
      <b lang="en-GB">{word}</b>
      <span className="ipa ipa-symbol">/{transcription}/</span>
      <m.span className="ipa-sound-icon" aria-hidden="true" animate={playing ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={playing ? { duration: 0.6, repeat: Infinity } : { duration: 0.15 }}>
        <PaperIcon name="volume" size={15} />
      </m.span>
    </button>
  );
}
