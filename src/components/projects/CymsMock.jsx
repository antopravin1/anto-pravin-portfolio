import React, { useState } from 'react';
import { Boxes, FileSpreadsheet, Layers, CheckCircle2 } from 'lucide-react';

export default function CymsMock() {
  const [viewMode, setViewMode] = useState('2D');
  const [selectedBay, setSelectedBay] = useState('A-01');
  const [exported, setExported] = useState(false);

  const bays = [
    { id: 'A-01', container: 'MSCU 492810', size: '40ft HC', status: 'Stacked', tier: 'Tier 2' },
    { id: 'A-02', container: 'MAEU 773104', size: '20ft GP', status: 'Gate-In', tier: 'Tier 1' },
    { id: 'B-01', container: 'CMAU 882193', size: '40ft RF', status: 'Reefer', tier: 'Tier 1' },
    { id: 'B-02', container: 'Empty Slot', size: '--', status: 'Available', tier: '--' },
  ];

  const activeBay = bays.find((b) => b.id === selectedBay) || bays[0];

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <Boxes className="w-3.5 h-3.5 text-blue-400" /> CYMS Yard {viewMode}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === '2D' ? '3D' : '2D')}
            className="px-2 py-0.5 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-bold border border-blue-500/20 cursor-pointer flex items-center gap-1"
          >
            <Layers className="w-3 h-3" /> {viewMode === '2D' ? 'Switch 3D' : 'Switch 2D'}
          </button>
          <button
            onClick={handleExport}
            className="px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/20 cursor-pointer flex items-center gap-1"
          >
            {exported ? <CheckCircle2 className="w-3 h-3" /> : <FileSpreadsheet className="w-3 h-3" />}
            {exported ? 'Synced' : 'Sheets'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 my-2.5">
        {bays.map((bay) => (
          <button
            key={bay.id}
            onClick={() => setSelectedBay(bay.id)}
            className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
              selectedBay === bay.id
                ? 'bg-blue-500/15 border-blue-500/60 text-white'
                : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-[10px] text-blue-400">Bay {bay.id}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded ${bay.status === 'Available' ? 'bg-gray-800 text-gray-400' : 'bg-emerald-500/15 text-emerald-400'}`}>
                {bay.status}
              </span>
            </div>
            <div className="font-mono text-[10px] mt-1 truncate text-gray-200">{bay.container}</div>
          </button>
        ))}
      </div>

      <div className="bg-gray-950 border border-gray-800/70 rounded-lg p-2.5 flex items-center justify-between text-[10px]">
        <div>
          <span className="text-gray-500 block uppercase font-bold text-[9px]">Selected Slot ({viewMode} View)</span>
          <span className="text-white font-semibold">{activeBay.container} • {activeBay.size}</span>
        </div>
        <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 font-mono font-bold">{activeBay.tier}</span>
      </div>
    </div>
  );
}
