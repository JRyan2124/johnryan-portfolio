// Projects for the Work section. Source: CV - John Ryan.pdf (Nov 2026). Edit freely.

export type Project = {
  name: string;
  tagline: string;
  role: string;
  status: string;
  summary: string;
  highlights: string[];
  visual: { kind: "video"; youtubeId: string; cover?: string } | { kind: "presentation"; cover: string; href: string } | { kind: "image"; cover?: string };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "VELLA",
    tagline: "A Virtual Enhanced Lifeline for Lifeblood Accessibility",
    role: "UI/UX Designer · Frontend Developer · System Analyst",
    status: "Beta",
    summary:
      "A digital blood donation platform designed to streamline donor coordination and improve blood accessibility for healthcare institutions and communities.",
    highlights: [
      "Regional Champion — Philippine StartUp Challenge (MIMAROPA)",
      "Best Pitch Presenter — Philippine StartUp Challenge (National)",
      "Top 12 Finalist — Philippine Startup Week 2026",
    ],
    visual: { kind: "video", youtubeId: "vDgowMiQo1Q", cover: "/vella-cover.webp" },
    links: [
      { label: "Visit beta", href: "https://vella-savinglives.com" },
      { label: "Watch pitch", href: "https://www.youtube.com/watch?v=k2f1zzw28g0" },
      { label: "Facebook", href: "https://www.facebook.com/vella.savinglives" },
    ],
  },
  {
    name: "Red Cross CareConnect",
    tagline: "Revolutionizing humanitarian services through ICT",
    role: "UI/UX Designer · Prototype Developer",
    status: "Academic project",
    summary:
      "UI/UX interfaces and interactive prototypes for a humanitarian platform supporting blood donation, disaster response, first aid education, and donation assistance.",
    highlights: [
      "Champion — ENEDA National Conference (Product Pitching)",
      "Interactive prototypes",
      "Humanitarian service flows",
      "Presentation video produced",
    ],
    visual: { kind: "video", youtubeId: "mXPA51GsUYU" },
    links: [{ label: "Watch presentation", href: "https://www.youtube.com/watch?v=mXPA51GsUYU" }],
  },
  {
    name: "SKIMS",
    tagline: "SK Information Management System",
    role: "UI/UX Designer · Frontend Developer",
    status: "Academic project",
    summary:
      "Interactive prototypes and frontend interfaces for an SK management system that organizes youth records, registration, and personal information.",
    highlights: ["Youth records & registration", "Frontend interfaces", "Interactive prototypes"],
    visual: { kind: "presentation", cover: "/skims.png", href: "/SKIMS.pptx" },
    links: [],
  },
  {
    name: "Myth Mayhem",
    tagline: "A game inspired by Philippine mythology",
    role: "Game Developer · Animator / Motion Graphics Artist · Video Editor · Graphic Designer",
    status: "Team Elemento (MarSU)",
    summary:
      "Co-developed Myth Mayhem as part of Team Elemento at Marinduque State University and contributed animation, motion graphics, video editing, and graphic design.",
    highlights: [
      "Regional Champion — DOST-MIMAROPA LEVEL UP 3.0 (Students Category)",
      "2nd Runner-Up — eGames Sport Development Challenge, Marinduque Innovation Fest 2026",
      "National Exhibitor — DOST LEVEL UP 3.0, General Santos City",
    ],
    visual: { kind: "image" },
    links: [],
  },
];
