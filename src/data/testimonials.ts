// Testimonials. These are PLACEHOLDERS — replace the quotes and names with real
// recommendations (LinkedIn recommendations work great). Delete any you don't use.

export interface Testimonial {
  quote: string;
  name: string;
  role: string; // shown as an uppercase label, e.g. "MANAGER · CORPAY ONE"
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Anna was a pleasure to work with for many many months. A good front end developer with skills for coding and staying organized...",
    name: "Brad Callen",
    role: "President · Teamly LLC",
  },
  {
    quote:
      "I had the pleasure of working with Anna for several years, and she has always been someone I could rely on. Anna is a strong frontend developer with great attention to detail and a real commitment to quality. She consistently delivers solid solutions. What I appreciate most is her ownership and reliability. When Anna takes on a task, you can trust that it will be completed to a high standard. She’s proactive, easy to work with, and always willing to help the team succeed. Anna is a valuable member of our team, and I truly appreciate having the opportunity to work with her.",
    name: "Andrei Gubarev",
    role: "Tech Lead · Corpay One",
  },
  {
    quote:
      "Anna is a great react developer who will be a valuable team member. It was great to see her work and grow to become an expert in her field. Anna completed her assigned tasks or projects promptly and to a high standard. She collaborated well with other developers, designers and QA team members.",
    name: "Hieu Vu",
    role: "Head of Product and Development · Hiccup Insurance",
  },
];
