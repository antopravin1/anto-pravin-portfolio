import React, { useState } from 'react';
import { ExternalLink, X, Cpu, Check } from 'lucide-react';
import { Github } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from './projects/projectsData';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filterOptions = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-bg-primary relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-hover/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight"
          >
            Selected Work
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
            A compilation of web engineering applications representing key design architectures, interactive UI samples, and codebases.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide border rounded-full transition-all duration-300 cursor-pointer ${filter === opt.id
                ? 'bg-gradient-accent border-accent-start text-white shadow-md shadow-accent/20'
                : 'bg-bg-secondary border-border-custom text-text-secondary hover:text-text-primary hover:border-accent-start/40'
                }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const ProjectIcon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveProject(project)}
                  className="group luxury-card rounded-2xl overflow-hidden text-left flex flex-col justify-between cursor-pointer"
                >
                  {/* Decorative Banner/Cover with custom Vector Icon representation */}
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6 transition-transform duration-500 overflow-hidden`}>
                    {/* Animated background shape */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Centered Graphic */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white shadow-xl z-10"
                    >
                      <ProjectIcon className="w-10 h-10" />
                    </motion.div>

                    {/* Glowing effect inside Banner */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-extrabold text-xl text-text-primary group-hover:text-accent-start transition-colors duration-300">
                          {project.title}
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-accent-muted text-accent border border-accent/20">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
                        {project.desc}
                      </p>
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tech.slice(0, 4).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-text-secondary bg-bg-tertiary border border-border-custom/80 rounded-md"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 text-[11px] font-semibold text-text-secondary bg-bg-tertiary/50 border border-dashed border-border-custom rounded-md">
                          +{project.tech.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Interactive Click Indicator */}
                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-border-custom/50">
                      <span className="text-xs font-semibold text-accent-start group-hover:underline">
                        View Details & Simulator
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-text-secondary group-hover:text-accent-start transition-colors" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dynamic Project Showcase Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="glass border border-border-custom rounded-3xl w-full max-w-5xl md:h-[560px] overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
            >

              {/* Left Side: Dynamic Interactive UI Showcase (Mockup Widget) */}
              <div className="w-full md:w-1/2 bg-bg-tertiary/40 border-b md:border-b-0 md:border-r border-border-custom p-6 sm:p-8 flex flex-col justify-between items-center min-h-[300px] md:min-h-0 md:h-full">
                <div className="w-full text-left pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary block mb-1">
                    Live Simulator
                  </span>
                  <h4 className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Interactive Sandbox UI
                  </h4>
                </div>

                {/* Renders the custom interactive React mockup card */}
                <div className="w-full max-w-[440px] h-[300px] flex items-center justify-center">
                  <React.Suspense fallback={
                    <div className="flex flex-col items-center justify-center gap-3 text-text-secondary">
                      <div className="w-8 h-8 rounded-full border-2 border-accent-start/30 border-t-accent-start animate-spin" />
                      <span className="text-xs font-semibold tracking-wide">Loading Sandbox...</span>
                    </div>
                  }>
                    {React.createElement(activeProject.mockComponent)}
                  </React.Suspense>
                </div>

                <p className="text-[10px] text-text-secondary/60 text-center mt-4 italic">
                  *This is a live functional prototype mockup of the project. Feel free to click buttons and interact!
                </p>
              </div>

              {/* Right Side: Detailed engineering specifications */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between text-left h-[500px] md:h-full relative">

                {/* Close trigger */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-bg-tertiary/80 border border-border-custom hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors cursor-pointer z-10"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-6 overflow-y-auto flex-1 pr-2 mb-4">
                  {/* Title & Tag */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-accent-start tracking-wider">
                      {activeProject.category} Product
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-text-primary mt-1">
                      {activeProject.title}
                    </h3>
                  </div>

                  {/* Deep description */}
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {activeProject.longDesc}
                  </p>

                  {/* Tab Details: Key Features */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">Key Features</h4>
                    <ul className="grid grid-cols-1 gap-2 text-xs text-text-secondary">
                      {activeProject.features.map((feat, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <Check className="w-3.5 h-3.5 text-accent-start shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical Challenge & Solution block */}
                  <div className="p-4 bg-bg-tertiary border border-border-custom/80 rounded-2xl space-y-2.5">
                    <div className="text-xs">
                      <span className="font-bold text-text-primary flex items-center gap-1">
                        <Cpu className="w-3.5 h-3.5 text-accent-start" /> Engineering Challenge:
                      </span>
                      <p className="text-text-secondary mt-1 leading-relaxed">
                        {activeProject.challenge}
                      </p>
                    </div>
                    <div className="text-xs pt-1 border-t border-border-custom/40">
                      <span className="font-bold text-text-primary flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-500" /> Resolution:
                      </span>
                      <p className="text-text-secondary mt-1 leading-relaxed">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech badging */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">Built With</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[10px] font-semibold text-text-secondary bg-bg-tertiary border border-border-custom/50 rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                 {/* Footer Action Links */}
                <div className="flex gap-4 pt-6 mt-6 border-t border-border-custom/50">
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 bg-bg-tertiary hover:bg-bg-tertiary/80 border border-border-custom text-text-primary text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 bg-gradient-accent hover:brightness-110 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-accent/15 transition-all duration-200 active:scale-95"
                    >
                      <span>Launch Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => {
                      setActiveProject(null);
                      setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }, 300);
                    }}
                    className="flex-1 py-2.5 px-4 bg-bg-tertiary hover:bg-bg-tertiary/80 border border-border-custom text-text-primary text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200"
                  >
                    <span>Contact Me</span>
                  </button>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
