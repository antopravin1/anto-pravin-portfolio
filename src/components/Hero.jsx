import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin, Whatsapp } from './Icons';
import { motion, useMotionValue, useTransform, useReducedMotion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';
import resumePdf from '../assets/ANTONY PRAVIN KUMAR RESUME.pdf';

export default function Hero({ isRevealed = true }) {
  const prefersReducedMotion = useReducedMotion();
  const revealEase = [0.22, 1, 0.36, 1];
  const roles = ["Full-Stack Developer", "Vue.js & Ionic Engineer", "Python & Django Developer", "Enterprise UI Builder"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer;
    const activeRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? activeRole.substring(0, currentText.length - 1)
            : activeRole.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Optimized Card Tilt Effect (using Framer Motion Values to bypass React re-renders)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const rotateX = useTransform(tiltY, [-180, 180], [12, -12]);
  const rotateY = useTransform(tiltX, [-180, 180], [-12, 12]);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    tiltX.set(x);
    tiltY.set(y);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Dynamic Ambient Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-accent-hover/10 rounded-full blur-3xl animate-pulse-slow -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Profile/Introduction Text */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: isRevealed ? 0.1 : 0, ease: revealEase }}
            className="will-change-transform"
          >
            <span className="inline-block px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-accent bg-accent-muted border border-accent/20 rounded-full mb-3">
              Available for Freelance & Full-Time Roles
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-[1.15]">
              Hi, I'm <span className="text-gradient-accent drop-shadow-[0_0_15px_var(--glow-color)]">Antony Pravin Kumar . A</span>
            </h1>

            <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-text-secondary min-h-[3.5rem] sm:min-h-[2.75rem] mt-3 leading-snug">
              <span>I build web things as a </span>
              <span className="text-text-primary border-r-2 border-accent-start pr-1 animate-pulse">
                {currentText}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: isRevealed ? 0.25 : 0, ease: revealEase }}
            className="text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed will-change-transform"
          >
            Specializing in building scalable enterprise web & cross-platform mobile applications with Vue.js, Ionic, Node.js, MongoDB, Python, Django, and FastAPI. Welcome to my digital workspace.
          </motion.p>

          {/* Action Call buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: isRevealed ? 0.4 : 0, ease: revealEase }}
            className="flex flex-wrap items-center gap-4 pt-2 will-change-transform"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 bg-gradient-accent hover:brightness-110 text-white font-medium rounded-lg shadow-lg shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 bg-bg-tertiary hover:bg-bg-secondary text-text-primary border border-border-custom hover:border-accent/50 font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              Get in Touch
            </button>
            <a
              href={resumePdf}
              download="ANTONY_PRAVIN_KUMAR_RESUME.pdf"
              className="px-5 py-3 bg-bg-secondary/90 hover:bg-accent-muted text-text-primary hover:text-accent-start border border-border-custom hover:border-accent-start/40 font-medium rounded-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer flex items-center gap-2 group shadow-xs"
            >
              <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: isRevealed ? 0.4 : 0, ease: revealEase }}
            className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-custom max-w-md will-change-transform"
          >
            <span className="text-xs font-semibold text-text-secondary uppercase tracking-widest shrink-0">Connect:</span>
            {[
              { icon: Github, href: "https://github.com/antopravin1", label: "GitHub", brandClass: "text-text-primary border-text-primary/25 hover:bg-text-primary/10 hover:border-text-primary hover:shadow-[0_0_10px_rgba(148,163,184,0.25)]", tooltipClass: "bg-text-primary text-bg-primary shadow-slate-500/20" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/antony-pravin/", label: "LinkedIn", brandClass: "text-[#0077b5] border-[#0077b5]/25 hover:bg-[#0077b5]/10 hover:border-[#0077b5] hover:shadow-[0_0_10px_rgba(0,119,181,0.3)]", tooltipClass: "bg-[#0077b5] text-white shadow-[#0077b5]/30" },
              { icon: Whatsapp, href: "https://wa.me/918675009009", label: "WhatsApp", brandClass: "text-[#25d366] border-[#25d366]/25 hover:bg-[#25d366]/10 hover:border-[#25d366] hover:shadow-[0_0_10px_rgba(37,211,102,0.3)]", tooltipClass: "bg-[#25d366] text-white shadow-[#25d366]/30" },
              { icon: Mail, href: "mailto:antopravin1@gmail.com", label: "Email", brandClass: "text-[#ea4335] border-[#ea4335]/25 hover:bg-[#ea4335]/10 hover:border-[#ea4335] hover:shadow-[0_0_10px_rgba(234,67,53,0.3)]", tooltipClass: "bg-[#ea4335] text-white shadow-[#ea4335]/30" },
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/icon relative p-2 bg-bg-tertiary border rounded-lg transition-all duration-300 hover:-translate-y-0.5 ${social.brandClass}`}
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                  <span className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 text-[10px] font-bold tracking-wide rounded-md opacity-0 scale-90 translate-y-1 group-hover/icon:opacity-100 group-hover/icon:scale-100 group-hover/icon:translate-y-0 transition-all duration-200 whitespace-nowrap shadow-lg z-20 ${social.tooltipClass}`}>
                    {social.label}
                  </span>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Luxury Square Profile Card with Cloud-Floating Skill Logos */}
        <div className="lg:col-span-5 flex justify-center items-center py-10 sm:py-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: isRevealed ? 0.2 : 0, ease: revealEase }}
            className="relative flex items-center justify-center w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] select-none group will-change-transform"
          >
            {/* Soft Ambient Luxury Glow Behind Profile */}
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-gradient-to-tr from-accent-start/20 via-transparent to-accent-end/20 blur-3xl opacity-70 pointer-events-none" />

            {/* Floating Cloud Skill Badges */}
            {[
              { name: 'Vue.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', pos: 'top-[1%] left-[12%]', dur: 5.2, delay: 0, dx: 4, dy: -8 },
              { name: 'Ionic Framework', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg', pos: 'top-[-3%] left-[46%]', dur: 6.0, delay: 0.4, dx: -3, dy: -9 },
              { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', pos: 'top-[3%] right-[10%]', dur: 5.6, delay: 0.8, dx: -4, dy: -7 },
              { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', invertInDark: true, pos: 'top-[27%] left-[-2%]', dur: 6.4, delay: 0.3, dx: 5, dy: -6 },
              { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', pos: 'top-[27%] right-[-2%]', dur: 5.8, delay: 1.1, dx: -5, dy: -8 },
              { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', pos: 'bottom-[26%] left-[-2%]', dur: 6.2, delay: 0.6, dx: 4, dy: 7 },
              { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', invertInDark: true, pos: 'bottom-[25%] right-[-2%]', dur: 5.4, delay: 1.4, dx: -4, dy: 8 },
              { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', pos: 'bottom-[2%] left-[12%]', dur: 6.6, delay: 0.9, dx: 3, dy: 7 },
              { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', pos: 'bottom-[-3%] left-[46%]', dur: 5.5, delay: 0.2, dx: -3, dy: 8 },
              { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', pos: 'bottom-[3%] right-[11%]', dur: 6.1, delay: 1.2, dx: -4, dy: 6 },
            ].map((skill) => (
                <motion.div
                  key={skill.name}
                  animate={{
                    y: [0, skill.dy, 0],
                    x: [0, skill.dx, 0],
                  }}
                  transition={{
                    duration: skill.dur,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                    delay: skill.delay,
                  }}
                  className={`absolute ${skill.pos} z-20`}
                >
                  <div
                    title={skill.name}
                    className="group/badge relative w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-bg-secondary/85 backdrop-blur-xl border border-border-custom/45 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:border-accent-start/60 hover:shadow-[0_6px_18px_rgba(0,0,0,0.1)] cursor-default"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      loading="lazy"
                      className={`w-5 h-5 sm:w-6 sm:h-6 object-contain ${skill.invertInDark ? 'dark-mode-invert' : ''}`}
                    />
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-text-primary text-bg-primary text-[10px] font-bold whitespace-nowrap opacity-0 scale-90 group-hover/badge:opacity-100 group-hover/badge:scale-100 transition-all duration-200 shadow-md">
                      {skill.name}
                    </span>
                  </div>
                </motion.div>
            ))}

            {/* Center Luxury Rounded-Square Profile Card with 3D Tilt */}
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: 1000,
              }}
              className="relative z-10 w-52 h-52 sm:w-72 sm:h-72 bg-bg-secondary/75 backdrop-blur-xl border border-border-custom/50 hover:border-accent-start/50 rounded-3xl p-2.5 sm:p-3 shadow-[0_6px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-all duration-300"
            >
              {/* Subtle Gradient Rim */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent-start/10 via-transparent to-accent-end/10 opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

              {/* Square Rounded Profile Photo */}
              <div className="w-full h-full rounded-2xl overflow-hidden relative border border-border-custom/40 bg-bg-tertiary">
                <img
                  src={profileImg}
                  alt="Antony Pravin Kumar"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary/40 via-transparent to-transparent opacity-50 pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
