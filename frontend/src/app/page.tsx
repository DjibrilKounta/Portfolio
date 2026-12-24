import FeaturedProjects from "@/components/FeaturedProjects";
import { projects } from "@/data/Projects";
import { useTranslations } from "next-intl";
import ButtonLink from "@/components/ButtonLink";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  const t = useTranslations();

  return (
    <>
      <section className="wrap intro">
        <div aria-hidden="true" className="monogram">
          DK
        </div>

        <div>
          <p className="flex items-center gap-8 text-2xl">
            {t("hello")} 👋
            <span className="grow border-t" />
          </p>

          <h1>
            {t.rich("intro", {
              em: (text) => <em>{text}</em>,
            })}
          </h1>

          <p>{t("bio")}</p>

          <div className="mt-10 text-center">
            <ButtonLink href="#projets">
              {t("view")}
            </ButtonLink>
          </div>
        </div>
      </section>

      <WaveDivider
        variant="wide"
        className="text-(--surface)"
      />

      <section
        id="projets"
        aria-labelledby="titre-projets"
        className="bg-(--surface)"
      >
        <div className="wrap py-16 text-center">
          <h2 id="titre-projets">
            {t("featured.title")}
          </h2>

          <FeaturedProjects projects={projects} />
        </div>

        <WaveDivider
          variant="arc"
          className="text-(--deep)"
        />
      </section>

      <div className="bg-(--deep) py-16 text-center text-white">
        <ButtonLink href="#accueil">
          {t("top")}
        </ButtonLink>
      </div>
    </>
  );
}