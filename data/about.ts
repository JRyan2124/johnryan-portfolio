// About + Skills content. Edit text here — no JSX needed.

export const about = {
  fullName: "John Ryan Palatino Rodelas",
  // Rendered as: TECHNOLOGY WITH A <storyteller's> EYE.
  headline: { before: "Technology with a", highlight: "storyteller’s", after: "eye." },
  photo: {
    src: "/about-camera-merge-44bbf501.webp",
    alt: "John Ryan holding a Panasonic video camera, wearing the InFocus media team polo",
    aspect: "1072 / 1200",
    caption: "InFocus · Media",
  },
  shortBio: "I’m John Ryan Palatino Rodelas. I design digital experiences, build software, and tell stories through video.",
  bio: [
    "I’m John Ryan Palatino Rodelas. I work at the intersection of software development, design, and multimedia storytelling. I enjoy turning complex ideas into digital experiences and visuals that feel clear, thoughtful, and engaging.",
    "I’m pursuing a Bachelor of Science in Information Technology, majoring in Software Development at Marinduque State University. Alongside my studies, I take on freelance design and multimedia work and contribute to academic and institutional productions.",
  ],
};

export const education = [
  {
    school: "Marinduque State University",
    detail: "BS Information Technology · Software Development",
    years: "2023 — Present",
    honor: null,
  },
  {
    school: "Marinduque State University",
    detail: "Integrated High School · HUMSS",
    years: "2020 — 2022",
    honor: "Graduated With Honor",
  },
  {
    school: "Dolores National Highschool",
    detail: "Junior High School",
    years: "2016 — 2020",
    honor: "Graduated With Honor",
  },
];

export type SkillCategory = "Development" | "Design" | "Multimedia" | "Workflow";

export const capabilities: {
  title: string;
  label: string;
  icon: "code" | "analysis" | "layout" | "film" | "palette" | "workflow";
  category: SkillCategory;
  tools: string[];
}[] = [
  // Source: CV - John Ryan.pdf (Core Competencies)
  { title: "Frontend Development", label: "Development", icon: "code", category: "Development", tools: ["Flutter", "Dart", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "System Analysis & Design", label: "Systems", icon: "analysis", category: "Development", tools: ["Requirement gathering", "Stakeholder engagement", "Technical documentation", "Data flow diagrams"] },
  { title: "UI/UX Design", label: "Interface", icon: "layout", category: "Design", tools: ["Figma", "Interactive prototyping", "Responsive design", "Wireframing"] },
  { title: "Multimedia Production", label: "Motion picture", icon: "film", category: "Multimedia", tools: ["Videography", "Photo & video editing", "Color grading", "Motion graphics", "Live streaming"] },
  { title: "Graphic & Visual Design", label: "Visuals", icon: "palette", category: "Design", tools: ["Layout & publication", "Photography", "Illustration", "Social media graphics"] },
  { title: "Project Management", label: "Workflow", icon: "workflow", category: "Workflow", tools: ["Agile / Scrum", "Project planning", "Team coordination", "Risk assessment"] },
];

export const skillFilters = ["All", "Development", "Design", "Multimedia"] as const;

export const tools = [
  "Figma",
  "VS Code",
  "Flutter",
  "JavaScript",
  "Tailwind CSS",
  "OBS Studio",
  "ClickUp",
  "Google Workspace",
  "Microsoft Office",
];

export const process = ["Discover", "Define", "Design", "Develop", "Deliver"];
