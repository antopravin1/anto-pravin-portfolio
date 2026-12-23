import React from 'react';
import { Layout, Cpu, Database, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    { number: '1.6+', label: 'Years Experience' },
    { number: '10+', label: 'Enterprise Modules' },
    { number: '6+', label: 'Major Projects' },
    { number: '100%', label: 'End-to-End Ownership' },
  ];

  const pillars = [
    {
      icon: Layout,
      title: 'Web & Mobile Interfaces',
      desc: 'Building responsive web apps and cross-platform mobile experiences using Vue.js, Ionic Framework, Bootstrap, and interactive 2D/3D visualizations.',
    },
    {
      icon: Cpu,
      title: 'Backend & APIs',
      desc: 'Engineering scalable REST APIs, role-based access controls, and configurable workflows using Node.js, Express.js, Python, Django, and FastAPI.',
    },
    {
      icon: Database,
      title: 'Database & Reporting',
      desc: 'Designing MongoDB schemas, aggregation pipelines, MySQL databases, and dynamic Excel reporting engines via Google Sheets integration.',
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
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-1 bg-gradient-accent mx-auto mt-4 rounded-full"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-text-secondary mt-4 text-base sm:text-lg"
          >
            Full Stack Developer with 1.6+ years of hands-on experience building scalable enterprise web and cross-platform mobile applications across logistics and business domains.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-left luxury-card p-6 sm:p-8 rounded-2xl"
          >
            <h3 className="font-display font-bold text-2xl text-text-primary">
              End-to-End Ownership &amp; Enterprise Engineering
            </h3>
            <p className="text-text-secondary leading-relaxed">
              I have proven end-to-end ownership of complete production platforms—from solely building the Container Yard mobile application in Ionic Framework and interactive 2D/3D yard visualization modules to architecting dynamic Excel reporting engines with Google Sheets integration.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Across logistics, container yard, warehouse booking, transport, and inventory domains, I specialize in role-based access control, configurable operational workflows, real-time dashboard analytics, and clean, reusable code.
            </p>
            
            {/* Quick highlights */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>Cross-Platform Mobile Apps (Ionic &amp; Vue.js)</span>
              </div>
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>Interactive 2D/3D Visualizations &amp; Fleet Asset UI</span>
              </div>
              <div className="flex items-center gap-3 text-text-primary font-medium text-sm">
                <div className="w-2 h-2 rounded-full bg-gradient-accent" />
                <span>Role-Based Access Control &amp; MongoDB Aggregations</span>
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
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="luxury-card p-5 rounded-2xl text-center group cursor-default"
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
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    whileHover={{ y: -3, x: 4 }}
                    transition={{ duration: 0.35, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex gap-4 p-4.5 luxury-card rounded-2xl items-start text-left cursor-default"
                  >
                    <div className="p-3 bg-accent-muted rounded-xl text-accent shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-105 group-hover:bg-accent-start group-hover:text-white group-hover:shadow-md group-hover:shadow-accent/20">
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
