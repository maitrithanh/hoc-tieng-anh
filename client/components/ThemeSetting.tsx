"use client";

import { useState } from "react";
import PaperIcon from "@/components/PaperIcon";

const OPTIONS = [
  { value: "light", label: "Sáng", icon: "sun" },
  { value: "dark", label: "Tối", icon: "moon" },
] as const;

export default function ThemeSetting() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  function choose(value: string) {
    setTheme(value);
    // eslint-disable-next-line react-hooks/immutability -- đặt theme lên <html> là việc cố ý
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("lentrinh-theme", value);
    } catch {}
  }

  return (
    <div className="theme-section">
      <h3 className="profile-local-heading" id="theme-setting-title">Giao diện</h3>
      <div className="theme-setting" role="radiogroup" aria-labelledby="theme-setting-title">
        {OPTIONS.map(({ value, label, icon }) => (
          <button key={value} type="button" role="radio" aria-checked={theme === value} onClick={() => choose(value)}>
            <PaperIcon name={icon} /> {label}
          </button>
        ))}
      </div>
    </div>
  );
}
