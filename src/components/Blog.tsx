"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Clock, ArrowRight, Filter } from "lucide-react";

const blogPosts = [
  {
    title: "Building a Design System from Scratch with React and Tailwind",
    excerpt: "A comprehensive guide to creating a scalable design system that bridges design and development workflows.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    date: "Mar 15, 2024",
    readTime: "8 min read",
    tags: ["React", "Design Systems", "Tailwind CSS"],
  },
  {
    title: "The Future of Web Development: AI-Powered Components",
    excerpt: "Exploring how AI is revolutionizing the way we build user interfaces and the implications for developers.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    date: "Feb 28, 2024",
    readTime: "6 min read",
    tags: ["AI", "Web Dev", "Future"],
  },
  {
    title: "Mastering Micro-Interactions for Delightful UX",
    excerpt: "Learn how subtle animations and transitions can elevate your user experience from good to exceptional.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
    date: "Feb 10, 2024",
    readTime: "10 min read",
    tags: ["UX", "Animation", "UI Design"],
  },
  {
    title: "Performance Optimization Techniques for Next.js Apps",
    excerpt: "Practical strategies to speed up your Next.js applications and improve Core Web Vitals.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    date: "Jan 22, 2024",
    readTime: "12 min read",
    tags: ["Next.js", "Performance", "Optimization"],
  },
  {
    title: "The Art of Developer Experience: Building Tools for Builders",
    excerpt: "Why developer experience matters and how to create tools that developers love to use.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    date: "Jan 8, 2024",
    readTime: "7 min read",
    tags: ["DevEx", "Tools", "Productivity"],
  },
  {
    title: "Accessible by Design: Creating Inclusive Web Experiences",
    excerpt: "Understanding WCAG guidelines and implementing accessibility best practices in modern web apps.",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
    date: "Dec 18, 2023",
    readTime: "9 min read",
    tags: ["Accessibility", "A11y", "Inclusive Design"],
  },
];

const categories = ["All", "React", "Design Systems", "UX", "Performance", "AI"];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.tags.includes(activeCategory);
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="relative py-32 overflow-hidden">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent-cyan/10 rounded-full blur-[128px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-glow text-sm font-medium tracking-wider uppercase">Latest Articles</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            Blog & <span className="gradient-text">Insights</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-card glass border border-border bg-transparent text-white placeholder:text-text-secondary focus:outline-none focus:border-accent-purple/50 transition-colors"
            />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <Filter className="w-4 h-4 text-text-secondary flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-button text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gradient-primary text-white"
                    : "glass border border-border text-text-secondary hover:text-white hover:border-accent-purple/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-card overflow-hidden cursor-pointer"
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.15)" }}
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60" />
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-text-secondary mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                  <span>{post.date}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-accent-glow transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium rounded bg-accent-purple/10 text-accent-glow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.div
                  className="flex items-center gap-2 text-sm font-medium text-accent-glow"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
