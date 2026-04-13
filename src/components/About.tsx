"use client";

import { motion } from "framer-motion";
import { Download, MapPin, Award } from "lucide-react";

const skills = [
  "React", "TypeScript", "Next.js", "Node.js", "Figma", "Tailwind CSS"
];

const stats = [
  { number: "5+", label: "Years Experience" },
  { number: "50+", label: "Projects Completed" },
  { number: "30+", label: "Happy Clients" },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-[128px]" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">Get to know me</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-4 rounded-full bg-gradient-primary p-1 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-background-secondary overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 flex items-center justify-center">
                    <div className="text-8xl">👨‍💻</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-purple/20 rounded-2xl blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-cyan/20 rounded-2xl blur-xl" />
            </div>

            <div className="flex justify-center mt-8">
              <motion.button
                className="group flex items-center gap-3 px-6 py-3 rounded-button glass border border-border transition-all duration-300 hover:border-accent-purple/50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-5 h-5 text-accent-glow" />
                <span className="font-medium">Download Resume</span>
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-bold text-white">
                Hi, I&apos;m Alex Chen
              </h3>
              <p className="text-text-secondary leading-relaxed">
                A passionate Full-Stack Developer and UI/UX Designer based in San Francisco. 
                I specialize in creating beautiful, functional, and user-centric digital experiences.
              </p>
              <p className="text-text-secondary leading-relaxed">
                With over 5 years of experience, I&apos;ve had the privilege of working with startups, 
                agencies, and Fortune 500 companies to bring their digital visions to life. 
                My approach combines technical expertise with creative problem-solving.
              </p>
            </div>

            <div className="flex items-center gap-4 text-text-secondary">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-glow" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-accent-glow" />
                <span>Top Rated Designer</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-full glass text-sm font-medium text-text-secondary border border-border"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ borderColor: "rgba(139, 92, 246, 0.5)", textColor: "#ffffff" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
