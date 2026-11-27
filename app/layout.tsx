import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { IntroProvider } from "@/components/ui/Intro";
import { profile } from "@/data/profile";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

const description = `${profile.tagline} Portfolio of ${profile.name} — UI/UX design, software development and video production from ${profile.location}.`;

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL on Vercel so link previews use the real domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${profile.name} — ${profile.headline}`,
  description,
  openGraph: {
    title: `${profile.name} — ${profile.headline}`,
    description,
    type: "website",
    images: [{ url: "/portrait.webp", width: 1000, height: 1250, alt: profile.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#061012" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Extensions can inject attributes on the root element before hydration.
    <html lang="en" suppressHydrationWarning>
      <body
        // Extensions such as Grammarly can add body attributes before React hydrates.
        suppressHydrationWarning
        className={`${anton.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <AmbientBackground />
        <IntroProvider>{children}</IntroProvider>
        <div aria-hidden className="grain" />
        <CustomCursor />
      </body>
    </html>
  );
}
