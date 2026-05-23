import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

interface Milestone {
  id: number;
  role: string;
  company: string;
  duration: string;
  description: string[];
  type: "work" | "education";
}

export function Experience() {
  const milestones: Milestone[] = [
    {
      id: 1,
      role: "Independent Full-Stack Developer",
      company: "Personal & Academic Projects",
      duration: "2024 - Present",
      description: [
        "Architected and deployed full-stack e-commerce systems, banking ledgers, and AI prediction web portals using React, Node.js, Express, and MongoDB.",
        "Secured user sessions and protected account data using JWT authentication, bcrypt password hashing, and input validation layers.",
        "Optimized backend state routing and database SQL/NoSQL queries, achieving up to a 25% reduction in API response times."
      ],
      type: "work",
      },
      {
      id: 2,
      role: "B.Tech in Computer Science & Engineering",
      company: "Graphic Era Hill University, Dehradun",
      duration: "2022 - 2026",
      description: [
        "Undergraduate student currently maintaining a strong academic CGPA of 7.50.",
        "Deeply engaged in mastering Data Structures & Algorithms, Object-Oriented Programming (OOP), Operating Systems, and Computer Networks.",
        "Collaborated on multi-disciplinary engineering projects incorporating Machine Learning models (XGBoost, SVM) into interactive web dashboards."
      ],
      type: "education",
      },
      {
      id: 3,
      role: "Full-Stack Development & Certifications",
      company: "Udemy Bootcamp / AWS / Microsoft",
      duration: "2024",
      description: [
        "Completed an intensive, project-driven training bootcamp covering modern frontend, databases, and RESTful API architectures.",
        "Earned professional cloud & AI certifications including AWS Certified Cloud Practitioner and Microsoft Certified: AI Fundamentals."
      ],
      type: "education",
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001
  });

  const beadY = useTransform(scaleY, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" ref={containerRef} className="py-24 px-4 md:px-8 relative max-w-5xl mx-auto overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Journey
          </span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-1 w-20 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full origin-left"
        />
      </div>

      {/* Timeline track */}
      <div className="relative border-l border-white/10 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:h-full md:before:w-[1px] md:before:bg-white/10">
        
        {/* Animated glowing progress line and sticky tracking bead */}
        <motion.div
          style={{ scaleY }}
          className="absolute left-0 md:left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-primary to-secondary origin-top pointer-events-none z-20 shadow-[0_0_8px_rgba(37,99,235,0.4)] md:-translate-x-1/2"
        />
        <motion.div
          style={{ top: beadY, y: "-50%" }}
          className="absolute left-[-4.5px] md:left-1/2 w-[11px] h-[11px] rounded-full bg-primary border-2 border-white shadow-[0_0_12px_#2563EB] pointer-events-none z-30 md:-translate-x-1/2 transition-colors duration-300"
        />

        {milestones.map((milestone, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={milestone.id}
              className="relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-12 mb-16 last:mb-0"
            >
              {/* Central glowing icon node */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="absolute -left-3.5 md:left-1/2 md:-translate-x-1/2 w-7 h-7 rounded-full bg-background border border-white/20 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(255,255,255,0.05)]"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#2563EB]" />
              </motion.div>

              {/* Box container */}
              <motion.div
                initial={{ opacity: 0, y: 80, filter: "blur(10px)", scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{
                  type: "spring",
                  stiffness: 70,
                  damping: 18,
                  mass: 0.8,
                  delay: idx * 0.15,
                  duration: 0.8
                }}
                className={`flex flex-col ${
                  isEven ? "md:col-start-1 md:text-right" : "md:col-start-2"
                }`}
              >
                <div className={`p-6 rounded-3xl border border-white/5 bg-white/2 hover:bg-white/4 glass relative group transition-all duration-300 interactive ${
                  isEven ? "md:mr-2" : "md:ml-2"
                }`}>
                  {/* Glowing line overlay */}
                  <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-primary/20 pointer-events-none transition-colors" />

                  {/* Category Pill */}
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono font-medium text-muted mb-4 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}>
                    {milestone.type === "work" ? (
                      <Briefcase className="w-3 h-3 text-cyan-400" />
                    ) : (
                      <GraduationCap className="w-3 h-3 text-purple-400" />
                    )}
                    {milestone.type === "work" ? "Professional" : "Education"}
                  </div>

                  <span className={`flex items-center gap-1.5 text-xs font-mono text-purple-400 mb-2 md:group-hover:text-cyan-400 transition-colors ${
                    isEven ? "md:justify-end" : "md:justify-start"
                  }`}>
                    <Calendar className="w-3 h-3" />
                    {milestone.duration}
                  </span>

                  <h3 className="text-xl font-bold text-white mb-1">{milestone.role}</h3>
                  <h4 className="text-sm font-semibold text-muted mb-4">{milestone.company}</h4>

                  <ul className="space-y-2 text-xs font-light text-muted leading-relaxed list-none pl-0">
                    {milestone.description.map((bullet, bIdx) => (
                      <li key={bIdx} className={`flex gap-2 items-start ${isEven ? "md:flex-row-reverse md:text-right" : "text-left"}`}>
                        <span className="text-cyan-400 font-bold mt-0.5">•</span>
                        <span className="flex-1">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
