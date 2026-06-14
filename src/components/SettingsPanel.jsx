import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, Moon, Check, RotateCcw, Zap } from 'lucide-react';

export default function SettingsPanel({ 
  isOpen, 
  onClose, 
  appearance, 
  setAppearance, 
  accentColor, 
  setAccentColor 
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

  const presetGradients = [
    { name: 'Indigo Dream', start: '#6366f1', end: '#8b5cf6' },
    { name: 'Sunset Rose', start: '#f43f5e', end: '#f97316' },
    { name: 'Ocean Breeze', start: '#0ea5e9', end: '#10b981' },
    { name: 'Royal Magic', start: '#8b5cf6', end: '#d946ef' },
    { name: 'Emerald Mint', start: '#10b981', end: '#3b82f6' },
    { name: 'Neon Auroras', start: '#00f0ff', end: '#8b5cf6' },
    { name: 'Cyber Pink', start: '#00f0ff', end: '#ff007f' },
  ];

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
      : appearance === 'cyberpunk'
      ? { start: '#00f0ff', end: '#ff007f' }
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
            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 pointer-events-auto"
          />

          {/* Settings Sidebar Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            ref={panelRef}
            className="fixed top-0 right-0 w-80 h-full bg-bg-secondary border-l border-border-custom shadow-2xl p-6 z-50 overflow-y-auto select-none pointer-events-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border-custom mb-6">
              <h3 className="font-display font-bold text-lg text-text-primary">Theme Settings</h3>
              <button 
                onClick={onClose}
                className="p-1 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors duration-250 cursor-pointer"
                aria-label="Close settings"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Section 1: Appearance Mode */}
            <div className="mb-8">
              <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-text-secondary mb-3">Appearance</h4>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'dark', name: 'Dark', icon: Moon },
                  { id: 'light', name: 'Light', icon: Sun },
                  { id: 'cyberpunk', name: 'Cyber', icon: Zap }
                ].map((t) => {
                  const Icon = t.icon;
                  const isSelected = appearance === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setAppearance(t.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-250 ${
                        isSelected 
                          ? 'border-accent text-accent bg-accent-muted' 
                          : 'border-border-custom text-text-secondary hover:text-text-primary hover:bg-bg-tertiary'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-1.5" />
                      <span>{t.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Accent Color */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-text-secondary">Accent Color</h4>
                <button 
                  onClick={resetToDefaults}
                  className="flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Preset Color Swatches */}
              <div className="grid grid-cols-4 gap-2.5 mb-5">
                {presetGradients.map((preset, idx) => {
                  const isSelected = accentColor.start === preset.start && accentColor.end === preset.end;
                  return (
                    <button
                      key={idx}
                      onClick={() => setAccentColor({ start: preset.start, end: preset.end })}
                      className="relative h-9 rounded-lg overflow-hidden border border-border-custom/60 cursor-pointer shadow-sm hover:scale-105 transition-transform duration-200"
                      title={preset.name}
                      style={{
                        background: `linear-gradient(135deg, ${preset.start}, ${preset.end})`
                      }}
                    >
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Custom Hex Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-text-secondary mb-1.5">Custom Start Color</label>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-lg border border-border-custom shadow-sm" style={{ backgroundColor: startInput }} />
                    <input 
                      type="text" 
                      value={startInput}
                      onChange={(e) => handleCustomStartChange(e.target.value)}
                      placeholder="#6366f1"
                      className="flex-1 bg-bg-tertiary border border-border-custom rounded-lg px-3 py-1.5 text-xs text-text-primary focus:outline-none focus:border-accent font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-text-secondary mb-1.5">Custom End Color</label>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-lg border border-border-custom shadow-sm" style={{ backgroundColor: endInput }} />
                    <input 
                      type="text" 
                      value={endInput}
                      onChange={(e) => handleCustomEndChange(e.target.value)}
                      placeholder="#8b5cf6"
                      className="flex-1 bg-bg-tertiary border border-border-custom rounded-lg px-3 py-1.5 text-xs text-text-primary focus:outline-none focus:border-accent font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Info Footer */}
            <div className="mt-auto pt-6 border-t border-border-custom/50 text-[10px] text-text-secondary/70 text-center leading-relaxed">
              Theme customizer updates color values in localStorage to persist selections.
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
