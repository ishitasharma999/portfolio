// All site content lives here, separate from layout, so it can be edited without touching components.

// Set this to the public GitHub repo URL once the repo exists.
export const REPO_URL = "https://github.com/ishitasharma999/portfolio";

export const profile = {
  name: "Ishita Sharma",
  headline: "Full-Stack Developer | React, Node.js, TypeScript",
  location: "Chandigarh, India",
  email: "ishitasharma.dev09@gmail.com",
  linkedin: "https://www.linkedin.com/in/ishitasharma9",
  linkedinLabel: "linkedin.com/in/ishitasharma9",
  about:
    "Full-stack developer with 2.5+ years shipping React and Node.js/TypeScript web apps for clients including Scopely and Netflix. Builds responsive, performance-focused frontends backed by secure APIs with MSAL auth and role-based access; owns delivery end to end through GitHub Actions CI/CD on Azure.",
};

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

export type Project = {
  id: string;
  title: string;
  client?: string;
  summary: string;
  metric: string;
  stack: string[];
  link?: { label: string; href: string };
};

// Client work is described only. One metric per project.
export const projects: Project[] = [
  {
    id: "catalyst",
    title: "Catalyst Help Center",
    client: "Scopely",
    summary:
      "Zero-code configurable Help Center in React and Node.js with a custom Admin Panel.",
    metric: "Content updates went from 2-3 days to under 5 minutes",
    stack: [
      "React",
      "Node.js",
      "Azure Static Web Apps",
      "Function Apps",
      "CDN",
    ],
  },
  {
    id: "qms",
    title: "Quality Management Solution",
    client: "Scopely, MonopolyGo",
    summary:
      "Config-driven multi-step feedback wizard plus a dashboard with filtering and real-time search for monthly submissions.",
    metric: "Feature delivery went from 2 weeks to same-day",
    stack: ["React", "Node.js", "TypeScript"],
  },
  {
    id: "tags",
    title: "Tag Management Tool",
    client: "Scopely",
    summary:
      "Pendo-based bulk tag archiving tool using batched XHR with exponential backoff and a circuit breaker.",
    metric: "Tag cleanup went from 40 hours to 2",
    stack: ["JavaScript", "Pendo", "XHR batching"],
  },
  {
    id: "kwsla",
    title: "KWSLA Help Center Behind Login",
    summary:
      "Login-secured Help Center for paying customers, built in React and Node.js with MSAL auth and role-based access control.",
    metric: "Sub-300ms page loads",
    stack: ["React", "Node.js", "MSAL", "RBAC"],
  },
  {
    id: "netflix",
    title: "Game Selection Page",
    client: "Netflix",
    summary:
      "Localized discovery platform for a large game catalog, with an admin panel and analytics.",
    metric: "65% faster asset loads via CDN caching and image optimization",
    stack: ["React", "Node.js", "CDN", "i18n"],
  },
  {
    id: "portfolio",
    title: "This Portfolio",
    summary:
      "Universal Expo app: one codebase runs on web, iOS and Android. Statically rendered for the web, tested with Playwright and deployed by GitHub Actions.",
    metric: "One codebase for web, iOS and Android",
    stack: [
      "Expo",
      "Expo Router",
      "NativeWind",
      "EAS Hosting",
      "Playwright",
      "GitHub Actions",
    ],
    link: { label: "View the repo", href: REPO_URL },
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    group: "Mobile and universal",
    items: ["Expo", "Expo Router", "NativeWind", "EAS"],
  },
  {
    group: "Backend and data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Redis",
    ],
  },
  {
    group: "Cloud and tooling",
    items: [
      "Azure (Static Web Apps, Function Apps, App Service, CDN)",
      "GitHub Actions",
      "Docker",
      "Jest",
      "Playwright",
      "Webpack",
      "Git",
    ],
  },
];

export const education = {
  degree: "B.E. Computer Science",
  school: "Chitkara University",
  year: "2025",
  grade: "CGPA 9.63/10",
};
