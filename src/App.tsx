import { ParticlesBg } from "@/components/canvas/ParticlesBg";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-clip selection:bg-purple-600 selection:text-white">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Canvas Particles Network */}
      <ParticlesBg />

      {/* Floating Header */}
      <Navbar />

      {/* Core sections */}
      <main className="relative z-10">
        {/* Hero Landing */}
        <div id="home">
          <Hero />
        </div>

        {/* About & Skills */}
        <About />

        {/* Projects Filtering Grid */}
        <Projects />

        {/* Vertical Timeline Journey */}
        <Experience />

        {/* Glassmorphic Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
