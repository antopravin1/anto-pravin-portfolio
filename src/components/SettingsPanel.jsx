import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, Moon, Check, RotateCcw, MousePointer, Disc, Sparkles, Zap } from 'lucide-react';

// Helper function to convert hex to RGB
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

export default function SettingsPanel({
  isOpen,
  onClose,
  appearance,
  setAppearance,
  accentColor,
  setAccentColor,
  mouseEffect,
  setMouseEffect
}) {
  const panelRef = useRef(null);

  // Local input states to allow natural typing in hex text fields
  const [startInput, setStartInput] = useState(accentColor.start);
  const [endInput, setEndInput] = useState(accentColor.end);

  // Sync inputs with accentColor state (e.g., when clicking preset swatches)
  useEffect(() => {
    setStartInput(accentColor.start);
    setEndInput(accentColor.end);
  }, [accentColor]);

  // Close panel on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Click outside to close handler
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target) && isOpen) {
        if (!e.target.closest('[aria-label="Open settings panel"]')) {
          onClose();
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // const presetGradients = [
  //   { name: 'Indigo Purple', start: '#6366f1', end: '#8b5cf6' },
  //   { name: 'Volcanic Fire', start: '#f43f5e', end: '#b91c1c' },
  //   { name: 'Emerald Mint', start: '#10b981', end: '#059669' },
  //   { name: 'Ocean Blue', start: '#0ea5e9', end: '#2563eb' },
  //   { name: 'Neon Cyberpunk', start: '#00f0ff', end: '#ff007f' },
  //   { name: 'Sunlit Amber', start: '#f97316', end: '#eab308' },
  //   { name: 'Lavender Fuchsia', start: '#a855f7', end: '#ec4899' },
  //   { name: 'Teal Breeze', start: '#06b6d4', end: '#0891b2' },
  //   { name: 'Rose Gold', start: '#e11d48', end: '#fda4af' },
  //   { name: 'Steel Metallic', start: '#64748b', end: '#475569' },
  // ];

  const presetGradients = [
    { name: 'Royal Ocean', start: '#0f172a', end: '#2563eb' },
    { name: 'Deep Emerald', start: '#064e3b', end: '#10b981' },
    { name: 'Cosmic Purple', start: '#312e81', end: '#8b5cf6' },
    { name: 'Sunset Gold', start: '#b45309', end: '#f59e0b' },
    { name: 'Ruby Flame', start: '#991b1b', end: '#ef4444' },
    { name: 'Arctic Sky', start: '#075985', end: '#38bdf8' },
    { name: 'Midnight Indigo', start: '#1e1b4b', end: '#6366f1' },
    { name: 'Rose Luxury', start: '#9f1239', end: '#f472b6' },
    { name: 'Forest Mint', start: '#14532d', end: '#4ade80' },
    { name: 'Steel Navy', start: '#1e293b', end: '#475569' },
  ];

  // const presetGradients = [
  //   { name: 'Electric Blue', start: '#00c6ff', end: '#0072ff' },
  //   { name: 'Neon Green', start: '#00ff87', end: '#60efff' },
  //   { name: 'Purple Dream', start: '#8e2de2', end: '#4a00e0' },
  //   { name: 'Pink Sunset', start: '#ff4b91', end: '#ff7676' },
  //   { name: 'Golden Hour', start: '#f7971e', end: '#ffd200' },
  //   { name: 'Aqua Marine', start: '#00d2ff', end: '#3a7bd5' },
  //   { name: 'Cherry Red', start: '#ff0844', end: '#ff416c' },
  //   { name: 'Royal Violet', start: '#654ea3', end: '#eaafc8' },
  //   { name: 'Emerald Wave', start: '#11998e', end: '#38ef7d' },
  //   { name: 'Dark Ocean', start: '#2c3e50', end: '#3498db' },
  // ];

  // const presetGradients = [
  //   { name: 'Royal Ocean', start: '#0B1F3A', middle: '#1565C0', end: '#4FC3F7' },
  //   { name: 'Emerald Elite', start: '#064E3B', middle: '#10B981', end: '#6EE7B7' },
  //   { name: 'Cosmic Purple', start: '#312E81', middle: '#7C3AED', end: '#C084FC' },
  //   { name: 'Sunset Gold', start: '#92400E', middle: '#F59E0B', end: '#FDE68A' },
  //   { name: 'Ruby Flame', start: '#7F1D1D', middle: '#EF4444', end: '#FCA5A5' },
  //   { name: 'Arctic Sky', start: '#075985', middle: '#0EA5E9', end: '#7DD3FC' },
  //   { name: 'Midnight Indigo', start: '#1E1B4B', middle: '#4F46E5', end: '#A5B4FC' },
  //   { name: 'Rose Luxury', start: '#9F1239', middle: '#EC4899', end: '#F9A8D4' },
  //   { name: 'Forest Mint', start: '#14532D', middle: '#22C55E', end: '#86EFAC' },
  //   { name: 'Steel Navy', start: '#0F172A', middle: '#334155', end: '#94A3B8' },
  // ];

  const handleCustomStartChange = (val) => {
    setStartInput(val);
    if (/^#[0-9A-F]{6}$/i.test(val)) {
      setAccentColor(prev => ({ ...prev, start: val }));
    }
  };

  const handleCustomEndChange = (val) => {
    setEndInput(val);
    if (/^#[0-9A-F]{6}$/i.test(val)) {
      setAccentColor(prev => ({ ...prev, end: val }));
    }
  };

  const resetToDefaults = () => {
    const defaultColor = appearance === 'light'
      ? { start: '#db2777', end: '#f43f5e' }
      : { start: '#6366f1', end: '#8b5cf6' };
    setAccentColor(defaultColor);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 pointer-events-auto"
          />

          {/* Settings Sidebar Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 35 }}
            ref={panelRef}
            className="fixed top-0 right-0 w-[350px] max-w-full h-full bg-bg-secondary/95 backdrop-blur-xl border-l border-border-custom/40 shadow-3xl p-6 z-50 overflow-y-auto select-none pointer-events-auto flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-border-custom/60 mb-6">
                <h3 className="font-display font-bold text-lg text-text-primary tracking-wide">Theme Customizer</h3>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60 transition-colors duration-250 cursor-pointer group"
                  aria-label="Close settings"
                >
                  <X className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
                </button>
              </div>

              {/* Section 1: Appearance Mode */}
              <div className="mb-8">
                <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-text-secondary mb-3">Appearance</h4>
                <div className="flex bg-bg-tertiary/50 border border-border-custom/40 p-1 rounded-xl relative">
                  {[
                    { id: 'dark', name: 'Dark Mode', icon: Moon },
                    { id: 'light', name: 'Light Mode', icon: Sun }
                  ].map((t) => {
                    const Icon = t.icon;
                    const isSelected = appearance === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setAppearance(t.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors duration-300 relative z-10 ${isSelected ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                          }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activeAppearanceBubble"
                            className="absolute inset-0 bg-bg-secondary border border-border-custom/50 rounded-lg -z-10 shadow-sm"
                            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                          />
                        )}
                        <Icon className="w-4 h-4" />
                        <span>{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section: Mouse Effect */}
              <div className="mb-8">
                <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-text-secondary mb-3">Mouse Effect</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'none', name: 'Default', icon: MousePointer },
                    { id: 'ring', name: 'Glow Ring', icon: Disc },
                    { id: 'trail', name: 'Fluid Trail', icon: Sparkles },
                    { id: 'both', name: 'Cyber Fusion', icon: Zap }
                  ].map((option) => {
                    const Icon = option.icon;
                    const isSelected = mouseEffect === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setMouseEffect(option.id)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-300 relative ${
                          isSelected 
                            ? 'bg-accent-muted border-accent text-accent shadow-sm' 
                            : 'bg-bg-tertiary/40 border-border-custom/40 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary/60'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{option.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Accent Color */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3.5">
                  <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-text-secondary">Accent Gradient</h4>
                  <button
                    onClick={resetToDefaults}
                    className="flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Preset Color Swatches (grid layout) */}
                <div className="grid grid-cols-5 gap-3.5 mb-6">
                  {presetGradients.map((preset, idx) => {
                    const isSelected = accentColor.start === preset.start && accentColor.end === preset.end;
                    return (
                      <button
                        key={idx}
                        onClick={() => setAccentColor({ start: preset.start, end: preset.end })}
                        className={`relative h-10 w-10 rounded-full cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center ${isSelected
                          ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg-secondary scale-105'
                          : 'border border-border-custom/40 hover:shadow-lg'
                          }`}
                        title={preset.name}
                        style={{
                          background: `linear-gradient(135deg, ${preset.start}, ${preset.end})`,
                          boxShadow: isSelected
                            ? `0 0 12px rgba(${(hexToRgb(preset.start)?.r || 99)}, ${(hexToRgb(preset.start)?.g || 102)}, ${(hexToRgb(preset.start)?.b || 241)}, 0.4)`
                            : 'none'
                        }}
                      >
                        {isSelected && (
                          <Check className="w-4 h-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Hex Inputs & Pickers */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-text-secondary tracking-wider uppercase mb-2">Custom Start Color</label>
                    <div className="relative flex items-center bg-bg-tertiary/40 border border-border-custom/50 rounded-xl p-1.5 focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/30 transition-all duration-200">
                      <div className="relative w-8 h-8 rounded-lg border border-border-custom/50 shadow-inner overflow-hidden shrink-0">
                        <input
                          type="color"
                          value={startInput}
                          onChange={(e) => handleCustomStartChange(e.target.value)}
                          className="absolute inset-0 w-full h-full scale-150 cursor-pointer border-0 p-0"
                        />
                      </div>
                      <input
                        type="text"
                        value={startInput}
                        onChange={(e) => handleCustomStartChange(e.target.value)}
                        placeholder="#6366f1"
                        className="w-full bg-transparent border-0 py-1 px-3 text-xs text-text-primary focus:outline-none focus:ring-0 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-text-secondary tracking-wider uppercase mb-2">Custom End Color</label>
                    <div className="relative flex items-center bg-bg-tertiary/40 border border-border-custom/50 rounded-xl p-1.5 focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/30 transition-all duration-200">
                      <div className="relative w-8 h-8 rounded-lg border border-border-custom/50 shadow-inner overflow-hidden shrink-0">
                        <input
                          type="color"
                          value={endInput}
                          onChange={(e) => handleCustomEndChange(e.target.value)}
                          className="absolute inset-0 w-full h-full scale-150 cursor-pointer border-0 p-0"
                        />
                      </div>
                      <input
                        type="text"
                        value={endInput}
                        onChange={(e) => handleCustomEndChange(e.target.value)}
                        placeholder="#8b5cf6"
                        className="w-full bg-transparent border-0 py-1 px-3 text-xs text-text-primary focus:outline-none focus:ring-0 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Footer */}
            <div className="pt-6 border-t border-border-custom/40 text-[10px] text-text-secondary/60 text-center leading-relaxed font-mono">
              Local Storage configured to auto-persist accent variables.
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
