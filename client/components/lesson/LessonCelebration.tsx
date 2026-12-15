import { Check } from "lucide-react";
import Mascot from "@/components/Mascot";

export default function LessonCelebration({ mascot = false }: { mascot?: boolean }) {
  return (
    <span className="lesson-celebration" aria-hidden="true">
      {mascot ? (
        <Mascot className="lesson-celebration-mascot" pose="celebrating" />
      ) : (
        <span className="lesson-celebration-check"><Check size={14} strokeWidth={3} /></span>
      )}
      <span className="lesson-paper-burst">
        <i /><i /><i /><i /><i /><i />
      </span>
    </span>
  );
}
