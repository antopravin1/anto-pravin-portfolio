import React, { useState } from 'react';
import { Warehouse, MapPin, Check } from 'lucide-react';

export default function WarehouseHubMock() {
  const [filter, setFilter] = useState('All');
  const [bookedId, setBookedId] = useState(null);

  const listings = [
    { id: 1, name: 'Tuticorin Port Hub', type: 'Cold', cap: '12,000 sq.ft', price: '₹45/sq.ft' },
    { id: 2, name: 'Madurai Logistics Park', type: 'Dry', cap: '25,000 sq.ft', price: '₹32/sq.ft' },
    { id: 3, name: 'Chennai Container Bay', type: 'Cold', cap: '18,500 sq.ft', price: '₹52/sq.ft' },
  ];

  const visible = filter === 'All' ? listings : listings.filter((l) => l.type === filter);

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <Warehouse className="w-3.5 h-3.5 text-emerald-400" /> WarehouseHub
        </span>
        <div className="flex gap-1">
          {['All', 'Cold', 'Dry'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                filter === tab ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-gray-900 text-gray-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 my-2 flex-1 overflow-y-auto">
        {visible.map((item) => (
          <div key={item.id} className="p-2.5 bg-gray-900/60 border border-gray-800 rounded-lg flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="font-semibold text-white text-[11px] truncate flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400 shrink-0" /> {item.name}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">{item.cap} • {item.type} Storage • {item.price}</div>
            </div>
            <button
              onClick={() => setBookedId(item.id)}
              className={`px-2.5 py-1 rounded text-[10px] font-bold shrink-0 cursor-pointer transition-all ${
                bookedId === item.id
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30'
              }`}
            >
              {bookedId === item.id ? <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Booked</span> : 'Book'}
            </button>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-gray-500 border-t border-gray-800 pt-2 flex justify-between">
        <span>Multi-Criteria Search Active</span>
        <span className="text-emerald-400 font-semibold">{visible.length} Warehouses</span>
      </div>
    </div>
  );
}
