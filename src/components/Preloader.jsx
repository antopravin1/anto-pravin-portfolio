import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Preloader({ isExiting }) {
  const prefersReducedMotion = useReducedMotion();

  // Lock body scroll while preloader is active
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center select-none transition-all duration-700 ease-out will-change-[opacity,transform] ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="flex flex-col items-center">
        {/* Rounded-square AP logo badge with soft breathing pulse */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.05, 1], opacity: [0.9, 1, 0.9] }
          }
          transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center shadow-xl shadow-accent/30 mb-6 will-change-transform"
        >
          <span className="font-display font-extrabold text-xl tracking-tight text-white">
            AP
          </span>
        </motion.div>

        {/* Sleek center-expanding progress bar */}
        <div className="h-[2px] w-24 rounded-full bg-bg-tertiary overflow-hidden mb-3.5">
          <motion.div
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-center bg-gradient-accent rounded-full will-change-transform"
          />
        </div>

        {/* Minimal uppercase tracking label */}
        <p className="text-[10px] font-semibold tracking-[0.25em] uppercase opacity-60 text-text-secondary">
          LOADING PORTFOLIO
        </p>
      </div>
    </div>
  );
}
