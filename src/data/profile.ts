// Personal content lives here; project content lives in projects.ts.
// Both are kept separate from layout, so they can be edited without touching components.

export const REPO_URL = "https://github.com/ishitasharma999/portfolio";

export const profile = {
  name: "Ishita Sharma",
  headline: "Full-Stack Developer | React, Node.js, TypeScript",
  location: "Chandigarh, India",
  email: "ishitasharma.dev09@gmail.com",
  linkedin: "https://www.linkedin.com/in/ishitasharma9",
  linkedinLabel: "linkedin.com/in/ishitasharma9",
  about:
    "Full-stack developer with 2.5+ years shipping React/TypeScript frontends and Node.js services for enterprise gaming clients including Scopely and Netflix. I own work from architecture proposal to production, and I'm the Infosec point of contact on my projects. Growing toward deeper backend and security ownership.",
};

export const workStyle: { title: string; detail: string }[] = [
  {
    title: "Proposal first",
    detail: "I write the architecture down and get it reviewed before building.",
  },
  {
    title: "Own it end to end",
    detail:
      "I write the code, deploy it to Azure and set up the security controls there, and I handle the Infosec findings on my projects.",
  },
  {
    title: "Ship in parallel",
    detail: "Mock data layers so the frontend never waits on the backend.",
  },
];

export type Role = { title: string; company: string; period: string };

export const experience: Role[] = [
  {
    title: "Implementation Engineer 1",
    company: "Helpshift (Keywords Studios)",
    period: "Jul 2025 to Present",
  },
  {
    title: "Implementation Engineer Intern",
    company: "Helpshift (Keywords Studios)",
    period: "Apr 2024 to Jun 2025",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "Redux", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Chakra UI"],
  },
  {
    group: "Mobile and universal",
    items: ["Expo", "Expo Router", "NativeWind", "EAS"],
  },
  {
    group: "Backend and data",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
  },
  {
    group: "Cloud and security",
    items: [
      "Azure (Static Web Apps, Function Apps, App Service, CDN)",
      "Azure Blob Storage",
      "Front Door CDN",
      "SAS tokens",
      "Docker",
    ],
  },
  {
    group: "Tooling",
    items: ["GitHub Actions", "Git", "Gitea", "Jest", "Playwright", "Webpack", "Jira", "Confluence"],
  },
];

export const education = {
  degree: "B.E. Computer Science",
  school: "Chitkara University",
  year: "2025",
  grade: "CGPA 9.63/10",
};
