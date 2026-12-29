"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import LanguagePicker from "@/components/LanguagePicker";
import ThemePicker from "@/components/ThemePicker";

export default function Header() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menuId = "navigation-links";
  const links = [
    { href: "/#projets", label: t("projects") },
    { href: "/#competences", label: t("navSkills") },
    { href: "/#parcours", label: t("navJourney") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-(--bar) text-white">
      <nav
        aria-label={t("nav")}
        className="wrap flex flex-wrap items-center justify-between lg:flex-nowrap"
        onKeyDown={event => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <Link
          href="/#accueil"
          onClick={() => setOpen(false)}
          className="flex min-h-16 items-center text-xl font-bold sm:text-2xl
                     focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Djibril Kounta
        </Link>

        <button
          ref={toggle}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(current => !current)}
          className="grid size-11 place-items-center rounded-lg hover:bg-white/10
                     focus-visible:outline-2 lg:hidden"
        >
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M5 5L19 19M19 5L5 19" : "M3 5H21M3 12H21M3 19H21"} />
          </svg>
        </button>

        <div
          id={menuId}
          className={`${open ? "block" : "hidden"} max-h-[calc(100dvh-4rem)] w-full
                      overflow-y-auto lg:flex lg:max-h-none lg:w-auto lg:items-center
                      lg:gap-6 lg:overflow-visible`}
        >
          <ul className="flex flex-col gap-x-5 lg:flex-row">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-2 hover:underline focus-visible:outline-2
                             focus-visible:outline-offset-2"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-3 border-t
                          border-white/20 py-3 lg:border-0 lg:py-0">
            <ThemePicker />
            <LanguagePicker />
          </div>
        </div>
      </nav>
    </header>
  );
}
