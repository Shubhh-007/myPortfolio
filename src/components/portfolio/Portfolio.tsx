import { MouseGlow } from "./MouseGlow";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Skills } from "./Skills";
import { Projects } from "./Projects";
import { DSA } from "./DSA";
import { Experience } from "./Experience";
import { Education } from "./Education";
import { Certifications } from "./Certifications";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

export function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.orange.500/15%),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0705_0%,#0d0906_50%,#08060a_100%)]" />
        <div className="animate-blob absolute -left-24 top-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div
          className="animate-blob absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-3xl"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="animate-blob absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-600/15 blur-3xl"
          style={{ animationDelay: "-8s" }}
        />
        {/* grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <ScrollProgress />
      <MouseGlow />
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DSA />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}