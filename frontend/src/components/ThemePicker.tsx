"use client";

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
  return (
    <select
      aria-label="Thème"
      className="border border-white/50 bg-(--bar) px-2 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2"
      ref={(select) => {
        if (select) select.value = document.documentElement.dataset.theme ?? "system";
      }}
      onChange={(event) => applyTheme(event.currentTarget.value)}
    >
      <option value="system">Système</option>
      <option value="light">Clair</option>
      <option value="dark">Sombre</option>
    </select>
  );
}
