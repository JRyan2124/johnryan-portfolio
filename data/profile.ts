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
  productions: "50+",
  // Downloadable CV (file lives in public/). Replace the PDF to update it.
  cv: "/John_Ryan_CV.pdf",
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
export type MobileVideoCategory = VideoCategory | "Reports";

export type Video = {
  title: string;
  youtubeId: string;
  duration: string;
  category: VideoCategory;
  mobileCategory?: MobileVideoCategory;
  // Custom cover instead of the YouTube thumbnail.
  thumbnail?: string;
  award?: string;
  featured?: boolean;
};

export type FacebookVideo = {
  title: string;
  facebookUrl: string;
  openExternally?: boolean;
  thumbnail: string;
  category: VideoCategory;
};

export type PortfolioVideo = Video | FacebookVideo;

export const facebookVideos: FacebookVideo[] = [
  { title: "MarSU Salatagan 2026 — Grand Opening", facebookUrl: "https://www.facebook.com/reel/1069766332554119/", thumbnail: "/facebook-videos/1F7vFLbH5W.webp", category: "Institutional" },
  { title: "CICS Freshmen and Transferees Orientation 2024 — Highlights", facebookUrl: "https://www.facebook.com/infocusofficial6/videos/1371997143736694/", openExternally: true, thumbnail: "/facebook-videos/1BQyAC4WeA.webp", category: "Institutional" },
  { title: "CICS Pageant 2025 — Candidate Introduction", facebookUrl: "https://www.facebook.com/officialcollegeofics/videos/1039186661286776/", openExternally: true, thumbnail: "/facebook-videos/pageant-2025.webp", category: "Academic" },
  { title: "CICS Study Center — Promotional Video Highlights", facebookUrl: "https://www.facebook.com/infocusofficial6/videos/675893242133090/", thumbnail: "/facebook-videos/1NGxj66SgE.webp", category: "Institutional" },
  { title: "MarSU Teachers’ Day — Together4Teachers Highlights", facebookUrl: "https://www.facebook.com/infocusofficial6/videos/1066166368443712/", thumbnail: "/facebook-videos/1DEPRyZPci.webp", category: "Institutional" },
  { title: "CICS Study Center — Inauguration Highlights", facebookUrl: "https://www.facebook.com/infocusofficial6/videos/1276164614150514/", openExternally: true, thumbnail: "/facebook-videos/1EWCHTLR4W.webp", category: "Institutional" },
  { title: "A Tribute to Our Teachers", facebookUrl: "https://www.facebook.com/reel/1336755491296543/", thumbnail: "/facebook-videos/18fDRdthbN.webp", category: "Institutional" },
  { title: "Your Future Begins Here at CICS", facebookUrl: "https://www.facebook.com/johnryan.p.rodelas/videos/25478749375057225/", openExternally: true, thumbnail: "/facebook-videos/1BvD4cQxGN.webp", category: "Promotional" },
  { title: "Online Wildlife Permitting and Management System — UAT Highlights", facebookUrl: "https://www.facebook.com/infocusofficial6/videos/1201723515320953/", openExternally: true, thumbnail: "/facebook-videos/1F8dEYMMjC.webp", category: "Institutional" },
];

// From youtube.com/@filmsbyayan (Nov 2026). Categories are a best guess from the titles — adjust freely.
export const videos: Video[] = [
  { title: "Sa Likod ng Maskara", youtubeId: "YEGkrz1jmI0", duration: "5:01", category: "Films", award: "Champion — DOST Kuwentolohiya Short Video Contest, Marinduque Innovation Fest 2026", featured: true },
  { title: "BANTAYAN - 2024", youtubeId: "6wrzTJIKSVs", duration: "38:00", category: "Films" },
  { title: "CICS in the Spotlight: Pageant 2023", youtubeId: "tV8deSUFZwA", duration: "0:45", category: "Academic" },
  { title: "BOXING PERFORMANCE 2024", youtubeId: "4jOlRs3mIeA", duration: "2:14", category: "Academic" },
  { title: "Governor SOPA 2025", youtubeId: "MhgBTs2zTEE", duration: "24:26", category: "Institutional", mobileCategory: "Reports" },
  { title: "PhilArm — Official Promotional Video 2025", youtubeId: "UQbEVW6hAFg", duration: "3:36", category: "Promotional" },
  { title: "Escaping from the Relentless Chain of Despair", youtubeId: "BW-O15jR48A", duration: "18:56", category: "Films" },
  { title: "AVP Presidential Report", youtubeId: "Yx2TqoknXIk", duration: "18:44", category: "Institutional", mobileCategory: "Reports" },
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
  { title: "RECAP 2023", youtubeId: "ZqEVg9cWYYk", duration: "3:57", category: "Academic" },
  { title: "CICS SDVE - Students Week 2024", youtubeId: "elKxsMGRSA4", duration: "5:03", category: "Academic" },
];

// Shown in the videos grid right after the CICS Study Center promo (see Videos.tsx).
export const cicsHymn: Video = { title: "The Greatest Marvel of the World — CICS Hymn", youtubeId: "WiZQFU0fcDQ", duration: "2:07", category: "Institutional", thumbnail: "/videos/cics-hymn.webp" };

const firstVideoIds = [
  "6wrzTJIKSVs", "tV8deSUFZwA", "MhgBTs2zTEE", "GR-vrg0N6ac", "Yx2TqoknXIk",
  "2GMTw0KB_wI", "-8QS3jL63Iw", "744qgM-CN4o", "1wbASitdvnE",
];
const videoListPriority = new Map(firstVideoIds.map((id, index) => [id, index]));

export const videoList = [...videos].sort(
  (a, b) => (videoListPriority.get(a.youtubeId) ?? firstVideoIds.length) -
    (videoListPriority.get(b.youtubeId) ?? firstVideoIds.length),
);

export const youtubeThumb = (id: string, quality: "hq" | "maxres" = "hq") =>
  `https://i.ytimg.com/vi/${id}/${quality === "maxres" ? "maxresdefault" : "hqdefault"}.jpg`;
export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
export const facebookEmbed = (url: string) => `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`;
