import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SettingsPanel from './components/SettingsPanel';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import PortfolioAgent from './components/PortfolioAgent';

// Utility helper to convert hex colors to rgb values
function hexToRgb(hex) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// Utility helper to adjust hex brightness
function adjustBrightness(hex, percent) {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex[0] + cleanHex[0] + cleanHex[1] + cleanHex[1] + cleanHex[2] + cleanHex[2];
  }
  let R = parseInt(cleanHex.substring(0, 2), 16);
  let G = parseInt(cleanHex.substring(2, 4), 16);
  let B = parseInt(cleanHex.substring(4, 6), 16);

  R = parseInt((R * (100 + percent)) / 100);
  G = parseInt((G * (100 + percent)) / 100);
  B = parseInt((B * (100 + percent)) / 100);

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  R = R > 0 ? R : 0;
  G = G > 0 ? G : 0;
  B = B > 0 ? B : 0;

  const rHex = R.toString(16).padStart(2, '0');
  const gHex = G.toString(16).padStart(2, '0');
  const bHex = B.toString(16).padStart(2, '0');

  return `#${rHex}${gHex}${bHex}`;
}

// Compute WCAG relative luminance of a hex color (0 = black, 1 = white)
function getLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Mix hex color toward white (amount 0..1) for crisp dark-mode readability
function mixWithWhite(hex, amount) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.round(rgb.r + (255 - rgb.r) * amount);
  const g = Math.round(rgb.g + (255 - rgb.g) * amount);
  const b = Math.round(rgb.b + (255 - rgb.b) * amount);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Pick a high-contrast accent color for text, icons, and active states
function getReadableAccent(startHex, endHex, isLight) {
  const startLum = getLuminance(startHex);
  const endLum = getLuminance(endHex);

  if (isLight) {
    // Prefer darker/richer color on light backgrounds
    return startLum <= endLum ? startHex : endHex;
  }

  // On dark backgrounds, pick the brighter of start/end and ensure enough luminance
  let candidate = endLum > startLum ? endHex : startHex;
  let lum = Math.max(startLum, endLum);
  if (lum < 0.24) {
    // Lighten proportionally until readable on #0b1120 / #111b2d
    const boost = Math.min(0.65, (0.28 - lum) * 2.1);
    candidate = mixWithWhite(candidate, boost);
  }
  return candidate;
}

