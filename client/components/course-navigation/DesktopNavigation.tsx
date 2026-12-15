import Link from "next/link";
import { courseSections, isCurrentSection } from "./destinations";

export default function DesktopNavigation({ home, path }: { home: string; path: string }) {
  return (
    <nav className="desktop-navigation" aria-label="Chính">
      {courseSections.filter(({ path: section }) => section !== "/tien-do").map(({ path: section, label }) => (
        <Link key={section} href={`${home}${section}`} aria-current={isCurrentSection(path, section) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
