import Link from "next/link";
import { useTranslations } from "next-intl";
import LanguagePicker from "@/components/LanguagePicker";
import ThemePicker from "@/components/ThemePicker";

export default function Header() {
  const t = useTranslations();

  return (
    <header id="accueil" className="bg-(--bar) text-white">
      <nav
        aria-label={t("nav")}
        className="wrap flex min-h-16 flex-wrap items-center justify-between gap-3 py-2"
      >
        <Link
          href="/"
          className="mr-auto text-xl font-bold sm:text-2xl
                     focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Djibril Kounta
        </Link>

        <Link
          href="/#projets"
          className="py-2 hover:underline
                     focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {t("projects")}
        </Link>

        <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
          <ThemePicker />
          <LanguagePicker />
        </div>
      </nav>
    </header>
  );
}