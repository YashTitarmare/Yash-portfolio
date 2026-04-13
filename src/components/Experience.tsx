"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Stripe",
    period: "Jan 2023 - Present",
    location: "San Francisco, CA",
    description: "Leading the redesign of the Stripe Dashboard, implementing a new design system that improved developer experience by 40%. Architecting micro-frontend solutions for enterprise clients.",
    tags: ["React", "TypeScript", "Design Systems"],
  },
  {
    role: "Full Stack Developer",
    company: "Vercel",
    period: "Mar 2021 - Dec 2022",
    location: "Remote",
    description: "Built and shipped features for the Vercel dashboard, including the analytics suite and deployment previews. Collaborated with the design team to create the new v3 documentation site.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    role: "UI/UX Designer & Developer",
    company: "Figma",
    period: "Jun 2019 - Feb 2021",
    location: "San Francisco, CA",
    description: "Designed and developed interactive components for FigJam and contributed to the design system. Created prototypes for new features with user testing and iteration.",
    tags: ["Figma", "React", "Prototyping"],
  },
  {
    role: "Junior Web Developer",
    company: "Agency Studio",
    period: "Aug 2018 - May 2019",
    location: "Los Angeles, CA",
    description: "Developed responsive websites and web applications for diverse clients. Collaborated with senior developers and designers on brand identity projects.",
    tags: ["JavaScript", "CSS", "WordPress"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 bg-background-secondary/50 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-accent-cyan/10 rounded-full blur-[128px]" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">My Journey</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex items-center gap-8 mb-12 ${
                i % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                <motion.div
                  className="glass rounded-card p-8 inline-block transition-all duration-300 hover:border-accent-purple/30"
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.1)" }}
                >
                  <div className={`flex items-center gap-2 mb-3 ${i % 2 === 0 ? "justify-end" : "justify-start"}`}>
                    <Briefcase className="w-4 h-4 text-accent-glow" />
                    <span className="text-xs text-accent-glow font-medium">{exp.period}</span>
                  </div>
                  
                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <div className={`flex items-center gap-3 mb-4 ${i % 2 === 0 ? "justify-end" : "justify-start"}`}>
                    <span className="text-accent-blue font-semibold">{exp.company}</span>
                    <span className="text-text-secondary text-sm flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                  
                  <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? "justify-end" : "justify-start"}`}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-accent-purple/10 text-accent-glow border border-accent-purple/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  className="w-4 h-4 rounded-full bg-gradient-primary border-4 border-background"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: i * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.5 }}
                />
              </div>

              <div className="flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
