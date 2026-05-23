import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 90;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-background flex items-center justify-center py-28 px-4 md:px-8 lg:px-12 overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary-glow blur-3xl opacity-35 pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary-glow blur-3xl opacity-35 pointer-events-none -z-10 animate-float" />
      <div className="absolute inset-0 grid-bg opacity-[0.03] -z-20 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column (col-span-4) - Heading & Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="md:col-span-4 flex flex-col items-start text-left z-10"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-[#0F172A] mb-6 select-none">
            Code.
            <br />
            Create.
            <br />
            Scale.
          </h1>

          <p className="text-muted text-sm sm:text-base font-light leading-relaxed mb-8 max-w-md">
            Anshul Narang is an India-based full-stack developer dedicated to building impactful, visually stunning digital experiences and scalable software architectures.
          </p>

          <button
            onClick={handleScrollToProjects}
            className="group flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:from-[#1D4ED8] hover:to-[#6D28D9] text-[#ffffff] font-semibold text-sm transition-all duration-300 interactive shadow-lg shadow-[#2563EB]/15 hover:shadow-[#7C3AED]/25 active:scale-95 cursor-pointer"
          >
            <span>See My Works</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </motion.div>

        {/* Center Column (col-span-4) - Portrait Cutout with Name Title Above It */}
        <div className="md:col-span-4 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[460px] md:min-h-[500px] gap-3">
          {/* Name text positioned above the image */}
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-2xl sm:text-3xl font-black tracking-widest text-white uppercase text-center font-sans select-none drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] z-10"
          >
            Anshul Narang
          </motion.h2>

          {/* Radial ambient glows behind portrait */}
          <div className="absolute w-72 h-72 rounded-full bg-purple-600/15 blur-[80px] -translate-x-6 z-0 pointer-events-none animate-pulse-slow" />
          <div className="absolute w-72 h-72 rounded-full bg-cyan-500/10 blur-[80px] translate-x-6 z-0 pointer-events-none animate-pulse-slow" style={{ animationDelay: "2s" }} />

          {/* Portrait Image centered, blending natively into site background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.15 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative w-[300px] sm:w-[350px] md:w-full max-w-[400px] aspect-[681/1024] z-10 mx-auto"
          >
            <img
              src="/developer_hero.png"
              alt="Anshul Narang"
              className="w-full h-full object-cover object-center mix-blend-screen opacity-95 transition-all duration-300"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%)",
                maskImage: "linear-gradient(to bottom, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 100%)"
              }}
            />
          </motion.div>
        </div>

        {/* Right Column (col-span-4) - Two Stacked Content Blocks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="md:col-span-4 flex flex-col gap-12 z-10 justify-center"
        >
          {/* Block 1 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-col items-start text-left group border-l-2 border-white/5 hover:border-primary pl-5 py-1 transition-all duration-300"
          >
            <h3 className="text-sm font-bold text-white tracking-wide group-hover:text-primary transition-colors uppercase mb-2">
              System Engineering
            </h3>
            <p className="text-muted text-[11px] sm:text-xs font-light leading-relaxed">
              Creating robust, high-performance web systems and full-stack architectures driven by scalability and clean patterns.
            </p>
          </motion.div>

          {/* Block 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="flex flex-col items-start text-left group border-l-2 border-white/5 hover:border-secondary pl-5 py-1 transition-all duration-300"
          >
            <h3 className="text-sm font-bold text-white tracking-wide group-hover:text-secondary transition-colors uppercase mb-2">
              User Experiences
            </h3>
            <p className="text-muted text-[11px] sm:text-xs font-light leading-relaxed">
              Designing visually stunning, highly interactive frontends with seamless layouts, fluid motion, and pixel-perfect aesthetics.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
