import React, { useState } from 'react';
import { Truck, BatteryCharging, Disc } from 'lucide-react';

export default function TransportMock() {
  const [selectedAsset, setSelectedAsset] = useState('FL-Tyre');
  const [assets, setAssets] = useState({
    'FL-Tyre': { label: 'Front Left Tyre', serial: 'MRF-295/80R22.5', health: '92%' },
    'FR-Tyre': { label: 'Front Right Tyre', serial: 'MRF-295/80R22.5', health: '89%' },
    'RL-Tyre': { label: 'Rear Left Tyre', serial: 'APOLLO-10.00R20', health: '76%' },
    'RR-Tyre': { label: 'Rear Right Tyre', serial: 'APOLLO-10.00R20', health: '81%' },
    'Battery': { label: '24V Fleet Battery', serial: 'EXIDE-150AH', health: '96%' },
  });

  const current = assets[selectedAsset];

  const cycleHealth = () => {
    setAssets((prev) => ({
      ...prev,
      [selectedAsset]: { ...prev[selectedAsset], health: prev[selectedAsset].health === '100%' ? '85%' : '100%' },
    }));
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-amber-400" /> 2D Fleet Asset Map
        </span>
        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          TN-69-AX-4021
        </span>
      </div>

      {/* 2D Chassis Layout */}
      <div className="my-2 p-3 bg-gray-900/70 border border-gray-800 rounded-xl flex flex-col items-center gap-2">
        <div className="flex justify-between w-full max-w-[200px]">
          {['FL-Tyre', 'FR-Tyre'].map((id) => (
            <button
              key={id}
              onClick={() => setSelectedAsset(id)}
              className={`px-2 py-1 rounded border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                selectedAsset === id ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-gray-950 border-gray-700 text-gray-400'
              }`}
            >
              <Disc className="w-3 h-3" /> {id.split('-')[0]}
            </button>
          ))}
        </div>

        <button
          onClick={() => setSelectedAsset('Battery')}
          className={`px-3 py-1 rounded border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
            selectedAsset === 'Battery' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-gray-950 border-gray-700 text-gray-400'
          }`}
        >
          <BatteryCharging className="w-3.5 h-3.5" /> 24V Battery Unit
        </button>

        <div className="flex justify-between w-full max-w-[200px]">
          {['RL-Tyre', 'RR-Tyre'].map((id) => (
            <button
              key={id}
              onClick={() => setSelectedAsset(id)}
              className={`px-2 py-1 rounded border text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                selectedAsset === id ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-gray-950 border-gray-700 text-gray-400'
              }`}
            >
              <Disc className="w-3 h-3" /> {id.split('-')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-2.5 flex items-center justify-between text-[10px]">
        <div>
          <span className="font-bold text-white block">{current.label}</span>
          <span className="text-gray-400 font-mono">{current.serial} • Health: {current.health}</span>
        </div>
        <button onClick={cycleHealth} className="px-2 py-1 rounded bg-amber-500/15 text-amber-400 font-bold cursor-pointer hover:bg-amber-500/25">
          Inspect
        </button>
      </div>
    </div>
  );
}
