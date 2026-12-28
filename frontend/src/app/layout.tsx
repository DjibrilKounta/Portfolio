import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: "Portfolio | Djibril Kounta", description: t("description") };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={await getLocale()} className="scroll-pt-16" suppressHydrationWarning>
      <head>
        {/* Appliquer le choix local avant le premier affichage. */}
        <script dangerouslySetInnerHTML={{
          __html: `
          try {
            const theme = localStorage.getItem('portfolio.theme');
            if (theme === 'light' || theme === 'dark') {
              document.documentElement.dataset.theme = theme;
            }
          } catch { /* Stockage indisponible : suivre le système. */ }
        ` }} />
      </head>
      <body id="accueil" className="flex min-h-screen flex-col">
        <NextIntlClientProvider>
          <Header />

          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
