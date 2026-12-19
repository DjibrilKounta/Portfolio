import ThemePicker from "@/components/ThemePicker";
import ButtonLink from "@/components/ButtonLink";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <main>
      <header id="accueil">
        <nav aria-label="Principale" className="bg-(--bar) text-white">
          <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
            <strong className="mr-auto text-xl sm:text-2xl">Djibril Kounta</strong>
            <a href="#projets" className="py-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
              Projets
            </a>
            <ThemePicker />
          </div>
        </nav>
        <div className="wrap intro">
          <div aria-hidden="true" className="monogram">DK</div>
          <div>
            <p className="flex items-center gap-8 text-2xl">
              Bonjour 👋 <span className="grow border-t" />
            </p>
            <h1>
              Je suis <em>développeur logiciel full-stack</em> basé à Montréal, au Québec.
            </h1>
            <p>
              Je crée des applications web et de bureau avec .NET et React.
              Je développe aussi des jeux 2D et 3D avec raylib et Unity.
            </p>
            <div className="mt-10 text-center">
              <ButtonLink href="#projets">Mes projets</ButtonLink>
            </div>
          </div>
        </div>
      </header>

      <WaveDivider variant="wide" className="text-(--surface)" />
      <section id="projets" aria-labelledby="titre-projets" className="bg-(--surface)">
        <div className="wrap py-16 text-center">
          <h2 id="titre-projets">Projets</h2>
          <p>Aucune fiche publiée pour le moment.</p>
        </div>
        <WaveDivider variant="arc" className="text-(--deep)" />
      </section>
      <div className="bg-(--deep) py-16 text-center text-white">
        <ButtonLink href="#accueil">Retour en haut</ButtonLink>
      </div>
      <footer className="bg-(--bar) py-4 text-white">
        <div className="wrap flex flex-col items-center gap-1 text-center px-12 sm:flex-row sm:justify-between">
          <span className="text-xl">Djibril Kounta</span>
          <span className="text-base">Développeur logiciel full-stack</span>
        </div>
      </footer>
    </main>
  );
}
