import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { coursePath, type Language } from "@/lib/languages";
import { CourseLinkLoading } from "./AtlasCatalog";
import { LearningAction, LearningBadge } from "./LearningState";
import Mascot from "./Mascot";

export function AtlasHero() {
  return (
    <div className="atlas-hero">
      <div className="atlas-copy">
        <h1>Mỗi ngôn ngữ, <em>một thế giới</em></h1>
        <p>Chọn một khóa học và bắt đầu theo nhịp của bạn.</p>
        <a className="btn atlas-cta" href="#chon-ngon-ngu">
          Xem các khóa học <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="atlas-scene" aria-hidden="true">
        <div className="atlas-contours" />
        <div className="atlas-scene-art">
          <Image
            src="/atlas/atlas-papercraft.webp"
            alt=""
            width={1281}
            height={854}
            sizes="(max-width: 500px) 96vw, (max-width: 755px) 490px, (max-width: 1350px) 60vw, 800px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}

export function LanguageCard({ language, index }: { language: Language; index: number }) {
  return (
    <li className="atlas-slot" style={{ "--atlas-order": index } as CSSProperties}>
      <Link
        className="language-card"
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
      </Link>
    </li>
  );
}
