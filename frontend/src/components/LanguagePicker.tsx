"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function LanguagePicker() {
  const locale = useLocale();
  const t = useTranslations();
  const router = useRouter();

  return (
    <select
      aria-label={t("language")}
      className="border bg-(--bar) px-1 py-2 text-base text-white"
      value={locale}
      onChange={(event) => {
        document.cookie = `portfolio.locale=${event.currentTarget.value}; Path=/; Max-Age=31536000; SameSite=Lax`;
        router.refresh();
      }}
    >
      <option value="fr">FR</option>
      <option value="en">EN</option>
    </select>
  );
}
