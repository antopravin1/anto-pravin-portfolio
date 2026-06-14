import React from 'react';
import { Sun, Moon, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, setTheme }) {
  const themes = [
    { 
      id: 'dark', 
      icon: Moon, 
      name: 'Dark', 
      activeClass: 'text-indigo-400', 
      inactiveClass: 'text-text-secondary hover:text-text-primary' 
    },
    { 
      id: 'light', 
      icon: Sun, 
      name: 'Light', 
      activeClass: 'text-pink-600', 
      inactiveClass: 'text-text-secondary hover:text-text-primary' 
    },
    { 
      id: 'cyberpunk', 
      icon: Zap, 
      name: 'Cyberpunk', 
      activeClass: 'text-cyan-400', 
      inactiveClass: 'text-text-secondary hover:text-text-primary' 
    },
  ];

  return (
    <div className="flex items-center gap-1 bg-bg-tertiary border border-border-custom p-1 rounded-full relative shadow-md">
      {themes.map((t) => {
        const Icon = t.icon;
        const isActive = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`relative p-2 rounded-full transition-colors duration-300 cursor-pointer z-10 flex items-center justify-center ${
              isActive ? t.activeClass : t.inactiveClass
            }`}
            aria-label={`Switch to ${t.name} theme`}
            title={`Switch to ${t.name} theme`}
          >
            {isActive && (
              <motion.span
                layoutId="activeThemeBubble"
                className="absolute inset-0 bg-accent-muted border border-accent/30 rounded-full -z-10"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
            <Icon className="w-4 h-4" />
          </button>
        );
      })}
    </div>
  );
}
