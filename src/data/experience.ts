// Work history shown in the Experience timeline. Most recent first.

export interface Role {
  period: string;
  location: string;
  title: string;
  company: string; // shown as an uppercase label
  description: string;
}

export const experience: Role[] = [
  {
    period: "Oct 2020 — Present",
    location: "Remote",
    title: "Senior Software Developer",
    company: "Corpay One — Fintech",
    description:
      "Frontend engineer on a cross-functional team owning the corporate-cards and spend-management domain of a B2B fintech platform. Designed and built the UI for smart business cards, physical & virtual card issuance, and card lifecycle management, plus advanced controls — spend limits, merchant-category restrictions, and approval workflows. Maintained a multi-tenant SaaS architecture with workspace isolation and RBAC in a regulated environment.",
  },
  {
    period: "Feb 2022 — Feb 2023",
    location: "Remote",
    title: "Senior Software Engineer",
    company: "Teamly — SaaS / Collaboration",
    description:
      "Real-time collaboration features for a remote team-communication platform. Built Slack-style chats and department channels with live messaging over WebSockets, plus user-settings management — contributing to a scalable, maintainable frontend architecture.",
  },
  {
    period: "Apr 2018 — Mar 2021",
    location: "Remote",
    title: "Software Engineer",
    company: "Hiccup Insurance — InsurTech",
    description:
      "Built multiple React frontends from scratch for an insurance platform handling customer and policy data, including a large admin system with complex workflows and access permissions. Contributed to code reviews and mentoring.",
  },
];
