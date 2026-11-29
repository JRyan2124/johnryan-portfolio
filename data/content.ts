// Experience, Recognition and Contact content. Source: CV - John Ryan.pdf (Nov 2026).
// Edit text here — no JSX needed.
// Privacy: the phone number and the character references' contact details are deliberately NOT here.

export type ExperienceItem = {
  role: string;
  org?: string;
  period: string;
  year: number; // used by the counting year in the timeline
  detail: string;
  youtubeId?: string;
  // For videos hosted on Facebook instead of YouTube.
  facebook?: { url: string; thumbnail: string };
};

export const work: ExperienceItem[] = [
  { role: "Multimedia Artist & Designer", org: "MarSU — College of Information and Computing Sciences", period: "Mar 2026", year: 2026, detail: "Led the video production and editing of a 90-minute accreditation AVP — video integration, post-production and quality control showcasing institutional achievements, programs and facilities.", youtubeId: "1wbASitdvnE" },
  { role: "Video Editor & Videographer", org: "STRASUC Highlights Video", period: "Nov 2025", year: 2025, detail: "One of the videographers, and handled the editing of the STRASUC highlights video.", youtubeId: "GR-vrg0N6ac" },
  { role: "Video Editor", org: "PhilArm", period: "Aug — Sep 2025", year: 2025, detail: "Conceptualized and edited a promotional video supporting PhilArm’s presentation at international stakeholder meetings.", youtubeId: "UQbEVW6hAFg" },
  { role: "Video Editor", org: "Wildlife Permitting System — UAT", period: "Aug 2025", year: 2025, detail: "Edited a video documenting the User Acceptance Testing of the Wildlife Permitting System, a collaboration between DENR–PENRO Marinduque and MarSU–CICS.", facebook: { url: "https://www.facebook.com/infocusofficial6/videos/1201723515320953/", thumbnail: "/facebook-videos/1F8dEYMMjC.webp" } },
  { role: "Multimedia Artist & Designer", org: "State of the Province Address (SOPA)", period: "Oct 2024 — Feb 2025", year: 2024, detail: "Contributed to a 300-slide multimedia presentation — video production and editing, motion graphics, visual effects, graphic design and data visualization.", youtubeId: "MhgBTs2zTEE" },
  { role: "Multimedia Artist & Designer", org: "2025 Presidential Report", period: "Jul — Aug 2024", year: 2024, detail: "Led the video production and editing of a 15-minute multimedia presentation — videography, motion graphics, editing and post-production.", youtubeId: "Yx2TqoknXIk" },
  { role: "Video Editor & Videographer", org: "MarSU — CICS", period: "2023 — 2026", year: 2023, detail: "Filmed and edited the CICS Hymn, the CICS Study Center intro, a promotional video for the college, and pageant videos.", youtubeId: "Z-DzszkN0oA" },
  { role: "Layout Artist · Videographer · Editor · Photographer", org: "InFocus Publication and Broadcasting Team", period: "2023 — Present", year: 2023, detail: "Designed publication layouts, documented campus events through photography and videography, and edited multimedia for news coverage and promotions." },
  { role: "Live Streaming Technical Operator", org: "Freelance", period: "2023 — Present", year: 2023, detail: "Managed live broadcasts in OBS Studio — camera switching and stream monitoring." },
  { role: "UI/UX Designer", org: "Freelance", period: "2023 — Present", year: 2023, detail: "User-friendly wireframes and interface designs for web and mobile apps with consistent visual style and easy navigation." },
  { role: "Graphic Designer & Video Editor", org: "Freelance", period: "2018 — Present", year: 2018, detail: "Logos, posters, invitations, infographics, social media graphics, presentation layouts, apparel and tarpaulin designs — plus photography, videography and post-production." },
];

