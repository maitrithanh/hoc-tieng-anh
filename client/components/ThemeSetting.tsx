"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

const OPTIONS = [
  { value: "light", label: "Sáng", Icon: SunIcon },
  { value: "dark", label: "Tối", Icon: MoonIcon },
] as const;

export default function ThemeSetting() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  function choose(value: string) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem("lentrinh-theme", value);
    } catch {}
  }

  return (
    <div className="theme-section">
      <h3 className="profile-local-heading" id="theme-setting-title">Giao diện</h3>
      <div className="theme-setting" role="radiogroup" aria-labelledby="theme-setting-title">
        {OPTIONS.map(({ value, label, Icon }) => (
          <button key={value} type="button" role="radio" aria-checked={theme === value} onClick={() => choose(value)}>
            <Icon aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
    </div>
  );
}
