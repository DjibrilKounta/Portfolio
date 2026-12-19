import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | Djibril Kounta",
  description: "Projets de développement logiciel de Djibril Kounta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" suppressHydrationWarning>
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
      <body>{children}</body>
    </html>
  );
}
