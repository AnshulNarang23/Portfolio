import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Download } from "lucide-react";
import { Skiper58 } from "@/components/v1/skiper58";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#", index: "01" },
    { name: "About", href: "#about", index: "02" },
    { name: "Projects", href: "#projects", index: "03" },
    { name: "Experience", href: "#experience", index: "04" },
    { name: "Contact", href: "#contact", index: "05" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Centered Floating Capsule Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 py-5 pointer-events-none flex justify-center"
      >
        <div className="pointer-events-auto">
          <nav
            className={`flex items-center justify-between w-[320px] md:w-[540px] lg:w-[600px] px-5 py-2 rounded-full border transition-all duration-500 glass shadow-[0_10px_35px_rgba(19,75,66,0.06)] ${
              scrolled
                ? "border-purple-500/20 bg-background/50 shadow-purple-500/5 py-2.5"
                : "border-white/5 bg-white/2"
            }`}
          >
            {/* Menu Hamburger Trigger on the Left (in place of Logo) */}
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 rounded-full border border-white/5 hover:border-cyan-500/30 bg-white/3 text-muted hover:text-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.05)] interactive cursor-pointer glass"
              aria-label="Open Menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Email in the Center */}
            <a 
              href="mailto:anshulnarang49@gmail.com" 
              className="hidden md:block font-mono text-[11px] lg:text-xs text-white/50 hover:text-cyan-400 transition-colors duration-300 tracking-tight"
            >
              anshulnarang49@gmail.com
            </a>

            {/* Empty space placeholder on the Right */}
            <div className="w-8 h-8 hidden md:block" />
          </nav>
        </div>
      </motion.header>

      {/* Floating Right Actions Bar (Parallel to Navbar) */}
      <div className="fixed top-5 right-4 md:right-8 z-40 hidden md:flex items-center gap-2 pointer-events-auto">
        {/* GitHub Link */}
        <a
          href="https://github.com/AnshulNarang23"
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-full border border-white/5 hover:border-cyan-500/30 bg-white/3 text-muted hover:text-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.05)] interactive cursor-pointer glass"
          aria-label="GitHub"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
        </a>

        {/* LinkedIn Link */}
        <a
          href="https://linkedin.com/in/anshulnarang23"
          target="_blank"
          rel="noreferrer"
          className="p-2.5 rounded-full border border-white/5 hover:border-cyan-500/30 bg-white/3 text-muted hover:text-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.05)] interactive cursor-pointer glass"
          aria-label="LinkedIn"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>

        {/* Resume Download Button */}
        <a
          href="/Resume_Anshul_Narang.pdf"
          download="Resume_Anshul_Narang.pdf"
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/5 hover:border-cyan-500/30 bg-white/3 text-muted hover:text-cyan-400 text-xs font-mono font-medium transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.05)] interactive cursor-pointer glass"
        >
          <Download className="w-3.5 h-3.5" />
          <span>RESUME</span>
        </a>
      </div>

      {/* Floating Center Card Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs cursor-pointer overflow-hidden"
          >
            {/* Centered Phone-sized Menu Card (Expanded Width) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-[92%] max-w-[560px] h-[85vh] max-h-[720px] rounded-[32px] border border-white/10 bg-[#070707]/80 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.7)] flex flex-col justify-between p-6 overflow-hidden cursor-default"
            >
              {/* Card Top Bar */}
              <div className="flex items-center justify-end w-full">
                {/* Close Button */}
                <button
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-sm tracking-widest font-black text-[#ffffff] hover:text-cyan-400 transition-colors uppercase cursor-pointer"
                >
                  CLOSE
                </button>
              </div>

              {/* Centered Massive Navigation Menu Links */}
              <div className="flex-1 flex flex-col items-center justify-center py-6">
                <Skiper58
                  items={menuItems}
                  onItemClick={(href) => {
                    setMenuOpen(false);
                    const targetId = href.substring(1);
                    if (targetId) {
                      const element = document.getElementById(targetId);
                      if (element) {
                        // Offset scroll positioning to clear our floating top capsule navbar
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - 90;
                        
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth"
                        });
                      }
                    } else {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
