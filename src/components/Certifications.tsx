"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar } from "lucide-react";

const certifications = [
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google",
    date: "Dec 2023",
    credentialId: "GUX-2023-0847",
    verifyUrl: "https://www.credly.com",
    color: "#4285F4",
  },
  {
    title: "Meta Frontend Developer Professional Certificate",
    issuer: "Meta",
    date: "Sep 2023",
    credentialId: "MFD-2023-5129",
    verifyUrl: "https://www.coursera.org",
    color: "#0668E1",
  },
  {
    title: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services",
    date: "Jul 2023",
    credentialId: "AWS-DVA-C02-3847",
    verifyUrl: "https://aws.amazon.com/verification",
    color: "#FF9900",
  },
  {
    title: "Advanced React Patterns & Performance",
    issuer: "Frontend Masters",
    date: "May 2023",
    credentialId: "FM-2023-2847",
    verifyUrl: "https://frontendmasters.com",
    color: "#D4722C",
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    date: "Mar 2023",
    credentialId: "IBM-DS-2023-1029",
    verifyUrl: "https://www.credly.com",
    color: "#0530AD",
  },
  {
    title: "Certified Kubernetes Administrator",
    issuer: "Cloud Native Computing Foundation",
    date: "Jan 2023",
    credentialId: "CKA-2023-4829",
    verifyUrl: "https://www.cncf.io",
    color: "#326CE5",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent-purple/10 rounded-full blur-[128px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">Credentials</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            Certifications & <span className="gradient-text">Badges</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative"
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 bg-gradient-primary rounded-card opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />
              
              <div className="relative glass rounded-card p-6 border border-border transition-all duration-300 group-hover:border-accent-purple/30 h-full">
                <div className="flex items-start gap-4">
                  <motion.div
                    className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${cert.color}20` }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Award className="w-7 h-7" style={{ color: cert.color }} />
                  </motion.div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-accent-glow transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-semibold" style={{ color: cert.color }}>
                        {cert.issuer}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-secondary mt-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-text-secondary font-mono">
                    {cert.credentialId}
                  </span>
                  <motion.a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-medium text-accent-glow hover:text-white transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    Verify
                    <ExternalLink className="w-3 h-3" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
