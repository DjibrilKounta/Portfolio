import { useLocale, useTranslations } from "next-intl";
import type { JourneyEntry } from "@/data/Journey";

type Props = {
  experiences: JourneyEntry[];
  education: JourneyEntry[];
};

type TimelineProps = {
  title: string;
  entries: JourneyEntry[];
  ongoing: string;
};

function Timeline({ title, entries, ongoing }: TimelineProps) {
  const locale = useLocale();
  const language = locale.startsWith("fr") ? "fr" : "en";
  const monthYear = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  function formatDate(value: string) {
    return value.length === 4 ? value : monthYear.format(new Date(value + "-01T00:00:00Z"));
  }

  return (
    <div>
      <h3 className="mb-6 text-2xl text-(--ocean)">{title}</h3>
      <ol>
        {entries.map(({ id, start, end, content }) => {
          const item = content[language];
          return (
            <li key={id} className="group relative pb-8 pl-7 last:pb-0">
              <span aria-hidden="true" className="absolute top-3 -bottom-3 group-last:hidden left-1.5 w-px bg-(--ocean) opacity-40" />
              <span aria-hidden="true" className="absolute top-2 left-0 size-3 rounded-full bg-(--ocean)" />
              <p className="text-base font-medium text-(--ocean)">
                <time dateTime={start}>{formatDate(start)}</time>
                {" – "}
                {end ? <time dateTime={end}>{formatDate(end)}</time> : ongoing}
              </p>
              <h4 className="mt-1 text-xl font-semibold">{item.title}</h4>
              <p className="mt-1 font-medium">{item.organization}</p>
              {item.highlights?.length ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base">
                  {item.highlights.map(text => <li key={text}>{text}</li>)}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Journey({ experiences, education }: Props) {
  const t = useTranslations("journey");
  if (!experiences.length && !education.length) return null;

  return (
    <section
      id="parcours"
      className="bg-(--surface)"
      aria-labelledby="journey-title"
    >
      <div className="wrap py-16">
        <h2 id="journey-title" className="text-center">{t("title")}</h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-10 md:grid-cols-2 md:gap-14">
          {experiences.length > 0 && (
            <Timeline title={t("experience")} entries={experiences} ongoing={t("present")} />
          )}
          {education.length > 0 && (
            <Timeline title={t("education")} entries={education} ongoing={t("inProgress")} />
          )}
        </div>
      </div>
    </section>
  );
}
