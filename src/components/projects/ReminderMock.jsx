import React, { useState } from 'react';
import { BellRing, Mail, MessageCircle, Check } from 'lucide-react';

export default function ReminderMock() {
  const [sentIds, setSentIds] = useState([]);

  const students = [
    { id: 1, name: 'Arun K.', course: 'Full Stack Python', due: '₹4,500' },
    { id: 2, name: 'Priya S.', course: 'Django Web Dev', due: '₹3,000' },
  ];

  const sendAlert = (id) => {
    if (!sentIds.includes(id)) {
      setSentIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <BellRing className="w-3.5 h-3.5 text-green-400" /> Due Reminder Engine
        </span>
        <span className="text-[10px] text-green-400 font-semibold">WhatsApp + Email</span>
      </div>

      <div className="space-y-2.5 my-2 flex-1">
        {students.map((st) => {
          const isSent = sentIds.includes(st.id);
          return (
            <div key={st.id} className="p-2.5 bg-gray-900/60 border border-gray-800 rounded-lg flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-white text-[11px]">{st.name} • {st.due}</div>
                <div className="text-[10px] text-gray-400">{st.course}</div>
              </div>
              <button
                onClick={() => sendAlert(st.id)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                  isSent ? 'bg-green-500 text-white' : 'bg-green-500/15 text-green-400 border border-green-500/30 hover:bg-green-500/25'
                }`}
              >
                {isSent ? <><Check className="w-3 h-3" /> Sent</> : <><MessageCircle className="w-3 h-3" /> Notify</>}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-950 border border-gray-800 rounded-lg p-2 text-[10px] text-gray-400 flex items-center justify-between">
        <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-blue-400" /> WhatsApp Cloud API Ready</span>
        <span className="text-green-400 font-mono">{sentIds.length}/{students.length} Sent</span>
      </div>
    </div>
  );
}
