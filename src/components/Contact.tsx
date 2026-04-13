"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/alexchen" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/alexchen" },
  { name: "Twitter", icon: Twitter, url: "https://twitter.com/alexchen" },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-32 bg-background-secondary/50 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-accent-purple/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-cyan/10 rounded-full blur-[128px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">Get in Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            Let&apos;s Work <span className="gradient-text">Together</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass rounded-card p-8">
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-accent-purple/10">
                    <Mail className="w-5 h-5 text-accent-glow" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Email</p>
                    <a href="mailto:hello@alexchen.dev" className="text-white hover:text-accent-glow transition-colors">
                      hello@alexchen.dev
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-accent-cyan/10">
                    <MapPin className="w-5 h-5 text-accent-cyan" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Location</p>
                    <p className="text-white">San Francisco, CA</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm text-text-secondary mb-4">Connect with me</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl glass border border-border hover:border-accent-purple/50 transition-all duration-300"
                      whileHover={{ y: -3, boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="w-5 h-5 text-text-secondary hover:text-accent-glow transition-colors" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass rounded-card p-8 space-y-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Name</label>
              <input
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-button bg-white/5 border border-border text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-purple/50 transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Email</label>
              <input
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="john@company.com"
                className="w-full px-4 py-3 rounded-button bg-white/5 border border-border text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-purple/50 transition-colors"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-secondary">Message</label>
              <textarea
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project..."
                rows={5}
                className="w-full px-4 py-3 rounded-button bg-white/5 border border-border text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-purple/50 transition-colors resize-none"
                required
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting || submitted}
              className={`w-full py-4 rounded-button font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                submitted
                  ? "bg-green-500"
                  : "bg-gradient-primary hover:shadow-glow"
              }`}
              whileHover={{ scale: submitted ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Sending...
                </>
              ) : submitted ? (
                "Message Sent!"
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
