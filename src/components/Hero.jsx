import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram, Youtube, Leetcode, Whatsapp, Facebook } from './Icons';
import { motion } from 'framer-motion';

export default function Hero() {
  const roles = ["Full-Stack Developer", "Creative Engineer", "UI/UX Specialist", "Problem Solver"];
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

  // Card Tilt Effect
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Map to a max 12 degree rotation
    setRotateX(-y / (rect.height / 2) * 12);
    setRotateY(x / (rect.width / 2) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent bg-accent-muted border border-accent/20 rounded-full mb-3">
              Available for Freelance & Full-Time Roles
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-tight">
              Hi, I'm <span className="text-gradient-accent drop-shadow-[0_0_15px_var(--glow-color)]">Raneesh Kumar</span>
            </h1>

            <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-secondary h-12 mt-2 flex items-center">
              I build web things as a&nbsp;
              <span className="text-text-primary border-r-2 border-accent-start pr-1 animate-pulse">
                {currentText}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Specializing in building high-performance React web applications, intuitive user experiences, and scalable backend infrastructure. Welcome to my digital workspace.
          </motion.p>

          {/* Action Call buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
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
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-custom max-w-md"
          >
            <span className="text-xs font-semibold text-text-secondary uppercase tracking-widest shrink-0">Connect:</span>
            {[
              { icon: Github, href: "https://github.com/Raneeshkumar", label: "GitHub", brandClass: "text-black dark:text-white border-black/25 dark:border-white/25 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:shadow-[0_0_10px_rgba(255,255,255,0.15)]" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/raneesh-kumar/", label: "LinkedIn", brandClass: "text-[#0077b5] border-[#0077b5]/25 hover:bg-[#0077b5]/10 hover:border-[#0077b5] hover:shadow-[0_0_10px_rgba(0,119,181,0.3)]" },
              { icon: Twitter, href: "https://x.com/RaneeshKumar16", label: "Twitter", brandClass: "text-[#1da1f2] border-[#1da1f2]/25 hover:bg-[#1da1f2]/10 hover:border-[#1da1f2] hover:shadow-[0_0_10px_rgba(29,161,242,0.3)]" },
              { icon: Instagram, href: "https://www.instagram.com/raneesh_1704?igsh=MWYxYzBvbm5raTY2aA==", label: "Instagram", brandClass: "text-[#e1306c] border-[#e1306c]/25 hover:bg-[#e1306c]/10 hover:border-[#e1306c] hover:shadow-[0_0_10px_rgba(225,48,108,0.3)]" },
              { icon: Youtube, href: "https://youtube.com/@__unique_of_sr__?si=yVapQnvPf-r1o1lx", label: "YouTube", brandClass: "text-[#ff0000] border-[#ff0000]/25 hover:bg-[#ff0000]/10 hover:border-[#ff0000] hover:shadow-[0_0_10px_rgba(255,0,0,0.3)]" },
              { icon: Whatsapp, href: "https://wa.me/918870821704", label: "WhatsApp", brandClass: "text-[#25d366] border-[#25d366]/25 hover:bg-[#25d366]/10 hover:border-[#25d366] hover:shadow-[0_0_10px_rgba(37,211,102,0.3)]" },
              { icon: Facebook, href: "https://www.facebook.com/share/1CyK65FPRo/", label: "Facebook", brandClass: "text-[#1877f2] border-[#1877f2]/25 hover:bg-[#1877f2]/10 hover:border-[#1877f2] hover:shadow-[0_0_10px_rgba(24,119,242,0.3)]" },
              { icon: Mail, href: "mailto:raneeshkumar1704@gmail.com", label: "Email", brandClass: "text-[#ea4335] border-[#ea4335]/25 hover:bg-[#ea4335]/10 hover:border-[#ea4335] hover:shadow-[0_0_10px_rgba(234,67,53,0.3)]" },
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 bg-bg-tertiary border rounded-lg transition-all duration-300 hover:-translate-y-0.5 ${social.brandClass}`}
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* 3D Tilt Card Mock Terminal */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 0.15s ease-out'
            }}
            className="w-full max-w-md bg-bg-secondary border border-border-custom rounded-xl shadow-2xl relative overflow-hidden select-none hover:shadow-accent/10"
          >
            {/* Terminal Header */}
            <div className="bg-bg-tertiary px-4 py-3 border-b border-border-custom flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs font-mono text-text-secondary tracking-widest">developer.js</span>
              <div className="w-6" /> {/* Spacer */}
            </div>

            {/* Terminal Code Body */}
            <div className="p-6 font-mono text-xs sm:text-sm space-y-4 text-left leading-relaxed">
              <div>
                <span className="text-pink-500 font-semibold">const</span> <span className="text-blue-400">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-text-secondary">name:</span> <span className="text-emerald-400">'Raneesh'</span>,
              </div>
              <div className="pl-4">
                <span className="text-text-secondary">skills:</span> [
                <div className="pl-4">
                  <span className="text-yellow-400">'React'</span>, <span className="text-yellow-400">'NodeJS'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-yellow-400">'TailwindCSS'</span>, <span className="text-yellow-400">'MongoDB'</span>
                </div>
                <span className="pl-4 text-text-secondary">]</span>,
              </div>
              <div className="pl-4">
                <span className="text-text-secondary">status:</span> <span className="text-emerald-400">'Creating awesome apps'</span>,
              </div>
              <div className="pl-4">
                <span className="text-text-secondary">hireable:</span> <span className="text-orange-400">true</span>
              </div>
              <div>&#125;;</div>

              <div className="border-t border-border-custom/50 pt-3 text-text-secondary text-[11px] leading-tight">
                // Hover this terminal card to rotate it in 3D perspective
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
