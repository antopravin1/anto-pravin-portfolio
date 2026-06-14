import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function CryptoMock() {
  const [coins, setCoins] = useState([
    { symbol: 'BTC', name: 'Bitcoin', price: 67240.25, change: 1.45 },
    { symbol: 'ETH', name: 'Ethereum', price: 3450.80, change: -0.82 },
    { symbol: 'SOL', name: 'Solana', price: 145.40, change: 3.12 }
  ]);
  const [pulse, setPulse] = useState({ BTC: null, ETH: null, SOL: null });
  const [search, setSearch] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCoins(prev => prev.map(coin => {
        const isUp = Math.random() > 0.45;
        const deltaPercent = (Math.random() * 0.15) * (isUp ? 1 : -1);
        const newPrice = coin.price * (1 + deltaPercent / 100);
        
        // Trigger visual pulse highlight
        setPulse(curr => ({ ...curr, [coin.symbol]: isUp ? 'up' : 'down' }));
        setTimeout(() => {
          setPulse(curr => ({ ...curr, [coin.symbol]: null }));
        }, 600);

        return {
          ...coin,
          price: parseFloat(newPrice.toFixed(2)),
          change: parseFloat((coin.change + deltaPercent).toFixed(2))
        };
      }));
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  const filteredCoins = coins.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1">🪙 CryptoPulse Ticker</span>
        <input 
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter..."
          className="w-20 px-2 py-0.5 text-[9px] bg-gray-950 border border-gray-800 rounded outline-none text-white focus:border-cyan-500"
        />
      </div>

      <div className="space-y-1.5 my-3 flex-1 overflow-y-auto max-h-[135px]">
        {filteredCoins.map((coin) => {
          const coinPulse = pulse[coin.symbol];
          return (
            <div 
              key={coin.symbol} 
              className={`flex items-center justify-between p-2 rounded-lg border transition-all duration-300 ${
                coinPulse === 'up' 
                  ? 'bg-emerald-500/10 border-emerald-500/30' 
                  : coinPulse === 'down' 
                  ? 'bg-red-500/10 border-red-500/30' 
                  : 'bg-gray-900/50 border-gray-800'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white text-[11px]">{coin.symbol}</span>
                  <span className="text-[9px] text-gray-500">{coin.name}</span>
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {coin.change >= 0 ? (
                    <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="w-2.5 h-2.5 text-red-400" />
                  )}
                  <span className={`text-[9px] font-semibold ${coin.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {coin.change >= 0 ? '+' : ''}{coin.change}%
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-white text-[11px]">
                  ${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
