// Edit this file to change the text on the site — no JSX needed.

export const profile = {
  name: "John Ryan",
  headline: "Creative Technologist",
  location: "Marinduque, PH",
  tagline: "Beyond the code. Behind the creative.",
  // Transparent cutout, made with scripts/cutout-portrait.mjs from assets-src/portrait-front-source.jpg
  portrait: "/portrait-front.webp",
  portraitAspect: "1000 / 1024",
  // Revealed by scratching the hero portrait. Same size/crop as `portrait`; rebuild with
  // scripts/robot-layer.mjs from assets-src/robot-source.png if either image changes.
  portraitRobot: "/portrait-robot.webp",
  youtubeChannel: "https://www.youtube.com/@filmsbyayan",
  // Total videos produced — more than the ones listed on the site.
  productions: "30+",
};

// Cycles in the hero's rolling text.
export const roles = [
  "UI/UX Designer",
  "Software Developer",
  "Videographer",
  "Video Editor",
  "Graphics Artist",
  "System Analyst",
  "Cinematographer",
  "Director",
  "Layout Artist",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Videos", href: "#videos" },
  { label: "Experience", href: "#experience" },
  { label: "Awards", href: "#recognition" },
];

export const videoCategories = ["All", "Institutional", "Films", "Promotional", "Infomercials", "Academic"] as const;
export type VideoCategory = Exclude<(typeof videoCategories)[number], "All">;

export type Video = {
  title: string;
  youtubeId: string;
  duration: string;
  category: VideoCategory;
  award?: string;
  featured?: boolean;
};

// From youtube.com/@filmsbyayan (Nov 2026). Categories are a best guess from the titles — adjust freely.
export const videos: Video[] = [
  { title: "Sa Likod ng Maskara", youtubeId: "YEGkrz1jmI0", duration: "5:01", category: "Films", award: "Champion — DOST Kuwentolohiya Short Video Contest, Marinduque Innovation Fest 2026", featured: true },
  { title: "BANTAYAN - 2024", youtubeId: "6wrzTJIKSVs", duration: "38:00", category: "Films" },
  { title: "CICS in the Spotlight: Pageant 2023", youtubeId: "tV8deSUFZwA", duration: "0:45", category: "Academic" },
  { title: "BOXING PERFORMANCE 2024", youtubeId: "4jOlRs3mIeA", duration: "2:14", category: "Academic" },
  { title: "Governor SOPA 2025", youtubeId: "MhgBTs2zTEE", duration: "24:26", category: "Institutional" },
  { title: "PhilArm — Official Promotional Video 2025", youtubeId: "UQbEVW6hAFg", duration: "3:36", category: "Promotional" },
  { title: "Escaping from the Relentless Chain of Despair", youtubeId: "BW-O15jR48A", duration: "18:56", category: "Films" },
  { title: "AVP Presidential Report", youtubeId: "Yx2TqoknXIk", duration: "18:44", category: "Institutional" },
  { title: "STRASUC 2025", youtubeId: "GR-vrg0N6ac", duration: "4:06", category: "Institutional" },
  { title: "CICS Promotional Video", youtubeId: "Z-DzszkN0oA", duration: "5:05", category: "Promotional" },
  { title: "VELLA — Capstone Presentation", youtubeId: "vDgowMiQo1Q", duration: "17:26", category: "Academic" },
  { title: "VELLA — Video Pitch (PSC10)", youtubeId: "k2f1zzw28g0", duration: "5:00", category: "Academic" },
  { title: "Red Cross CareConnect", youtubeId: "mXPA51GsUYU", duration: "17:12", category: "Academic" },
  { title: "SDG 14 — Life Below Water", youtubeId: "2GMTw0KB_wI", duration: "5:08", category: "Infomercials" },
  { title: "SDG 15 — Life on Land", youtubeId: "-8QS3jL63Iw", duration: "5:51", category: "Infomercials" },
  { title: "Code of Ethics — Infomercial", youtubeId: "744qgM-CN4o", duration: "3:45", category: "Infomercials" },
  { title: "Gen Z TechTalks: Online Identity Theft", youtubeId: "ErwUtztAy9o", duration: "30:01", category: "Academic" },
  { title: "Social Experiment", youtubeId: "UzSW-AyKwdc", duration: "5:00", category: "Academic" },
  { title: "CICS Accreditation — Intro", youtubeId: "1wbASitdvnE", duration: "11:43", category: "Institutional" },
  { title: "CICS Accreditation — Planning Process", youtubeId: "NnShsusiCsE", duration: "9:12", category: "Institutional" },
  { title: "CICS Accreditation — International Linkages", youtubeId: "I2mwaipvc8c", duration: "12:25", category: "Institutional" },
  { title: "CICS Accreditation — BSIS Research", youtubeId: "nWasyOahO6w", duration: "16:12", category: "Institutional" },
  { title: "CICS Accreditation — BSIT Research", youtubeId: "Z0DkF8_34iA", duration: "16:22", category: "Institutional" },
  { title: "CICS Accreditation — Community Service", youtubeId: "1PDA5hIKhQc", duration: "14:06", category: "Institutional" },
  { title: "Zumba Dance Exercise", youtubeId: "Rc2Hg87Xr_w", duration: "5:38", category: "Academic" },
];

export const youtubeThumb = (id: string, quality: "hq" | "maxres" = "hq") =>
  `https://i.ytimg.com/vi/${id}/${quality === "maxres" ? "maxresdefault" : "hqdefault"}.jpg`;
export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
