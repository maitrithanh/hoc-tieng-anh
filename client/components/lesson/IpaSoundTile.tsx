"use client";

import { Volume2Icon } from "lucide-react";
import * as m from "motion/react-m";
import { speak } from "@/components/SayButton";

export default function IpaSoundTile({ sound, word, transcription }: { sound: string; word: string; transcription: string }) {
  return (
    <m.button
      type="button"
      className="ipa-sound-card"
      aria-label={`Nghe ${word}, âm /${sound}/, phiên âm /${transcription}/`}
      onClick={() => speak(word, 0.95, "en-GB")}
      whileTap={{ y: 2, rotate: -2, scale: 0.98 }}
    >
      <strong className="ipa-symbol">/{sound}/</strong>
      <b lang="en-GB">{word}</b>
      <span className="ipa ipa-symbol">/{transcription}/</span>
      <Volume2Icon className="ipa-sound-icon" size={15} aria-hidden="true" />
    </m.button>
  );
}
