import type { Metadata } from "next";
import AchievementNotice from "@/components/AchievementNotice";
import { CourseProvider } from "@/components/CourseContext";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import RememberLanguage from "@/components/RememberLanguage";
import { requireLanguage } from "@/lib/course-page";
import { LANGUAGES } from "@/lib/languages";

export const dynamicParams = false;
export const dynamic = "force-dynamic";
export const generateStaticParams = () => LANGUAGES.map(({ code }) => ({ language: code }));

export async function generateMetadata({ params }: LayoutProps<"/hoc/[language]">): Promise<Metadata> {
  const language = requireLanguage((await params).language);
  return { title: language.name, description: language.description };
}

export default async function CourseLayout({ children, params }: LayoutProps<"/hoc/[language]">) {
  const language = requireLanguage((await params).language);
  return (
    <CourseProvider key={language.code} language={language}>
      <div className="course-shell" data-course={language.code}>
        <RememberLanguage />
        <Nav />
        <main>{children}</main>
        <Footer language={language} />
        <AchievementNotice />
      </div>
    </CourseProvider>
  );
}
