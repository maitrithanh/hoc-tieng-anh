import { courseSections, isCurrentSection } from "./destinations";
import NavLink from "./NavLink";

export default function DesktopNavigation({ home, path }: { home: string; path: string }) {
  return (
    <nav className="desktop-navigation" aria-label="Chính">
      {courseSections.filter(({ path: section }) => section !== "/tien-do").map(({ path: section, label }) => (
        <NavLink key={section} href={`${home}${section}`} current={isCurrentSection(path, section)}>{label}</NavLink>
      ))}
    </nav>
  );
}
