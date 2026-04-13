"use client";

import { motion } from "framer-motion";
import { 
  Code2, Palette, Database, Wrench, 
  FileCode, Layers, Globe, Terminal
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "#8B5CF6",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Database,
    color: "#3B82F6",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 80 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    title: "Design",
    icon: Palette,
    color: "#06B6D4",
    skills: [
      { name: "Figma", level: 90 },
      { name: "UI/UX Design", level: 85 },
      { name: "Prototyping", level: 80 },
      { name: "Design Systems", level: 85 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "#6366F1",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "AWS / Vercel", level: 80 },
      { name: "CI/CD", level: 75 },
    ],
  },
];

const tools = [
  { name: "VS Code", icon: FileCode },
  { name: "Figma", icon: Palette },
  { name: "Git", icon: Terminal },
  { name: "React", icon: Layers },
  { name: "Next.js", icon: Globe },
  { name: "Node", icon: Terminal },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 bg-background-secondary/50">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">What I know</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass rounded-card p-8 transition-all duration-300 hover:border-accent-purple/30"
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.1)" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div 
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <category.icon className="w-6 h-6" style={{ color: category.color }} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">{skill.name}</span>
                      <span className="text-white font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${category.color}, ${category.color}80)` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 + 0.3, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="font-display text-2xl font-bold text-white mb-8">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                className="group flex items-center gap-3 px-6 py-4 rounded-card glass border border-border cursor-pointer transition-all duration-300 hover:border-accent-purple/50 hover:bg-accent-purple/5"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
              >
                <tool.icon className="w-5 h-5 text-accent-glow" />
                <span className="font-medium text-text-secondary group-hover:text-white transition-colors">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
