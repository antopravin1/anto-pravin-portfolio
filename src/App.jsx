import React, { useState, useEffect } from 'react';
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

export default function App() {
  const [appearance, setAppearance] = useState(() => {
    const saved = localStorage.getItem('portfolio-appearance');
    if (saved) return saved;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  const [accentColor, setAccentColor] = useState(() => {
    const saved = localStorage.getItem('portfolio-accent-gradient');
    return saved ? JSON.parse(saved) : { start: '#6366f1', end: '#8b5cf6' };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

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

    // Set primary gradient start & end custom properties
    root.style.setProperty('--accent-start', accentColor.start);
    root.style.setProperty('--accent-end', accentColor.end);
    
    // Dynamic single fallback and details adjustments
    root.style.setProperty('--accent', accentColor.start);
    
    const hoverColor = adjustBrightness(accentColor.start, -15);
    root.style.setProperty('--accent-hover', hoverColor);

    const rgb = hexToRgb(accentColor.start);
    if (rgb) {
      const isLight = appearance === 'light';
      root.style.setProperty('--accent-muted', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isLight ? '0.22' : '0.15'})`);
      root.style.setProperty('--glow-color', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isLight ? '0.25' : '0.3'})`);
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

      <Navbar setIsSettingsOpen={setIsSettingsOpen} />
      
      <main className="relative z-20">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <Footer />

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
