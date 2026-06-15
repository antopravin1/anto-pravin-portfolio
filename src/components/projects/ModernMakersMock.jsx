import React from 'react';
import mmImg from '../../assets/modernmakers.png';

export default function ModernMakersMock() {
  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl w-full h-full text-left font-sans select-none flex flex-col overflow-hidden relative group">
      {/* Mock Browser Title Bar */}
      <div className="bg-gray-950 px-4 py-2.5 flex items-center justify-between border-b border-gray-900 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
        </div>
        <div className="flex-1 max-w-[240px] bg-gray-900 border border-gray-800 text-[10px] text-gray-400 py-0.5 px-3 rounded-md text-center font-mono truncate select-all">
          https://modernmakers.online
        </div>
        <div className="w-10"></div>
      </div>

      {/* Browser Content Area showing screenshot */}
      <div className="flex-1 overflow-hidden relative bg-gray-900/50">
        <img 
          src={mmImg} 
          alt="Modern Makers Screenshot" 
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        
        {/* Subtle premium gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 via-transparent to-transparent pointer-events-none" />
        
        {/* Hover Click Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
          <span className="px-3.5 py-1.5 bg-accent text-white text-[11px] font-bold tracking-wider uppercase rounded-lg shadow-lg shadow-accent/20 transition-all duration-200 group-hover:scale-100 scale-95 border border-white/10">
            Launch Live Site
          </span>
        </div>
      </div>
    </div>
  );
}
