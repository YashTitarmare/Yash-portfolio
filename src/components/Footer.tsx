"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Twitter, Mail } from "lucide-react";

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/alexchen" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/alexchen" },
  { name: "Twitter", icon: Twitter, url: "https://twitter.com/alexchen" },
  { name: "Email", icon: Mail, url: "mailto:hello@alexchen.dev" },
];

export default function Footer() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background-secondary to-background" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent mb-16" />
        
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-display text-2xl font-bold gradient-text mb-4">
              Alex Chen
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Crafting exceptional digital experiences through clean code and thoughtful design. 
              Let&apos;s build something amazing together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <h4 className="font-display text-lg font-bold text-white mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScroll(link.href)}
                  className="text-text-secondary hover:text-accent-glow transition-colors text-sm"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:text-right"
          >
            <h4 className="font-display text-lg font-bold text-white mb-4">Connect</h4>
            <div className="flex gap-4 md:justify-end">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass border border-border hover:border-accent-purple/50 transition-all duration-300"
                  whileHover={{ y: -3, boxShadow: "0 0 20px rgba(139, 92, 246, 0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  <social.icon className="w-5 h-5 text-text-secondary hover:text-accent-glow transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-secondary"
        >
          <p>
            © 2024 Alex Chen. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 animate-pulse" /> and lots of caffeine
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-accent-purple/5 rounded-full blur-[64px]" />
    </footer>
  );
}
