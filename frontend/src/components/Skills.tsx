import { useTranslations } from "next-intl";
import type { SkillGroup } from "@/data/Skills";

type Props = { groups: SkillGroup[] };

const icons = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons";

export default function Skills({ groups }: Props) {
  const t = useTranslations("skills");
  const categories = groups.filter(group => group.skills.length > 0);

  if (!categories.length) return null;

  return (
<section
  id="competences"
  className="wrap py-16"
  aria-labelledby="skills-title"
>      <h2 id="skills-title" className="text-center">{t("title")}</h2>
      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2">
        {categories.map(({ domain, skills }) => (
          <article
            key={domain}
            className="rounded-2xl border border-current/15 bg-(--surface) p-6 text-left transition-shadow hover:shadow-md md:odd:last:col-span-2"
          >
            <h3 className="mb-5 text-2xl text-(--ocean)">{t(domain)}</h3>
            <ul className="flex flex-wrap gap-3">
              {skills.map(({ name, icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-lg bg-(--mist) px-3 py-2 text-base"
                >
                  {icon && (
                    <span
                      aria-hidden="true"
                      className="size-7 shrink-0 rounded-md bg-white bg-size-[75%] bg-center bg-no-repeat"
                      style={{ backgroundImage: `url(${icons}/${icon}/${icon}-original.svg)` }}
                    />
                  )}
                  {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
