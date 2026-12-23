import React, { useState } from 'react';
import { PackageCheck, ShieldCheck } from 'lucide-react';

export default function InventoryMock() {
  const [module, setModule] = useState('Inventory');
  const [role, setRole] = useState('Admin');

  const items = {
    Inventory: [
      { name: 'Steel Pallets', stock: '142 Units', status: 'In Stock' },
      { name: 'Barcode Scanners', stock: '18 Units', status: 'Low' },
    ],
    CFS: [
      { name: 'Import Seal #402', stock: 'Cleared', status: 'Verified' },
      { name: 'Export Manifest', stock: 'Pending', status: 'Queue' },
    ],
    Payroll: [
      { name: 'Ops Team Cycle', stock: 'Processed', status: 'Approved' },
      { name: 'Shift Allowance', stock: 'Synced', status: 'Ready' },
    ],
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <PackageCheck className="w-3.5 h-3.5 text-purple-400" /> Enterprise Suite
        </span>
        <button
          onClick={() => setRole(role === 'Admin' ? 'Operator' : 'Admin')}
          className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
        >
          <ShieldCheck className="w-3 h-3" /> {role}
        </button>
      </div>

      <div className="flex gap-1.5 my-2">
        {['Inventory', 'CFS', 'Payroll'].map((m) => (
          <button
            key={m}
            onClick={() => setModule(m)}
            className={`flex-1 py-1 rounded text-[10px] font-bold cursor-pointer ${
              module === m ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' : 'bg-gray-900 text-gray-400'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="space-y-2 flex-1">
        {items[module].map((row, i) => (
          <div key={i} className="p-2.5 bg-gray-900/60 border border-gray-800 rounded-lg flex items-center justify-between">
            <div>
              <div className="font-semibold text-white text-[11px]">{row.name}</div>
              <div className="text-[10px] text-gray-400">{row.stock}</div>
            </div>
            <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 text-[10px] font-bold">
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-gray-500 border-t border-gray-800 pt-2">
        RBAC Active: <span className="text-purple-400 font-semibold">{role} Permissions</span>
      </div>
    </div>
  );
}
