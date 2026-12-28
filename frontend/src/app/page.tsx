import Image from "next/image";
import FeaturedProjects from "@/components/FeaturedProjects";
import { projects } from "@/data/Projects";
import Skills from "@/components/Skills";
import { skillGroups } from "@/data/Skills";
import Journey from "@/components/Journey";
import { experiences, education } from "@/data/Journey";
import { useTranslations } from "next-intl";
import ButtonLink from "@/components/ButtonLink";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  const t = useTranslations();

  return (
    <>
      <section className="wrap intro">
        <Image
          className="portrait"
          src="/images/profil.jpeg"
          alt={t("portraitAlt")}
          width={1254}
          height={1254}
          sizes="(max-width: 48rem) 14rem, 34vw"
          loading="eager"
        />

        <div className="intro-content">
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
          <p className="mt-4">{t("availability")}</p>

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

        <WaveDivider variant="arc" className="text-(--mist)" />
      </section>

      <Skills groups={skillGroups} />

      <WaveDivider variant="wide" className="text-(--surface)" />
      <Journey experiences={experiences} education={education} />

      <WaveDivider variant="arc" className="bg-(--surface) text-(--deep)" />
      <div className="bg-(--deep) py-16 text-center text-white">
        <ButtonLink href="#accueil">
          {t("top")}
        </ButtonLink>
      </div>
    </>
  );
}
