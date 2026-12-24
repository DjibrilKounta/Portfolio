type ProjectStatus =
  | "planned"
  | "inProgress"
  | "completed"
  | "maintained"
  | "archived";

type ProjectText = {
  summary: string;
  contribution: string;
};

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  featured: boolean;
  fictional: boolean;
  technologies: string[];
  proofUrl?: string;
  content: { fr: ProjectText; en: ProjectText };
};

const demoProjects: Project[] = [
  {
    slug: "demo-carnet",
    name: "Carnet de sentiers",
    status: "inProgress",
    featured: true,
    fictional: true,
    technologies: ["React", "TypeScript"],
    content: {
      fr: {
        summary: "Un carnet pour retrouver ses randonnées par région.",
        contribution: "Conception du filtre par région.",
      },
      en: {
        summary: "A hiking log for finding past hikes by region.",
        contribution: "Design of the region filter.",
      },
    },
  },
  {
    slug: "demo-phare",
    name: "Phare de brume",
    status: "completed",
    featured: true,
    fictional: true,
    technologies: ["C++", "raylib"],
    content: {
      fr: {
        summary: "Un jeu 2D où la lumière guide un bateau entre les récifs.",
        contribution: "Programmation des collisions avec les récifs.",
      },
      en: {
        summary: "A 2D game about guiding a boat through reefs with light.",
        contribution: "Implementation of reef collision detection.",
      },
    },
  },
];

export const projects: Project[] =
  process.env.NODE_ENV === "development" ? demoProjects : [];
