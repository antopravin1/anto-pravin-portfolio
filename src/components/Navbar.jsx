import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Code2, Settings, Home, User, Cpu, Briefcase, FolderKanban, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function Navbar({ setIsSettingsOpen, isRevealed = true }) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  // Track window scroll to add background glassmorphism
  useEffect(() => {
    let frameId;
    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 20;
        setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
        frameId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  // Intersection Observer for scroll spy
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Trigger active section when in focus
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on outside click/touch or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLinkClick = (id) => {
    const wasOpen = isOpen;
    setIsOpen(false);
    setActiveSection(id);

    const scrollToTarget = () => {
      const element = document.getElementById(id);
      if (!element) return;
      const navHeight = navRef.current ? navRef.current.offsetHeight : 72;
      const targetY = element.getBoundingClientRect().top + window.scrollY - navHeight + 2;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      });
    };

    if (wasOpen) {
      // Wait one frame/short tick so mobile drawer collapse doesn't interrupt smooth scroll
      setTimeout(scrollToTarget, 80);
    } else {
      scrollToTarget();
    }
  };

  return (
    <motion.nav
      ref={navRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 will-change-transform ${scrolled || isOpen
          ? 'bg-bg-secondary/90 backdrop-blur-xl border-b border-border-custom/80 py-3 shadow-lg shadow-black/5'
          : 'bg-transparent py-4 sm:py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group min-w-0 text-left focus:outline-none"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-accent text-white flex items-center justify-center shrink-0 shadow-md shadow-accent/25 group-hover:shadow-accent/40 group-hover:scale-105 transition-all duration-300">
            <Code2 className="w-5 h-5 stroke-[2.25]" />
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-display font-extrabold text-sm sm:text-base text-text-primary tracking-tight leading-tight truncate">
              Antony Pravin Kumar
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-accent-start leading-tight mt-0.5">
              Portfolio
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id} className="relative">
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm font-medium tracking-wide uppercase px-3 py-2 transition-colors duration-300 relative cursor-pointer ${activeSection === link.id ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                    }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="pl-4 border-l border-border-custom">
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-text-secondary hover:text-text-primary rounded-lg hover:bg-bg-tertiary transition-colors duration-250 cursor-pointer group"
              aria-label="Open settings panel"
            >
              <Settings className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
            </button>
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setIsSettingsOpen(true);
            }}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary bg-bg-secondary/70 hover:bg-bg-tertiary/80 border border-border-custom/60 transition-all duration-250 cursor-pointer group active:scale-95"
            aria-label="Open settings panel"
          >
            <Settings className="w-4 h-4 transition-transform duration-500 group-hover:rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-250 focus:outline-none cursor-pointer active:scale-95 ${isOpen
                ? 'bg-gradient-accent text-white border-transparent shadow-md shadow-accent/30'
                : 'text-text-primary border-border-custom/80 bg-bg-secondary/80 backdrop-blur-md hover:border-accent-start/40 shadow-xs'
              }`}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-4 h-4 stroke-[2.25]" /> : <Menu className="w-4 h-4 stroke-[2.25]" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop & Floating Luxury Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Transparent tap-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-x-0 top-[61px] bottom-0 bg-transparent backdrop-blur-[2px] md:hidden -z-10"
              aria-hidden="true"
            />

            {/* Floating Translucent Luxury Menu Card */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mx-3 mt-2.5 rounded-2xl bg-bg-secondary/75 backdrop-blur-2xl border border-border-custom/60 ring-1 ring-white/25 dark:ring-white/10 shadow-[0_20px_48px_-12px_rgba(15,23,42,0.18)] overflow-hidden"
            >
              <div className="px-4 py-2.5 flex items-center justify-between border-b border-border-custom/40">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-text-secondary/75">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-accent" />
                  Menu
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-accent-start bg-accent-muted/80 capitalize">
                  {activeSection}
                </span>
              </div>

              <ul className="p-2 space-y-1">
                {navLinks.map((link, idx) => {
                  const Icon = link.icon;
                  const isActive = activeSection === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.16, delay: idx * 0.025 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleLinkClick(link.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer active:scale-[0.98] ${isActive
                            ? 'bg-gradient-to-r from-accent-start/15 via-accent-start/8 to-transparent text-accent-start border border-accent-start/25 shadow-xs'
                            : 'text-text-secondary hover:bg-bg-tertiary/55 hover:text-text-primary border border-transparent'
                          }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${isActive
                              ? 'bg-gradient-accent text-white shadow-sm shadow-accent/25'
                              : 'bg-bg-tertiary/70 text-text-secondary'
                            }`}>
                            <Icon className="w-4 h-4" />
                          </span>
                          <span>{link.label}</span>
                        </span>
                        <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'text-accent-start translate-x-0.5' : 'text-text-secondary/40'}`} />
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
