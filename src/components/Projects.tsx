"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Nebula Dashboard",
    description: "A comprehensive analytics dashboard with real-time data visualization and AI-powered insights for SaaS businesses.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["React", "TypeScript", "D3.js", "Node.js"],
    live: "https://nebula-dash.io",
    github: "https://github.com/alexchen/nebula",
  },
  {
    title: "Quantum E-Commerce",
    description: "Modern e-commerce platform built with headless CMS and serverless architecture for lightning-fast performance.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["Next.js", "Stripe", "Tailwind", "PostgreSQL"],
    live: "https://quantum-store.com",
    github: "https://github.com/alexchen/quantum",
  },
  {
    title: "Aurora Design System",
    description: "A complete design system with 100+ components, tokens, and documentation for building consistent UIs.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    tags: ["Figma", "React", "Storybook", "Radix"],
    live: "https://aurora.design",
    github: "https://github.com/alexchen/aurora",
  },
  {
    title: "Velocity App",
    description: "Project management tool with kanban boards, time tracking, and team collaboration features.",
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80",
    tags: ["React", "GraphQL", "MongoDB", "AWS"],
    live: "https://velocity.team",
    github: "https://github.com/alexchen/velocity",
  },
  {
    title: "Nova Finance",
    description: "Personal finance tracker with AI-powered budgeting suggestions and investment portfolio analysis.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    tags: ["React Native", "Python", "TensorFlow", "Firebase"],
    live: "https://nova.finance",
    github: "https://github.com/alexchen/nova",
  },
  {
    title: "Pulse Analytics",
    description: "Social media analytics platform with sentiment analysis and competitor benchmarking tools.",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80",
    tags: ["Next.js", "Prisma", "OpenAI", "Vercel"],
    live: "https://pulse-analytics.io",
    github: "https://github.com/alexchen/pulse",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-accent-blue/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-purple/10 rounded-full blur-[128px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">My Work</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative glass rounded-card overflow-hidden cursor-pointer"
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.15)" }}
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60" />
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full glass hover:bg-accent-purple/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github className="w-4 h-4 text-white" />
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full glass hover:bg-accent-purple/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-4 h-4 text-white" />
                  </motion.a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-accent-glow transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-accent-glow opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                
                <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-accent-purple/10 text-accent-glow border border-accent-purple/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0 rounded-card border border-transparent group-hover:border-accent-purple/30 transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/alexchen"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-button glass border border-border font-medium text-white transition-all duration-300 hover:border-accent-purple/50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Projects on GitHub
            <Github className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
