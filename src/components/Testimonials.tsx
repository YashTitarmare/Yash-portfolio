"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CTO at TechFlow",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    content: "Alex consistently delivered exceptional work on our platform redesign. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable. Highly recommend!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Product Lead at Stripe",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    content: "Working with Alex was an absolute pleasure. He brought a level of polish and sophistication to our dashboard that exceeded all expectations. His code quality and design sense are top-tier.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder at DesignHub",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    content: "Alex has an rare combination of technical skill and design intuition. He helped us ship our MVP in record time while maintaining exceptional quality standards. A true professional.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Engineering Manager at Vercel",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    content: "Exceptional developer who truly understands both the technical and design aspects of product development. Alex's contributions significantly improved our team's velocity and code quality.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-32 bg-background-secondary/50 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-[128px]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            What Clients <span className="gradient-text">Say</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              onClick={prev}
              className="p-3 rounded-full glass border border-border hover:border-accent-purple/50 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </motion.button>
          </div>

          <div className="absolute -right-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              onClick={next}
              className="p-3 rounded-full glass border border-border hover:border-accent-purple/50 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </motion.button>
          </div>

          <div className="overflow-hidden px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl mx-auto"
              >
                <div className="glass rounded-panel p-8 md:p-12 text-center relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Quote className="w-10 h-10 text-accent-glow/30" />
                  </div>

                  <div className="flex justify-center mb-6">
                    <img
                      src={testimonials[current].image}
                      alt={testimonials[current].name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-accent-purple/30"
                    />
                  </div>

                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent-glow text-accent-glow" />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-8">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>

                  <div>
                    <h4 className="font-display text-lg font-bold text-white">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-accent-glow text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-gradient-primary"
                    : "bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
