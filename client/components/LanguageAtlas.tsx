import Image from "next/image";
import { coursePath, type Language } from "@/lib/languages";
import { rise, unfold, unfoldOnView } from "@/lib/motion";
import { CourseLinkLoading } from "./AtlasCatalog";
import { LearningAction, LearningBadge } from "./LearningState";
import Mascot from "./Mascot";
import CourseEntryLink from "./CourseEntryLink";
import { MotionA, MotionDiv, MotionH1, MotionLi, MotionP } from "./motion";
import PaperIcon from "./PaperIcon";

export function AtlasHero() {
  return (
    <div className="atlas-hero">
      <div className="atlas-copy">
        <MotionH1 {...rise(0.55)}>Mỗi ngôn ngữ, <em>một thế giới</em></MotionH1>
        <MotionP {...rise(0.5, 0.065)}>Chọn một khóa học và bắt đầu theo nhịp của bạn.</MotionP>
        <MotionA className="btn atlas-cta" href="#chon-ngon-ngu" {...rise(0.46, 0.13)}>
          Xem các khóa học <PaperIcon name="arrow-down" />
        </MotionA>
      </div>
      <div className="atlas-scene" aria-hidden="true">
        <div className="atlas-contours" />
        <MotionDiv className="atlas-scene-art" {...unfold(0.035, 0.68)}>
          <Image
            src="/atlas/atlas-papercraft.webp"
            alt=""
            width={1281}
            height={854}
            sizes="(max-width: 500px) 96vw, (max-width: 755px) 490px, (max-width: 1350px) 60vw, 800px"
            loading="eager"
            fetchPriority="high"
          />
        </MotionDiv>
      </div>
    </div>
  );
}

export function LanguageCard({ language, index, disabled = false }: { language: Language; index: number; disabled?: boolean }) {
  return (
    <MotionLi className="atlas-slot" {...unfoldOnView(index)}>
      <CourseEntryLink
        code={language.code}
        whileHover={{ y: -5, rotate: -0.35 }}
        whileTap={{ scale: 0.985 }}
        whileFocus={{ y: -3 }}
        transition={{ duration: 0.2, ease: [0.2, 0.65, 0.25, 1] }}
        className={disabled ? "language-card is-disabled" : "language-card"}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        data-course={language.code}
        href={coursePath(language.code)}
        aria-labelledby={`atlas-course-${language.code}`}
        aria-describedby={`atlas-level-${language.code} atlas-description-${language.code}`}
      >
        <div className="atlas-card-art" aria-hidden="true">
          <Image
            className="atlas-card-landscape"
            src={`/atlas/${language.code}-papercraft.webp`}
            alt=""
            width={720}
            height={480}
            sizes="(max-width: 755px) 32vw, (max-width: 1350px) 28vw, 390px"
          />
          <Mascot className="atlas-card-mascot" pose="celebrating" variant={language.code} />
        </div>
        <div className="atlas-card-copy">
          <div className="atlas-card-heading">
            <h3 id={`atlas-course-${language.code}`}>{language.name}</h3>
            <span className="tag" id={`atlas-level-${language.code}`}>{language.range}</span>
          </div>
          <p className="language-native" lang={language.locale}>{language.nativeName}</p>
          <p className="atlas-card-description" id={`atlas-description-${language.code}`}>{language.description}</p>
          <span className="atlas-card-action">
            <LearningAction code={language.code} />
          </span>
        </div>
        <LearningBadge code={language.code} />
        <CourseLinkLoading />
      </CourseEntryLink>
    </MotionLi>
  );
}
