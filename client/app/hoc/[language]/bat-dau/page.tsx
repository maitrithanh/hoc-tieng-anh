import type { Metadata } from "next";
import Onboarding from "@/components/onboarding/Onboarding";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import "@/app/onboarding.css";

export const metadata: Metadata = { title: "Bắt đầu" };

export default async function GetStarted({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const outline = await getCourseOutline(language.code);
  const levels = outline.map(({ id, name, lessons }) => ({ id, name, first: lessons[0] ? { id: lessons[0].id, title: lessons[0].t } : null }));
  return (
    <div className="wrap">
      <Onboarding levels={levels} />
    </div>
  );
}
