import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";
import en from "./en.json";
import fr from "./fr.json";

export default getRequestConfig(async () => {
  const saved = (await cookies()).get("portfolio.locale")?.value;
  const primary = (await headers()).get("accept-language")
    ?.split(",")[0].split(";")[0].trim().toLowerCase().split("-")[0];
  const locale = saved === "fr" || saved === "en" ? saved : primary === "fr" ? "fr" : "en";

  return { locale, messages: locale === "fr" ? { ...en, ...fr } : en };
});
