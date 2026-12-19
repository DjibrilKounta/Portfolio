"use client";

import { useTranslations } from "next-intl";

function applyTheme(theme: string) {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;

  try {
    if (theme === "system") localStorage.removeItem("portfolio.theme");
    else localStorage.setItem("portfolio.theme", theme);
  } catch {
    // Le thème reste actif sur la page même si le stockage est bloqué.
  }
}

export default function ThemePicker() {
  const t = useTranslations();
  return (
    <select
      aria-label={t("theme")}
      className="border border-white/50 bg-(--bar) px-2 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2"
      ref={(select) => {
        if (select) select.value = document.documentElement.dataset.theme ?? "system";
      }}
      onChange={(event) => applyTheme(event.currentTarget.value)}
    >
      <option value="system">{t("system")}</option>
      <option value="light">{t("light")}</option>
      <option value="dark">{t("dark")}</option>
    </select>
  );
}