export const leadership: ExperienceItem[] = [
  { role: "System Analyst", org: "VELLA", period: "2025 — Present", year: 2025, detail: "System planning, requirements analysis and team coordination, while designing interfaces, wireframes and UX and contributing to frontend development." },
  { role: "Associate Editor-in-Chief", org: "InFocus Publication and Broadcasting Team", period: "2024 — Present", year: 2024, detail: "Supervises editorial and creative operations — coordinating production, reviewing publication materials, ensuring quality and consistency." },
  { role: "Chief Videographer and Editor", org: "InFocus Publication and Broadcasting Team", period: "2024 — Present", year: 2024, detail: "Leads the videography and editing team across multimedia production, event coverage and post-production." },
  { role: "Class President", org: "MarSU — College of Information and Computing Sciences", period: "2023 — Present", year: 2023, detail: "Leads class activities and serves as the primary liaison between students, faculty and university administration." },
  { role: "Sangguniang Kabataan Kagawad", org: "Barangay Lamesa, Santa Cruz, Marinduque", period: "2023 — Present", year: 2023, detail: "Supports youth development programs, coordinates community activities, and helps with event planning, documentation and promotional materials." },
  { role: "Layout Artist", org: "InFocus Publication and Broadcasting Team", period: "2023 — 2025", year: 2023, detail: "Designed publication layouts and visual materials with consistent branding and engaging presentation." },
];

export type AwardKind = "champion" | "award" | "speaker" | "academic" | "event";

// Links to the Facebook posts about an award, shown as "View post(s)" in its gallery.
type AwardPost = { label: string; url: string };
// public/awards/<prefix>-1.webp … <prefix>-<count>.webp
const photoSet = (prefix: string, count: number) => Array.from({ length: count }, (_, i) => `/awards/${prefix}-${i + 1}.webp`);

