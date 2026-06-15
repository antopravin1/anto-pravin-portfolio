import React, { useState, useEffect } from 'react';
import { Mail, ArrowUp, Send, Check, Clock, MapPin } from 'lucide-react';
import { Github, Linkedin, Twitter, Instagram, Youtube, Leetcode, Whatsapp, Facebook } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  
  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribeState, setSubscribeState] = useState('idle'); // idle | loading | success

  // Clock state
  const [timeStr, setTimeStr] = useState('');

  // Update Clock
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const formatted = new Date().toLocaleTimeString('en-US', options);
      setTimeStr(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Update scroll progress
  useEffect(() => {
    let frameId;
    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) : 0;
        
        setScrollPercent(scrolled);
        setShowScroll(winScroll > 300);
        frameId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribeState('loading');
    setTimeout(() => {
      setSubscribeState('success');
      setEmail('');
      setTimeout(() => setSubscribeState('idle'), 4000);
    }, 1200);
  };

  // Circular progress math
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollPercent * circumference;

  return (
    <footer className="bg-bg-secondary border-t border-border-custom pt-16 pb-8 relative overflow-hidden select-none">
      
      {/* Ambient Blur Blobs */}
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-accent-muted rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-accent-muted/60 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Glowing Top Divider Border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-start/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Band: Call to Action + Premium Newsletter Signup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-border-custom/60 items-center">
          
          <div className="lg:col-span-6 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-text-primary">
              Let's create something <span className="text-gradient-accent">legendary</span>.
            </h3>
            <p className="text-sm text-text-secondary max-w-md">
              Whether you have an interesting product idea, a full-time opening, or just want to connect, my inbox is always open.
            </p>
          </div>

          {/* Newsletter / Contact form inside the footer */}
          <div className="lg:col-span-6 w-full max-w-md lg:ml-auto">
            <form onSubmit={handleSubscribe} className="relative p-1.5 bg-bg-tertiary border border-border-custom rounded-2xl flex items-center shadow-lg transition-all duration-300 focus-within:border-accent-start focus-within:shadow-[0_0_15px_rgba(var(--accent-start),0.1)]">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Stay updated with insights..."
                disabled={subscribeState === 'loading' || subscribeState === 'success'}
                className="w-full pl-3 pr-2 py-2.5 text-sm bg-transparent border-0 outline-none text-text-primary placeholder-text-secondary/60 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={subscribeState === 'loading' || subscribeState === 'success'}
                className="relative px-5 py-2.5 rounded-xl font-medium text-sm text-white bg-gradient-accent flex items-center justify-center gap-1.5 overflow-hidden transition-transform duration-200 active:scale-95 hover:shadow-lg hover:shadow-accent-start/25 disabled:opacity-90 cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  {subscribeState === 'idle' && (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1.5"
                    >
                      Subscribe
                      <Send className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                  {subscribeState === 'loading' && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                    />
                  )}
                  {subscribeState === 'success' && (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1"
                    >
                      Joined!
                      <Check className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>

        </div>

        {/* Middle Band: Multi-Column Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-border-custom/40 text-left">
          
          {/* Column 1: Brand details & Live Clock Widget */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-2 font-display font-extrabold text-xl tracking-wider text-accent-start">
              <span>RANEESH<span className="text-gradient-accent ml-0.5">.dev</span></span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              Crafting premium digital solutions blending elegant web user interfaces with sound, production-ready engineering.
            </p>
            {/* Live Clock Location Card */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 bg-bg-tertiary/75 border border-border-custom rounded-xl shadow-sm">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-start opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-start"></span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase font-bold text-text-secondary/70 tracking-widest flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" /> Chennai, India
                </span>
                <span className="text-xs font-semibold font-mono text-text-primary tracking-wide min-w-[75px]">
                  {timeStr || '12:00:00 PM'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation link routes */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text-primary">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-text-secondary">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'skills', label: 'Skills' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.id} className="group flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-start scale-0 group-hover:scale-100 transition-transform duration-200" />
                  <button 
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-accent-start transition-colors duration-200 cursor-pointer text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Brand Social Links with tooltips */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text-primary">Social Networks</h4>
            <div className="flex flex-wrap gap-2.5 max-w-[240px]">
              {[
                { icon: Github, href: "https://github.com/Raneeshkumar", label: "GitHub", brandClass: "text-black dark:text-white border-black/25 dark:border-white/25 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black hover:shadow-[0_0_10px_rgba(255,255,255,0.15)]" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/raneesh-kumar/", label: "LinkedIn", brandClass: "text-[#0077b5] border-[#0077b5]/25 hover:bg-[#0077b5]/10 hover:border-[#0077b5] hover:shadow-[0_0_10px_rgba(0,119,181,0.3)]" },
                { icon: Twitter, href: "https://x.com/RaneeshKumar16", label: "Twitter", brandClass: "text-[#1da1f2] border-[#1da1f2]/25 hover:bg-[#1da1f2]/10 hover:border-[#1da1f2] hover:shadow-[0_0_10px_rgba(29,161,242,0.3)]" },
                { icon: Instagram, href: "https://www.instagram.com/raneesh_1704?igsh=MWYxYzBvbm5raTY2aA==", label: "Instagram", brandClass: "text-[#e1306c] border-[#e1306c]/25 hover:bg-[#e1306c]/10 hover:border-[#e1306c] hover:shadow-[0_0_10px_rgba(225,48,108,0.3)]" },
                { icon: Youtube, href: "https://youtube.com/@__unique_of_sr__?si=yVapQnvPf-r1o1lx", label: "YouTube", brandClass: "text-[#ff0000] border-[#ff0000]/25 hover:bg-[#ff0000]/10 hover:border-[#ff0000] hover:shadow-[0_0_10px_rgba(255,0,0,0.3)]" },
                { icon: Whatsapp, href: "https://wa.me/918870821704", label: "WhatsApp", brandClass: "text-[#25d366] border-[#25d366]/25 hover:bg-[#25d366]/10 hover:border-[#25d366] hover:shadow-[0_0_10px_rgba(37,211,102,0.3)]" },
                { icon: Facebook, href: "https://www.facebook.com/share/1CyK65FPRo/", label: "Facebook", brandClass: "text-[#1877f2] border-[#1877f2]/25 hover:bg-[#1877f2]/10 hover:border-[#1877f2] hover:shadow-[0_0_10px_rgba(24,119,242,0.3)]" },
                { icon: Mail, href: "mailto:raneeshkumar1704@gmail.com", label: "Email", brandClass: "text-[#ea4335] border-[#ea4335]/25 hover:bg-[#ea4335]/10 hover:border-[#ea4335] hover:shadow-[0_0_10px_rgba(234,67,53,0.3)]" }
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/icon relative p-2 bg-bg-tertiary border rounded-lg transition-all duration-300 hover:-translate-y-0.5 ${social.brandClass}`}
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                    {/* Tooltip */}
                    <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-text-primary text-bg-primary text-[10px] font-bold tracking-wide rounded opacity-0 scale-90 group-hover/icon:opacity-100 group-hover/icon:scale-100 transition-all duration-200 whitespace-nowrap shadow-md z-20">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 4: Professional Availability Status Card */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text-primary flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Status
            </h4>
            
            <div className="p-4 bg-bg-tertiary/60 border border-border-custom rounded-2xl flex flex-col space-y-3 shadow-sm hover:border-accent-start/35 hover:bg-bg-tertiary transition-all duration-300">
              <p className="text-xs font-semibold text-text-primary">
                Available for Freelance & Contract work.
              </p>
              <p className="text-xs text-text-secondary leading-relaxed">
                Currently open to remote opportunities, UI/UX designing, and full-stack React projects.
              </p>
              <div className="pt-1">
                <a 
                  href="#contact" 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-start hover:text-accent-hover transition-colors uppercase tracking-wider"
                >
                  Let's Talk →
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Large Decorative Signature Background Text */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-none select-none overflow-hidden w-full text-center opacity-[0.03] dark:opacity-[0.02]">
          <span className="font-display font-black text-[15vw] leading-none tracking-tighter text-transparent" style={{ WebkitTextStroke: '1.5px var(--text-primary)' }}>
            RANEESH
          </span>
        </div>

        {/* Base Copyright and legal links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary text-center relative z-10">
          <p>© {new Date().getFullYear()} Raneesh.dev. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-2 py-0.5 rounded bg-bg-tertiary/80 border border-border-custom">v2.0.4</span>
            <span className="text-text-secondary/40">•</span>
            <span className="text-[10px] text-text-secondary">Designed with passion</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent-start transition-colors duration-250">Privacy Policy</a>
            <a href="#" className="hover:text-accent-start transition-colors duration-250">Terms of Service</a>
          </div>
        </div>

      </div>

      {/* Floating Scroll to Top button with circle progress */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-11 h-11 bg-bg-secondary hover:bg-bg-tertiary border border-border-custom rounded-full shadow-2xl flex items-center justify-center cursor-pointer z-40 group hover:border-accent hover:shadow-accent/10 transition-colors duration-300"
            aria-label="Scroll to top"
          >
            {/* SVG Circle indicator */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-bg-tertiary fill-transparent"
                strokeWidth="2.5"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-accent-start fill-transparent transition-all duration-75"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="absolute w-4 h-4 text-text-primary group-hover:text-accent group-hover:-translate-y-0.5 transition-all duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
