import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: "Full-Stack" | "AI/ML" | "Backend" | "Frontend";
  description: string;
  tags: string[];
  gradient: string;
  link: string;
  image?: string;
}

export function Projects() {
  const [filter, setFilter] = useState<"All" | "Full-Stack" | "AI/ML" | "Backend" | "Frontend">("All");

  const categories: ("All" | "Full-Stack" | "AI/ML" | "Backend" | "Frontend")[] = [
    "All",
    "Full-Stack",
    "AI/ML",
    "Backend",
    "Frontend",
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: "HemaScope-AI-Based Health Risk Prediction System",
      category: "AI/ML",
      description: "Developed a responsive e-health platform integrating ML models (XGBoost, SVM) via Hugging Face REST APIs. Features risk classification dashboard, Chart.js trends, and dynamic PDF report generation.",
      tags: ["HTML/CSS", "JavaScript", "XGBoost", "SVM", "REST APIs", "Chart.js"],
      gradient: "from-[#0F172A] via-[#1E293B] to-[#2563EB]",
      link: "https://github.com/AnshulNarang23/HemaScope",
      image: "/hemascope.png",
    },
    {
      id: 2,
      title: "AI Job Preparation Web Application",
      category: "Full-Stack",
      description: "A GenAI powered platform featuring modular state management, custom query caching handling 100+ requests per session, and robust MongoDB integrations reducing API response latencies by 25%.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman"],
      gradient: "from-[#020617] via-[#091E3A] to-[#3B82F6]",
      link: "https://github.com/AnshulNarang23",
      image: "/ai_job_prep.jpg",
    },
    {
      id: 3,
      title: "Bank Transaction Backend Architecture",
      category: "Backend",
      description: "Designed a secure banking API infrastructure featuring ledger-based balance systems tracking 1000+ entries, JWT session authentication, and bcrypt password salting.",
      tags: ["Node.js", "Express.js", "JWT", "bcrypt", "MongoDB", "Postman"],
      gradient: "from-[#0F172A] via-[#1D4ED8] to-[#2563EB]",
      link: "https://github.com/AnshulNarang23",
      image: "/bank_transaction.jpg",
    },
    {
      id: 4,
      title: "MYSHOP SHOWCASE",
      category: "Frontend",
      description: "A fully responsive e-commerce platform incorporating product searches, category-based filters, LocalStorage-backed cart persistence, and micro-interactions powered by Framer Motion and GSAP.",
      tags: ["React.js", "Tailwind CSS", "LocalStorage", "Framer Motion", "GSAP"],
      gradient: "from-[#020617] via-[#1E293B] to-[#1D4ED8]",
      link: "https://github.com/AnshulNarang23/My-Shop-Showcase",
      image: "/myshop.jpg",
    },
    {
      id: 5,
      title: "Rhythmic.io Interactive Landing Page",
      category: "Frontend",
      description: "A visually striking business landing page utilizing Locomotive.js scroll dynamics and Swiper.js layout engines. Attained a 90+ performance score on Lighthouse audits.",
      tags: ["HTML/CSS", "JavaScript", "Locomotive.js", "Swiper.js", "Lighthouse"],
      gradient: "from-[#0F172A] via-[#3B82F6] to-[#2563EB]",
      link: "https://anshulnarang23.github.io/Responsive-Website/",
      image: "/rhythmic.jpg",
    },
    {
      id: 6,
      title: "CODEVIZ – Educational Compiler",
      category: "Backend",
      description: "Developed a lexical analyzer recognizing 30+ token types using regex/automata, and a recursive descent parser supporting 12+ grammar rules with 15+ AST node classes. Integrated with frontend visualizations.",
      tags: ["JavaScript", "Regex", "Automata", "AST", "Compiler Design"],
      gradient: "from-[#020617] via-[#172554] to-[#3B82F6]",
      link: "https://github.com/SujalBisht01/CODEVIZ-EDUCATIONAL_COMPILER",
      image: "/codeviz.png",
    },
    {
      id: 7,
      title: "Full-Stack Role-Based Task Manager",
      category: "Full-Stack",
      description: "Engineered a role-based task management dashboard with distinct Admin/Employee panels. Manages workflows for 5+ user roles with LocalStorage task persistence and Optimized Context API state, reducing UI lag by 30%.",
      tags: ["React.js", "Tailwind CSS", "Context API", "LocalStorage", "Netlify"],
      gradient: "from-[#0F172A] via-[#1E3A8A] to-[#2563EB]",
      link: "https://689c40b5d8dffab26ccdb4eb--celebrated-duckanoo-0406d6.netlify.app/",
      image: "/task_manager.png",
    },
  ];

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative max-w-6xl mx-auto overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          Selected{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Projects
          </span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full origin-left mb-10"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 interactive ${
                filter === cat
                  ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-[#ffffff] shadow-[0_0_15px_rgba(37,99,235,0.25)]"
                  : "bg-white/5 border border-white/5 hover:border-white/10 text-muted hover:text-[#0F172A] glass"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 18 }}
              className="group rounded-3xl border border-white/5 bg-white/2 hover:bg-white/4 glass flex flex-col justify-between overflow-hidden transition-all duration-300 relative interactive"
            >
              {/* Top Graphic Panel */}
              <div className="relative h-48 w-full overflow-hidden">
                {/* Background graphic illustration / gradient backup */}
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-80 group-hover:scale-110 transition-transform duration-700`} />
                )}
                {/* Subtle color gradient mask on top of the image to blend it with our portfolio styling */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
                <div className="absolute inset-0 grid-bg opacity-30" />
                
                {/* Micro Icons */}
                <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                  <span className="px-2.5 py-1 text-[10px] font-mono uppercase bg-black/40 backdrop-blur-md rounded-md border border-white/10 text-white">
                    {project.category}
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 bg-black/40 backdrop-blur-xs">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-white text-black hover:bg-cyan-400 transition-colors"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Bottom Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-muted text-sm font-light leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-muted group-hover:border-purple-500/10 group-hover:text-purple-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
