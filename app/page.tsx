import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Recognition } from "@/components/sections/Recognition";
import { Skills } from "@/components/sections/Skills";
import { Videos } from "@/components/sections/Videos";
import { Work } from "@/components/sections/Work";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { roles } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Scroll-reactive band of roles between the hero and the rest of the page */}
        <div className="relative z-40 -mt-16 overflow-x-clip pb-10 pt-6 md:z-10 md:-my-4 md:py-10">
          <VelocityMarquee words={roles} />
        </div>
        <About />
        <Skills />
        <Work />
        <Videos />
        <Experience />
        <Recognition />
        <Contact />
      </main>
    </>
  );
}
