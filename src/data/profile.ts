// Edit this file to update your name, headline, and contact details.

export interface SocialLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const profile = {
  name: "Anna Vashchilova",
  role: "Senior Frontend Developer",
  // Short uppercase label shown above the hero headline
  eyebrow: "SENIOR FRONTEND DEVELOPER · REMOTE",
  location: "Remote · Open to relocation (New Zealand, EU, UK)",
  email: "anna.vashchilova.dev@gmail.com",

  // Hero
  headline: "Reliable frontends for products that can't afford to break.",
  intro:
    "I'm a senior frontend developer with 8+ years building scalable React & TypeScript apps in fintech and insurance — owning architecture end-to-end in remote teams.",
  availability: "OPEN TO NEW ROLES — REMOTE / NZ / EU / UK",

  // Footer tagline
  tagline: "Senior frontend engineer · fintech & insurance.",

  // Contact section
  contactHeadline: "Let's build something together.",
  contactBody:
    "I'm open to senior frontend roles — remote, or relocation to New Zealand, the EU, or the UK. The fastest way to reach me is email.",

  socials: [
    { label: "GitHub", href: "https://github.com/annavaschilova" },
    { label: "LinkedIn", href: "https://linkedin.com/in/anna-vashchilova" },
    { label: "Email", href: "mailto:anna.vashchilova.dev@gmail.com" },
    { label: "Resume", href: "/resume.pdf" },
  ] satisfies SocialLink[],

  stats: [
    { value: "8+", label: "Years experience" },
    { value: "5+", label: "Products built" },
    { value: "2", label: "Regulated domains" },
    { value: "100%", label: "Remote delivery" },
  ] satisfies Stat[],
} as const;
