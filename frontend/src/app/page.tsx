import { useTranslations } from "next-intl";
import LanguagePicker from "@/components/LanguagePicker";
import ThemePicker from "@/components/ThemePicker";
import ButtonLink from "@/components/ButtonLink";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  const t = useTranslations();
  return (
    <main>
      <header id="accueil">
        <nav aria-label={t("nav")} className="bg-(--bar) text-white">
          <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
            <strong className="mr-auto text-xl sm:text-2xl">Djibril Kounta</strong>
            <a href="#projets" className="py-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                {t("projects")}
            </a>
              <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
                <ThemePicker />
                <LanguagePicker />
              </div>
          </div>
        </nav>
        <div className="wrap intro">
          <div aria-hidden="true" className="monogram">DK</div>
          <div>
            <p className="flex items-center gap-8 text-2xl">
              {t("hello")} 👋 <span className="grow border-t" />
            </p>
            <h1>
              {t.rich("intro", { em: (text) => <em>{text}</em> })}
            </h1>
            <p>{t("bio")}</p>
            <div className="mt-10 text-center">
              <ButtonLink href="#projets">{t("view")}</ButtonLink>
            </div>
          </div>
        </div>
      </header>

      <WaveDivider variant="wide" className="text-(--surface)" />
      <section id="projets" aria-labelledby="titre-projets" className="bg-(--surface)">
        <div className="wrap py-16 text-center">
          <h2 id="titre-projets">{t("projects")}</h2>
          <p>{t("empty")}</p>
        </div>
        <WaveDivider variant="arc" className="text-(--deep)" />
      </section>
      <div className="bg-(--deep) py-16 text-center text-white">
        <ButtonLink href="#accueil">{t("top")}</ButtonLink>
      </div>
      <footer className="bg-(--bar) py-4 text-white">
        <div className="wrap flex flex-col items-center gap-1 text-center px-12 sm:flex-row sm:justify-between">
          <span className="text-xl">Djibril Kounta</span>
          <span className="text-base">{t("role")}</span>
        </div>
      </footer>
    </main>
  );
}