export default function App() {
  const [appearance, setAppearance] = useState(() => {
    const saved = localStorage.getItem('portfolio-appearance');
    return saved || 'light';
  });

  const [accentColor, setAccentColor] = useState(() => {
    const saved = localStorage.getItem('portfolio-accent-gradient');
    return saved ? JSON.parse(saved) : { start: '#0f172a', end: '#2563eb' };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPreloaderMounted, setIsPreloaderMounted] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });
  const [isPreloaderExiting, setIsPreloaderExiting] = useState(false);
  const [isRevealed, setIsRevealed] = useState(() => !isPreloaderMounted);

  // Always start at top on refresh and orchestrate smooth overlapping handoff
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    if (!isPreloaderMounted) {
      setIsRevealed(true);
      return;
    }

    const exitTimer = setTimeout(() => {
      window.scrollTo(0, 0);
      setIsPreloaderExiting(true);
    }, 1650);

    // Overlap main entrance by ~200ms as preloader starts fading out
    const revealTimer = setTimeout(() => {
      setIsRevealed(true);
    }, 1850);

    // Unmount preloader cleanly after 700ms fade-out completes
    const unmountTimer = setTimeout(() => {
      setIsPreloaderMounted(false);
    }, 2380);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(revealTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  const [mouseEffect, setMouseEffect] = useState(() => {
    const saved = localStorage.getItem('portfolio-mouse-effect');
    return saved || 'both';
  });

  useEffect(() => {
    localStorage.setItem('portfolio-mouse-effect', mouseEffect);
  }, [mouseEffect]);

  useEffect(() => {
    const root = document.documentElement;
    
    // Toggle Light, Dark class selectors on Document root
    root.classList.remove('light');
    if (appearance === 'light') {
      root.classList.add('light');
    }

    const isLight = appearance === 'light';
    const readableAccent = getReadableAccent(accentColor.start, accentColor.end, isLight);

    // Set primary gradient start & end custom properties
    root.style.setProperty('--accent-start', accentColor.start);
    root.style.setProperty('--accent-end', accentColor.end);

    // High-contrast readable accent for text, icons, and active indicators
    root.style.setProperty('--accent-readable', readableAccent);
    root.style.setProperty('--accent', readableAccent);

    // High-contrast gradient stops for text-gradient-accent (prevents dark fade-out in dark mode)
    const textGradStart = isLight ? accentColor.start : mixWithWhite(readableAccent, 0.25);
    const textGradEnd = isLight ? accentColor.end : (getLuminance(accentColor.end) >= 0.22 ? accentColor.end : readableAccent);
    root.style.setProperty('--accent-text-start', textGradStart);
    root.style.setProperty('--accent-text-end', textGradEnd);

    const hoverColor = adjustBrightness(readableAccent, -15);
    root.style.setProperty('--accent-hover', hoverColor);

    const rgb = hexToRgb(readableAccent);
    if (rgb) {
      root.style.setProperty('--accent-muted', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isLight ? '0.16' : '0.18'})`);
      root.style.setProperty('--glow-color', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isLight ? '0.25' : '0.32'})`);
    }

    localStorage.setItem('portfolio-appearance', appearance);
    localStorage.setItem('portfolio-accent-gradient', JSON.stringify(accentColor));
  }, [appearance, accentColor]);

  // Track cursor position with custom CSS properties for dynamic spotlighting
  useEffect(() => {
    let frameId;
    const handleMouseMove = (e) => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        const root = document.documentElement;
        root.style.setProperty('--mouse-x', `${e.clientX}px`);
        root.style.setProperty('--mouse-y', `${e.clientY}px`);
        frameId = null;
      });
    };
    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="min-h-screen text-text-primary bg-bg-primary font-sans transition-colors duration-300 select-text relative">
      {isPreloaderMounted && <Preloader isExiting={isPreloaderExiting} />}
      
      {/* Premium Multi-Layer Interactive Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Faint Constant base Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.015]" />
        
        {/* Spotlight Masked Grid */}
        <div 
          className="absolute inset-0 bg-grid-pattern opacity-[0.16] dark:opacity-[0.05] transition-opacity duration-300 hidden md:block"
          style={{
            WebkitMaskImage: `radial-gradient(circle 350px at var(--mouse-x) var(--mouse-y), black 20%, transparent 80%)`,
            maskImage: `radial-gradient(circle 350px at var(--mouse-x) var(--mouse-y), black 20%, transparent 80%)`
          }}
        />

        {/* Dynamic Pointer Spotlight Glow */}
        <div 
          className="absolute inset-0 transition-opacity duration-500 opacity-0 md:opacity-100"
          style={{
            background: `radial-gradient(circle 450px at var(--mouse-x) var(--mouse-y), var(--accent-muted), transparent 80%)`
          }}
        />

        {/* Drifting Ambient Gradient Blobs (using customized accent colors) */}
        {/* Orb 1: Accent-Start blur blob */}
        <div className="absolute top-[10%] left-[5%] w-[35vw] h-[35vw] rounded-full bg-accent-start/10 dark:bg-accent-start/[0.04] blur-[100px] sm:blur-[140px] animate-orb-drift-1" />
        
        {/* Orb 2: Accent-End blur blob */}
        <div className="absolute top-[40%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-accent-end/10 dark:bg-accent-end/[0.03] blur-[120px] sm:blur-[160px] animate-orb-drift-2" />
        
        {/* Orb 3: Accent-Start/Muted lower blob */}
        <div className="absolute bottom-[15%] left-[20%] w-[38vw] h-[38vw] rounded-full bg-accent-start/5 dark:bg-accent-start/[0.02] blur-[100px] sm:blur-[150px] animate-orb-drift-3" />

        {/* Soft Organic Grain/Noise Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.015] dark:opacity-[0.012]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
      </div>
      

      
      <CustomCursor cursorStyle={mouseEffect} />

      <Navbar setIsSettingsOpen={setIsSettingsOpen} isRevealed={isRevealed} />

      <main className="relative z-20">
        <Hero isRevealed={isRevealed} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      <PortfolioAgent isRevealed={isRevealed} />

      {/* Dynamic Settings Sidebar overlay Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        appearance={appearance}
        setAppearance={setAppearance}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        mouseEffect={mouseEffect}
        setMouseEffect={setMouseEffect}
      />
    </div>
  );
}
