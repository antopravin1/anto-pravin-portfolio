import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Terminal } from 'lucide-react';

export default function AetheriaMock() {
  const [cpu, setCpu] = useState(38);
  const [logs, setLogs] = useState([
    { id: 1, time: '12:44:02', msg: 'System initialized successfully.' },
    { id: 2, time: '12:44:05', msg: 'Connected to postgres-cluster-01.' },
    { id: 3, time: '12:44:12', msg: 'DB connection pools healthy.' }
  ]);
  const [queries, setQueries] = useState(124);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(prev => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(10, Math.min(prev + delta, 95));
      });
      setQueries(prev => prev + Math.floor(Math.random() * 5) - 2);

      // Add random api request logs
      const paths = ['/api/users', '/api/projects', '/api/auth/login', '/api/analytics'];
      const methods = ['GET', 'POST', 'PUT'];
      const statuses = [200, 200, 201, 304, 404];
      const randomPath = paths[Math.floor(Math.random() * paths.length)];
      const randomMethod = methods[Math.floor(Math.random() * methods.length)];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      const timeString = new Date().toLocaleTimeString('en-US', { hour12: false });
      
      setLogs(prev => [
        ...prev.slice(-4),
        { id: Date.now(), time: timeString, msg: `${randomMethod} ${randomPath} - ${randomStatus}` }
      ]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const triggerSpike = () => {
    setCpu(98);
    setQueries(curr => curr + 45);
    setLogs(prev => [
      ...prev,
      { id: Date.now(), time: new Date().toLocaleTimeString('en-US', { hour12: false }), msg: 'WARN: Resource threshold exceeded!' }
    ]);
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-blue-400" /> Aetheria Cloud Admin</span>
        <button 
          onClick={triggerSpike}
          className="px-2 py-0.5 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-bold border border-blue-500/20 active:scale-95 transition-all cursor-pointer"
        >
          Spike Load
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-3">
        <div className="p-2.5 bg-gray-900/50 border border-gray-800/80 rounded-lg flex flex-col justify-center">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">CPU Load</span>
          <span className={`text-lg font-bold font-mono transition-colors ${cpu > 80 ? 'text-red-500' : 'text-emerald-400'}`}>{cpu}%</span>
          <div className="w-full h-1 bg-gray-800 rounded-full mt-1 overflow-hidden">
            <div className={`h-full transition-all duration-500 ${cpu > 80 ? 'bg-red-500' : 'bg-emerald-400'}`} style={{ width: `${cpu}%` }} />
          </div>
        </div>
        <div className="p-2.5 bg-gray-900/50 border border-gray-800/80 rounded-lg flex flex-col justify-center">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Active Queries</span>
          <span className="text-lg font-bold text-white font-mono">{queries}/s</span>
          <span className="text-[9px] text-gray-500 mt-1 flex items-center gap-0.5"><Activity className="w-2.5 h-2.5 text-emerald-400" /> PostgreSQL Pool</span>
        </div>
      </div>

      <div className="bg-gray-950 border border-gray-800/60 rounded-lg p-2 font-mono text-[9px] space-y-1.5 flex-1 flex flex-col justify-end overflow-y-auto mt-2 min-h-[80px]">
        <div className="text-gray-500 flex items-center gap-1 border-b border-gray-900 pb-1 mb-1 font-bold shrink-0">
          <Terminal className="w-3 h-3 text-blue-400" /> Active Log Stream
        </div>
        {logs.map((log) => (
          <div key={log.id} className="flex gap-1.5 leading-tight truncate">
            <span className="text-blue-500 shrink-0">{log.time}</span>
            <span className={log.msg.includes('WARN') ? 'text-red-400 font-bold' : 'text-gray-400'}>{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
