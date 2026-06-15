import React, { useState } from 'react';
import { Plus, ArrowRight, ArrowLeft } from 'lucide-react';

export default function VesselMock() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design UI Schema', status: 'todo' },
    { id: 2, title: 'Setup DB Indexing', status: 'progress' },
    { id: 3, title: 'Integrate Stripe SDK', status: 'done' }
  ]);
  const [newTitle, setNewTitle] = useState('');

  const moveTask = (id, direction) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      let nextStatus = t.status;
      if (t.status === 'todo' && direction === 'right') nextStatus = 'progress';
      else if (t.status === 'progress' && direction === 'right') nextStatus = 'done';
      else if (t.status === 'progress' && direction === 'left') nextStatus = 'todo';
      else if (t.status === 'done' && direction === 'left') nextStatus = 'progress';
      return { ...t, status: nextStatus };
    }));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now(), title: newTitle.trim(), status: 'todo' }
    ]);
    setNewTitle('');
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1">📋 Vessel Task Board</span>
        <form onSubmit={addTask} className="flex gap-1">
          <input 
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add Task..."
            className="w-20 px-2 py-0.5 text-[9px] bg-gray-950 border border-gray-800 rounded outline-none text-white focus:border-purple-500"
          />
          <button type="submit" className="p-0.5 rounded bg-purple-600 hover:bg-purple-700 text-white cursor-pointer active:scale-95">
            <Plus className="w-3 h-3" />
          </button>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-1.5 my-3 flex-1 overflow-y-auto">
        {/* Todo Column */}
        <div className="bg-gray-950/40 p-1.5 border border-gray-900 rounded-lg space-y-1.5 flex flex-col">
          <span className="text-[8px] font-bold uppercase tracking-wider text-gray-500 block mb-1">Todo</span>
          <div className="space-y-1.5 overflow-y-auto flex-1">
            {tasks.filter(t => t.status === 'todo').map(t => (
              <div key={t.id} className="p-1.5 bg-gray-900 border border-gray-800 rounded flex flex-col justify-between gap-1 shadow-sm">
                <span className="text-[9px] font-semibold text-white leading-tight break-all">{t.title}</span>
                <button 
                  onClick={() => moveTask(t.id, 'right')} 
                  className="self-end p-0.5 rounded hover:bg-gray-800 text-purple-400 cursor-pointer active:scale-90"
                >
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Column */}
        <div className="bg-gray-950/40 p-1.5 border border-gray-900 rounded-lg space-y-1.5 flex flex-col">
          <span className="text-[8px] font-bold uppercase tracking-wider text-gray-500 block mb-1">Active</span>
          <div className="space-y-1.5 overflow-y-auto flex-1">
            {tasks.filter(t => t.status === 'progress').map(t => (
              <div key={t.id} className="p-1.5 bg-gray-900 border border-purple-500/20 rounded flex flex-col justify-between gap-1 shadow-sm">
                <span className="text-[9px] font-semibold text-white leading-tight break-all">{t.title}</span>
                <div className="flex justify-between items-center mt-1">
                  <button 
                    onClick={() => moveTask(t.id, 'left')} 
                    className="p-0.5 rounded hover:bg-gray-800 text-purple-400 cursor-pointer active:scale-90"
                  >
                    <ArrowLeft className="w-2.5 h-2.5" />
                  </button>
                  <button 
                    onClick={() => moveTask(t.id, 'right')} 
                    className="p-0.5 rounded hover:bg-gray-800 text-purple-400 cursor-pointer active:scale-90"
                  >
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Done Column */}
        <div className="bg-gray-950/40 p-1.5 border border-gray-900 rounded-lg space-y-1.5 flex flex-col">
          <span className="text-[8px] font-bold uppercase tracking-wider text-gray-500 block mb-1">Done</span>
          <div className="space-y-1.5 overflow-y-auto flex-1">
            {tasks.filter(t => t.status === 'done').map(t => (
              <div key={t.id} className="p-1.5 bg-gray-900/50 border border-gray-850 rounded flex flex-col justify-between gap-1 shadow-sm opacity-75">
                <span className="text-[9px] font-semibold text-gray-400 line-through leading-tight break-all">{t.title}</span>
                <button 
                  onClick={() => moveTask(t.id, 'left')} 
                  className="self-start p-0.5 rounded hover:bg-gray-800 text-purple-400 cursor-pointer active:scale-90"
                >
                  <ArrowLeft className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer statistics */}
      <div className="border-t border-gray-800 pt-2.5 flex items-center justify-between mt-auto">
        <span className="text-[9px] text-gray-500 font-semibold">
          Tasks: {tasks.length}
        </span>
        <span className="text-[9px] text-gray-500 font-medium font-mono">
          Todo:{tasks.filter(t => t.status === 'todo').length} | Active:{tasks.filter(t => t.status === 'progress').length} | Done:{tasks.filter(t => t.status === 'done').length}
        </span>
      </div>
    </div>
  );
}