export const awards: { title: string; event: string; date?: string; kind: AwardKind; photos?: string[]; posts?: AwardPost[]; video?: string }[] = [
  { title: "Top 12 Finalist", event: "Philippine Startup Week — National Flash Pitching for SIW 2027 Indonesia (75+ startups)", date: "Nov 2026", kind: "award", photos: photoSet("top12", 12), posts: [
    { label: "InFocus", url: "https://www.facebook.com/infocusofficial6/posts/pfbid0rDDEz6upoSeKaBCqrW1SHXZx9i4wYaBs8cGmUi71JWoRHbzb1q3D9t5EcesLTka3l" },
    { label: "ICIA", url: "https://www.facebook.com/icia.world/posts/pfbid02tJeoCFH3ideWRajT25A11zaZkbguM6TUYi2h1si79eFMmhByZTNjK7vghxaYMu22l" },
    { label: "Sentro", url: "https://www.facebook.com/themscians/posts/pfbid02rDKWu5mSJP9ukXuY6W4ASjv1s1SN2vXizoMxeyn54FVqtRQvJbRSxN9vXVmUpExFl" },
    { label: "Marinduque State University", url: "https://www.facebook.com/marinduquestateuniversity/posts/pfbid09RB6XJaXg6WADwAxgnwWJgnVcXrHKRvAdzGncyTAPC2LUgGfFz9uGkbMJkRcgZF8l" },
  ] },
  { title: "Startup Exhibitor", event: "Philippine Startup Week 2026, Quezon City — Team VELLA", date: "Nov 2026", kind: "event", photos: photoSet("startup-week", 31), posts: [{ label: "VELLA", url: "https://www.facebook.com/vella.savinglives/posts/pfbid0m8zwi7eymresLckvUUUGnhgRqmzQaB4hniQAK5WJYCZsxSTijtD1QUTpWKtxzv4Cl" }] },
  { title: "National Exhibitor", event: "DOST LEVEL UP 3.0 · NSTW, General Santos City · Myth Mayhem co-developer, Team Elemento (MarSU)", date: "Nov 2026", kind: "event" },
  { title: "2nd Runner-Up", event: "eGames Sport Development Challenge · Marinduque Innovation Fest 2026 · Myth Mayhem co-developer, Team Elemento (MarSU)", date: "Oct 2026", kind: "award" },
  { title: "Regional Champion", event: "DOST-MIMAROPA LEVEL UP 3.0: Esports Game Dev Challenge, Students Category · 1st place, 83.25% · Myth Mayhem co-developer, Team Elemento (MarSU)", date: "Oct 2026", kind: "champion" },
  { title: "Champion", event: "DOST Kuwentolohiya Short Video Contest — “Sa Likod ng Maskara”, Marinduque Innovation Fest 2026", date: "Oct 2026", kind: "champion", photos: photoSet("kuwentolohiya", 4), posts: [
    { label: "InFocus", url: "https://www.facebook.com/infocusofficial6/posts/pfbid0279o1YGjVR8uQrxvQo5VXR1BvgNTtVMWuq2iwrf8qqahtUMZGt6q9tVTdwJdvyozgl" },
    { label: "Marinduque State University", url: "https://www.facebook.com/photo/?fbid=1623766179780751&set=a.473689971455050" },
    { label: "Reel", url: "https://www.facebook.com/reel/1008503048574138" },
    { label: "Photo post 1", url: "https://www.facebook.com/photo/?fbid=122198367848938780&set=a.122137504646938780" },
    { label: "Photo post 2", url: "https://www.facebook.com/photo/?fbid=122199094244938780&set=a.122137504646938780" },
  ] },
  { title: "Resource Speaker", event: "Empowering MIMAROPA Startups — DICT MIMAROPA", date: "Jul 2026", kind: "speaker", photos: photoSet("mimaropa-startups", 1), posts: [{ label: "DICT Region IVB — MIMAROPA", url: "https://www.facebook.com/dictr4b/posts/pfbid02aVXPs1V5LrYEWi2HvCkMuKxQZiXef7y1iKKLXyxCzfdF4uhHg7Y1mS7GmHSD4eYJl" }] },
  { title: "Student Speaker", event: "MarSU SDG Fridays 2026 — Team VELLA, with HCMUT Vietnam", date: "Jul 2026", kind: "speaker", photos: photoSet("sdg-fridays", 3), posts: [
    { label: "Sentro", url: "https://www.facebook.com/photo/?fbid=1443736497772856&set=a.447890520690797" },
    { label: "InFocus", url: "https://www.facebook.com/photo/?fbid=122317326272074473&set=a.122095119434074473" },
    { label: "Photo post", url: "https://www.facebook.com/photo/?fbid=122215495322505763&set=a.122112890462505763" },
  ] },
  { title: "Best Pitch Presenter", event: "Philippine StartUp Challenge (National) — Clark, Pampanga", date: "Dec 2025", kind: "award", photos: photoSet("best-pitch", 63), posts: [
    { label: "Sentro", url: "https://www.facebook.com/themscians/posts/pfbid0xzhLfYruZPhAvEpR8dQbtcy6VJmoEJgmtR4ZqudYCo1LEoArwrZrjTQ2otNmpET2l" },
    { label: "InFocus — Just In", url: "https://www.facebook.com/infocusofficial6/posts/pfbid022JoB23SUZMFMsEX5S4F9V6Z4Gbo4NPxDZjfWxQKADHb4CyvhLFubDufvUxo7LgwRl" },
    { label: "DICT Region IVB — MIMAROPA", url: "https://www.facebook.com/dictr4b/posts/pfbid0uJ6e25AfURwHpTogwXs37MUyQtq3tMghgCXjqxzTM612AU2pXVbwR6dn9WPrtGYnl" },
    { label: "InFocus — PSC Recap", url: "https://www.facebook.com/infocusofficial6/posts/pfbid02gohvQZ7QAcfJTUP3tWxVQWEvKjXhdzNvgvywJb4gc2WE1MsFXG6Qipo6LtFQ9GSol" },
  ] },
  { title: "2nd Runner-Up", event: "Base Hackathon — Game Development", date: "Nov 2025", kind: "award", photos: photoSet("base-hackathon", 1), posts: [{ label: "InFocus", url: "https://www.facebook.com/photo/?fbid=122282283458074473&set=a.122095119434074473" }] },
  { title: "Regional Champion", event: "Philippine StartUp Challenge — MIMAROPA", date: "Oct 2025", kind: "champion", photos: photoSet("psc-regional", 15), posts: [
    { label: "InFocus", url: "https://www.facebook.com/infocusofficial6/posts/pfbid0Hwtz4dAh2fjqhXMZgfva7J1HGrR3DHSJvHvDQA87tLQBBQg8tKXUZ9jjUHpxXEiml" },
    { label: "DICT Region IVB — MIMAROPA", url: "https://www.facebook.com/photo/?fbid=849743841042613&set=a.118043294212675" },
    { label: "Marinduque State University", url: "https://www.facebook.com/marinduquestateuniversity/posts/pfbid02HJewd4GHBdMwSZ2U328fPGgH1TB4uYUy5KQchfDk4zLkU7cLnCUxDfwz9S1ive4il" },
    { label: "Photo post", url: "https://www.facebook.com/photo/?fbid=1269339921907078&set=a.472531001587978" },
    { label: "Sentro", url: "https://www.facebook.com/themscians/posts/pfbid0Tb3zb3mgSfMVH8DiAcGoWwwUHMcrAgAtHqN22Q9gnwUm91YN28ZXzKbCbrMu7Bmol" },
  ] },
  { title: "Champion", event: "ENEDA National Conference — Product Pitching · Red Cross CareConnect", date: "Aug 2025", kind: "champion", photos: photoSet("eneda", 24), posts: [
    { label: "InFocus", url: "https://www.facebook.com/infocusofficial6/posts/pfbid054TniL83Rof2NtYTBR8jmWSfKnGsYQHaiV6pQ1HJzytBQ1wkADuSKQRjCbAx6pJBl" },
    { label: "Photo post", url: "https://www.facebook.com/photo/?fbid=696439406779493&set=a.151591564597616" },
  ] },
  { title: "Best in Database Management", event: "MarSU–CICS · College-level recognition", date: "Jun 2025", kind: "academic" },
  { title: "Service Award", event: "MarSU–CICS · College-level recognition for accreditation multimedia production", date: "Jun 2025", kind: "award" },
  { title: "1st Runner-Up", event: "Same-Day Video Editing Competition — Best in Video Editing, Best in Picture, Best in Videography", date: "Oct 2024", kind: "award", photos: photoSet("sdve", 1), video: "elKxsMGRSA4", posts: [
    { label: "InFocus — Results", url: "https://www.facebook.com/infocusofficial6/posts/pfbid08TNKujuhH6d8oBZEhneY5HRsnkkvY6SY7SKArfVuJVvXPYYBHX2wozUWCbZaaGUul" },
    { label: "InFocus — Entry video", url: "https://www.facebook.com/infocusofficial6/videos/1064902135331933/" },
  ] },
  { title: "4th Runner-Up", event: "Radio Drama — Music Scorer", date: "Oct 2024", kind: "award", photos: photoSet("radio-drama", 1), posts: [{ label: "Photo post", url: "https://www.facebook.com/photo/?fbid=940365524776625&set=a.447890527357463" }] },
  { title: "Dean’s Lister", event: "MarSU–CICS · College-level recognition", date: "2023 — Present", kind: "academic", photos: photoSet("deans-list", 6), posts: [
    { label: "InFocus — post 1", url: "https://www.facebook.com/photo/?fbid=122313854084074473&set=a.122095119434074473" },
    { label: "InFocus — post 2", url: "https://www.facebook.com/photo/?fbid=122293543802074473&set=a.122095119434074473" },
    { label: "InFocus — post 3", url: "https://www.facebook.com/photo/?fbid=122257200980074473&set=a.122143835480074473" },
    { label: "InFocus — post 4", url: "https://www.facebook.com/photo/?fbid=122227183538074473&set=a.122095119434074473" },
    { label: "InFocus — post 5", url: "https://www.facebook.com/photo/?fbid=122202047846074473&set=a.122095119434074473" },
    { label: "InFocus — post 6", url: "https://www.facebook.com/photo/?fbid=122162269328074473&set=a.122095119434074473" },
  ] },
];

export const certifications = [
  { name: "Team1 Philippines University Connect", issuer: "Avalanche", date: "Apr 2026" },
  { name: "Blockchain Innovation Seminar", issuer: "Cryptita Plays", date: "Dec 2025" },
  { name: "Introduction to Java", issuer: "SoloLearn", date: "Dec 2025" },
  { name: "Java Intermediate", issuer: "SoloLearn", date: "Nov 2025" },
  { name: "Base Hackathon", issuer: "Base Philippines", date: "Nov 2025" },
  { name: "Digital Playbook", issuer: "MMAAP — Mimaropa", date: "Sep 2024" },
  { name: "Operating Systems Basics", issuer: "Cisco", date: "Feb 2024" },
];

export const contact = {
  headline: ["Let’s create", "something", "meaningful."],
  body: "Whether it’s a thoughtful digital product, a visual story, or a creative collaboration, I’d love to hear what you’re building.",
  email: "rodelasjohnryan@gmail.com",
  github: "https://github.com/JRyan2124",
  facebook: "https://www.facebook.com/johnryan.p.rodelas/",
  linkedin: "https://www.linkedin.com/in/john-ryan-rodelas-bb22791a2/",
  timezone: "Asia/Manila",
};
