import { useLocale, useTranslations } from "next-intl";
import type { Project } from "@/data/Projects";

type Props = { projects: Project[] };

export default function FeaturedProjects({ projects }: Props) {
  const t = useTranslations();
  const locale = useLocale() === "fr" ? "fr" : "en";
  const featured = projects.filter((project) => project.featured);

  if (featured.length === 0) return <p>{t("empty")}</p>;

  return (
    <div className="mx-auto mt-12 max-w-4xl divide-y border-y text-left">
      {featured.map((project, index) => {
        const text = project.content[locale];
        const proof = project.proofUrl?.trim();

        return (
          <article key={project.slug} className="flex gap-4 py-10 sm:gap-10">
            <span aria-hidden="true" className="text-2xl italic text-(--ocean)">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 space-y-4">
              <h3 className="text-3xl sm:text-4xl">{project.name}</h3>
              <p className="text-lg text-(--ocean)">
                {project.fictional && <strong>{t("featured.fictional")} · </strong>}
                {t(`featured.${project.status}`)}
              </p>
              <p>{text.summary}</p>
              <p>
                <strong className="block">{t("featured.contribution")}</strong>
                {text.contribution}
              </p>
              <p className="italic">{project.technologies.join(" · ")}</p>
              {proof && (
                <a className="inline-block underline underline-offset-4" href={proof}>
                  {t("featured.proof")}<span className="sr-only"> — {project.name}</span>
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
