// Grouped skills shown in the Skills section. Add/remove groups or items freely.

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Core Stack",
    items: ["TypeScript", "JavaScript", "React", "HTML & CSS"],
  },
  {
    category: "Architecture",
    items: ["SPA Design", "Multi-tenant SaaS", "RBAC / Access Control", "Performance"],
  },
  {
    category: "APIs & Data",
    items: ["GraphQL", "REST", "WebSockets", "Financial Data"],
  },
  {
    category: "Domains",
    items: ["Fintech", "InsurTech", "Payments", "SaaS Platforms"],
  },
];
