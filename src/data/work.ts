// Selected work / projects shown as cards. Add a `link` and `image` when you have them.

export interface WorkItem {
  name: string;
  description: string;
  tags: string[];
  link?: string; // optional external/case-study link
  image?: string; // optional path under /public, e.g. "/work/corpay.png"
}

export const work: WorkItem[] = [
  {
    name: "Corporate Cards & Spend",
    description:
      "Corporate-cards and spend-management for a B2B fintech platform — smart business cards, physical & virtual card issuance, lifecycle management, and advanced controls like spend limits, merchant-category restrictions, and approval workflows. Built on a multi-tenant SaaS architecture with workspace isolation and role-based access control (RBAC) across a regulated financial product, with a strong focus on data accuracy and secure operations.",
    tags: ["React", "TypeScript", "Fintech", "Multi-tenant RBAC"],
    link: "https://corpayone.com",
    image: "/work/corpay.png",
  },
  {
    name: "Teamly Collaboration",
    description:
      "Real-time collaboration features for a remote team-communication platform. Built Slack-style chats and department channels with live messaging over WebSockets, plus user-settings management — contributing to a scalable, maintainable frontend architecture.",
    tags: ["TypeScript", "WebSockets", "GraphQL"],
    link: "https://teamly.com",
    image: "/work/teamly.png",
  },
  {
    name: "Prosura — Car Rental Excess Insurance",
    description:
      "Customer-facing insurance platform for car-rental excess cover, built end to end: a marketing site with quote capture, a policy purchase and checkout flow, a self-service policy-management dashboard, and a guided multi-step claims wizard with incident details, claimant information, and document uploads.",
    tags: ["React", "TypeScript", "InsurTech"],
    link: "https://prosura.com",
    image: "/work/prosura.png",
  },
  {
    name: "Insurance Admin System",
    description:
      "Large admin platform with complex workflows and access permissions for sensitive customer and policy data.",
    tags: ["React", "TypeScript", "Admin"],
    image: "/work/hiccup_admin.png",
  },
];
