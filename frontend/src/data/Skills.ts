type Skill = {
  name: string;
  icon?: string;
};

export type SkillGroup = {
  domain: "backend" | "frontend" | "desktop" | "data"
    | "devops" | "testing" | "tools";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    domain: "frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    domain: "backend",
    skills: [
      { name: "C#", icon: "csharp" },
      { name: ".NET", icon: "dotnetcore" },
      { name: "ASP.NET Core", icon: "dotnetcore" },
      { name: "Entity Framework Core", icon: "entityframeworkcore" },
      { name: "REST API" },
    ],
  },
  {
    domain: "desktop",
    skills: [{ name: "WPF" }, { name: "XAML" }, { name: "MVVM" }],
  },
  {
    domain: "data",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQL Server", icon: "microsoftsqlserver" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    domain: "devops",
    skills: [
      { name: "Docker", icon: "docker" },
      { name: "Docker Compose", icon: "docker" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "CI/CD" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    domain: "testing",
    skills: [
      { name: "xUnit" },
      { name: "Playwright", icon: "playwright" },
    ],
  },
  {
    domain: "tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Visual Studio", icon: "visualstudio" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];
