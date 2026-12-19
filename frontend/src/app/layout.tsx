import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: "Portfolio | Djibril Kounta", description: t("description") };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={await getLocale()} suppressHydrationWarning>
      <head>
        {/* Appliquer le choix local avant le premier affichage. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem('portfolio.theme');
            if (theme === 'light' || theme === 'dark') {
              document.documentElement.dataset.theme = theme;
            }
          } catch { /* Stockage indisponible : suivre le système. */ }
        ` }} />
      </head>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
