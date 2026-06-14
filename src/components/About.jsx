import React from 'react';
import { Layout, Cpu, Database, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    { number: '3+', label: 'Years Experience' },
    { number: '25+', label: 'Projects Completed' },
    { number: '15+', label: 'Clients Served' },
    { number: '100%', label: 'Commitment' },
  ];

  const pillars = [
    {
      icon: Layout,
      title: 'Frontend Development',
      desc: 'Crafting responsive, high-performance web applications with React, Vite, and tailwind design systems.',
    },
    {
      icon: Cpu,
      title: 'Backend & APIs',
      desc: 'Building robust, secure backend architectures using Node.js, Express, and REST/GraphQL APIs.',
    },
    {
      icon: Database,
      title: 'Database Architecture',
      desc: 'Designing scalable database structures and writing optimized queries using MongoDB, PostgreSQL, or SQL.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-accent mx-auto mt-4 rounded-full"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-secondary mt-4 text-base sm:text-lg"
          >
            I am a passionate developer focused on building modern, responsive applications. I love solving complex algorithms and designing clean interfaces.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <h3 className="font-display font-bold text-2xl text-text-primary">
              My Mission is Design & Development Excellence
            </h3>
            <p className="text-text-secondary leading-relaxed">
              I started my journey as a self-taught creator, experimenting with layouts and backend engines. Over time, this grew into a profession where I collaborate with clients and teams to turn abstract blueprints into production-ready software.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Whether building a complex React frontend from scratch, designing API servers, or tuning database index behaviors, I strive for clean, documented code and modular structures that scale seamlessly.
            </p>
            
            {/* Quick highlights */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>Responsive Web & Mobile Layouts</span>
              </div>
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>API integrations & Server Orchestration</span>
              </div>
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>State management with Redux, Context, or Zustand</span>
              </div>
            </div>
          </motion.div>

          {/* Stats & Pillars Column */}
          <div className="lg:col-span-6 space-y-8">
            {/* Stats Block Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-bg-tertiary border border-border-custom hover:border-accent/40 transition-colors duration-300 p-5 rounded-xl text-center shadow-md group"
                >
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-accent group-hover:scale-105 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-text-secondary mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Disciplines Pillars */}
            <div className="space-y-4">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: index * 0.15 }}
                    className="flex gap-4 p-4 bg-bg-tertiary/50 border border-border-custom/50 hover:bg-bg-tertiary transition-colors duration-300 rounded-xl items-start text-left"
                  >
                    <div className="p-3 bg-accent-muted border border-accent/20 rounded-lg text-accent shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-base text-text-primary">
                        {pillar.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-text-secondary mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
