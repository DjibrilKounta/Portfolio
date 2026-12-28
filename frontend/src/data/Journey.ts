type JourneyText = {
  title: string;
  organization: string;
  highlights?: string[];
};

export type JourneyEntry = {
  id: string;
  // YYYY or YYYY-MM, depending on the precision available.
  start: string;
  end: string | null;
  content: { fr: JourneyText; en: JourneyText };
};

export const experiences: JourneyEntry[] = [
  {
    id: "freelance",
    start: "2023",
    end: null,
    content: {
      fr: {
        title: "Développeur logiciel Full Stack",
        organization: "Indépendant",
        highlights: [
          "ADEBOG — Développement et maintenance d’une application de gestion de clubs de boxe avec React et .NET.",
          "Babi Industrie — Conception et livraison d’un site WordPress, avec accompagnement du client.",
        ],
      },
      en: {
        title: "Full-Stack Software Developer",
        organization: "Self-employed",
        highlights: [
          "ADEBOG — Built and maintain a boxing club management application with React and .NET.",
          "Babi Industrie — Designed and delivered a WordPress website and supported the client throughout the project.",
        ],
      },
    },
  },
  {
    id: "innovetech",
    start: "2023-11",
    end: "2024-03",
    content: {
      fr: {
        title: "Développeur Full Stack React / .NET — Stage de fin d’études",
        organization: "InnoveTech Solution",
        highlights: [
          "Développement d’interfaces React et d’API REST avec ASP.NET Core.",
          "Conception et manipulation de bases de données SQL Server avec Entity Framework Core.",
          "Participation à l’authentification JWT et à la gestion des rôles.",
        ],
      },
      en: {
        title: "Full-Stack React / .NET Developer — Final-year internship",
        organization: "InnoveTech Solution",
        highlights: [
          "Built React interfaces and REST APIs with ASP.NET Core.",
          "Designed and worked with SQL Server databases using Entity Framework Core.",
          "Contributed to JWT authentication and role management.",
        ],
      },
    },
  },
  {
    id: "camsoft",
    start: "2020",
    end: "2024",
    content: {
      fr: {
        title: "Technicien en maintenance et soutien informatique",
        organization: "Camsoft",
        highlights: [
          "Diagnostic et résolution de problèmes matériels et logiciels.",
          "Maintenance des équipements informatiques et accompagnement des utilisateurs.",
        ],
      },
      en: {
        title: "IT Maintenance and Support Technician",
        organization: "Camsoft",
        highlights: [
          "Diagnosed and resolved hardware and software issues.",
          "Maintained IT equipment and supported users.",
        ],
      },
    },
  },
];

export const education: JourneyEntry[] = [
  {
    id: "cegep-vieux-montreal",
    start: "2026",
    end: null,
    content: {
      fr: {
        title: "DEC — Techniques de l’informatique",
        organization: "Cégep du Vieux Montréal",
      },
      en: {
        title: "Diploma of College Studies (DEC) — Computer Science Technology",
        organization: "Cégep du Vieux Montréal",
      },
    },
  },
  {
    id: "universite-libre-guinee",
    start: "2021",
    end: "2024",
    content: {
      fr: {
        title: "Licence — Génie informatique",
        organization: "Université Libre de Guinée",
      },
      en: {
        title: "Licence in Computer Engineering",
        organization: "Université Libre de Guinée",
      },
    },
  },
];
