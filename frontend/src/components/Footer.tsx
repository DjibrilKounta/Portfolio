import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-(--bar) py-4 text-white">
      <div className="wrap flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-between">
        <Link
          href="/"
          className="text-xl hover:underline
                     focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Djibril Kounta
        </Link>

        <span className="text-base">
          {t("role")}
        </span>
      </div>
    </footer>
  );
}