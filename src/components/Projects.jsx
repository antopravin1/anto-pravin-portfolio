import React, { useState } from 'react';
import { ExternalLink, X, Cpu, Check } from 'lucide-react';
import { Github } from './Icons';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { projectsData } from './projects/projectsData';

function TiltProjectCard({ project, index, onSelect }) {
  const ProjectIcon = project.icon;
  const displayIndex = String(index + 1).padStart(2, '0');

  // Snappy 60-120fps spring-driven 3D tilt (zero React re-renders on mousemove)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 350, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const maxTilt = 10;
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);

  // Smooth theme-matched smoky spotlight following cursor position (%)
  const spotX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 28 });
  const spotY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 28 });
  const smokeGlow = useMotionTemplate`radial-gradient(150px circle at ${spotX}% ${spotY}%, color-mix(in srgb, var(--accent-end) 9%, transparent), color-mix(in srgb, var(--accent) 4%, transparent) 45%, transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 900,
          transformStyle: 'preserve-3d',
        }}
        className="group project-tilt-card luxury-card relative h-full rounded-2xl p-6 text-left flex flex-col justify-between cursor-pointer overflow-hidden will-change-transform transform-gpu transition-[box-shadow,border-color] duration-200 ease-out"
      >
        {/* Smooth Mouse-Following Smoke Glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: smokeGlow }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out z-0"
        />

        {/* Top-Right Watermark Index Number (hidden at rest, reveals on hover) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-5 font-display font-extrabold text-3xl tracking-tight text-slate-200/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out select-none z-0"
        >
          {displayIndex}
        </span>

        <div className="relative z-10">
          {/* Top Row: Gradient Icon Box + Title & Category */}
          <div className="flex items-start gap-3.5 pr-8">
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.gradient} text-white flex items-center justify-center shrink-0 shadow-sm shadow-blue-200/40 transition-all duration-200 ease-out will-change-transform group-hover:scale-105 group-hover:shadow-md group-hover:shadow-blue-300/60`}
            >
              <ProjectIcon className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <h3 className="font-display font-bold text-base sm:text-lg text-text-primary leading-snug group-hover:text-accent-start transition-colors duration-200 line-clamp-2">
                {project.title}
              </h3>
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-accent-start mt-1">
                {project.category}
              </span>
            </div>
          </div>

          {/* Concise Description */}
          <p className="text-text-secondary text-xs sm:text-[13px] leading-relaxed line-clamp-2 mt-4">
            {project.desc}
          </p>
        </div>

        {/* Bottom Divider & Tech Stack Pills */}
        <div className="relative z-10 pt-4 mt-5 border-t border-border-custom/60 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {project.tech.slice(0, 3).map((t, idx) => (
              <span
                key={idx}
                className="project-pill px-2 py-0.5 text-[10.5px] font-medium text-text-secondary bg-bg-tertiary border border-border-custom/70 rounded-md transition-all duration-200 ease-out whitespace-nowrap"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="project-pill px-2 py-0.5 text-[10.5px] font-medium text-text-secondary bg-bg-tertiary/80 border border-border-custom/60 rounded-md transition-all duration-200 ease-out whitespace-nowrap">
                +{project.tech.length - 3}
              </span>
            )}
          </div>

          <ExternalLink className="w-3.5 h-3.5 text-text-secondary/50 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ease-out shrink-0" />
        </div>
      </motion.div>
    </motion.div>
  );
}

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

        {/* Slim 3-Column Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setActiveProject}
              />
            ))}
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
