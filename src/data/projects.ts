// Project content, kept separate from layout. Rules for this file:
// client work is described in text only, one metric per project at most,
// and no confidential client, game or internal project names.

import { REPO_URL } from "./profile";

export type Project = {
  id: string;
  title: string;
  client?: string;
  period: string;
  points: string[];
  metric?: string;
  tags: string[];
  link?: { label: string; href: string };
};

export type EarlierProject = {
  id: string;
  title: string;
  client?: string;
  summary: string;
  metric?: string;
};

// Shown as full cards, newest work first.
export const projects: Project[] = [
  {
    id: "brand-isolated",
    title: "Brand-Isolated Help Centre (unreleased title)",
    period: "2026",
    points: [
      "Led from proposal to production. Wrote the frontend architecture: domain-to-brand resolution through a central registry, runtime brand config loaded from Azure Storage, and an app and region handshake with the backend.",
      "Delivered on a shared multi-brand codebase, where one codebase serves many brands through runtime config. Geo-restricted.",
      "As Infosec point of contact, resolved all pentest findings before release: IP-based access rules in Azure Static Web Apps, disabled source maps and obfuscated builds, and removed the Front Door ID from client calls.",
    ],
    metric: "Zero brand leakage",
    tags: ["React", "TypeScript", "Azure Static Web Apps", "Front Door", "Architecture", "Security"],
  },
  {
    id: "git-content",
    title: "Git-Backed Content Workflow",
    client: "Help Centre Admin Panel",
    period: "2026",
    points: [
      "Architected and owned the move of help centre content from Azure Blob JSON to a Gitea-backed workflow with draft, review, approval, scheduling and publishing states. Design approved by the solution architect and tech lead.",
      "Built the admin panel frontend across News, FAQs and Notifications (scheduling, pinning, archive, live and draft views) with no loss of existing client functionality.",
      "Shipped through staging QA, Infosec handover and production.",
    ],
    tags: ["React", "TypeScript", "Chakra UI", "Gitea", "Architecture"],
  },
  {
    id: "qms",
    title: "Quality Management Solution",
    client: "Scopely, MonopolyGo",
    period: "2025 to 2026",
    points: [
      "Frontend owner on client calls: scoped work, estimated effort and agreed Phase 3 and 4 release timelines with the backend lead.",
      "Designed and shipped the Analytics Dashboard with KPI cards and trend, breakdown and calibration charts. Solved cross-origin filtering inside the Helpshift iframe with a Pendo postMessage relay, and built a mock data layer so the frontend could move in parallel with the backend API.",
      "Replaced spoofable header-based CDN access with short-lived, read-only, container-scoped SAS tokens renewed by the frontend, and built an Access Control Dashboard covering every QMS tool.",
    ],
    metric: "Analytics Dashboard with 12 filters",
    tags: ["React", "TypeScript", "Pendo", "Azure Blob Storage", "SAS tokens", "Security"],
  },
  {
    id: "catalyst",
    title: "Catalyst Help Center and Tag Management Tool",
    client: "Scopely",
    period: "2025",
    points: [
      "Zero-code configurable Help Center with a custom Admin Panel.",
      "Pendo bulk-tagging tool with batched calls, retry and circuit-breaker logic.",
    ],
    metric: "Content updates went from 2-3 days to under 5 minutes",
    tags: ["React", "Node.js", "Azure Static Web Apps", "Pendo"],
  },
  {
    id: "portfolio",
    title: "This Portfolio",
    period: "2026",
    points: [
      "Universal Expo app: one codebase runs on web, iOS and Android. Statically rendered for the web, tested with Playwright and deployed by GitHub Actions.",
    ],
    metric: "One codebase for web, iOS and Android",
    tags: ["Expo", "Expo Router", "NativeWind", "EAS Hosting", "Playwright", "GitHub Actions"],
    link: { label: "View the repo", href: REPO_URL },
  },
];

// Internship work, shown as a short list under the cards.
export const earlierProjects: EarlierProject[] = [
  {
    id: "kwsla",
    title: "KWSLA Help Center",
    summary: "Login-secured help center with MSAL auth and role-based access.",
    metric: "400+ paying customers",
  },
  {
    id: "netflix",
    title: "Game Selection Page",
    client: "Netflix",
    summary: "Discovery platform for a large game catalog.",
    metric: "65% faster asset loads via CDN caching and image optimization",
  },
];
