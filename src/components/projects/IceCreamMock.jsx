import React, { useState } from 'react';
import { ShoppingCart, Plus, CheckCircle2 } from 'lucide-react';

export default function IceCreamMock() {
  const [cart, setCart] = useState(1);
  const [ordered, setOrdered] = useState(false);

  const flavors = [
    { name: 'Belgian Dark Chocolate', price: '₹140' },
    { name: 'Mango Alphonso Scoop', price: '₹110' },
    { name: 'Roasted Pistachio', price: '₹130' },
  ];

  const placeOrder = () => {
    setOrdered(true);
    setTimeout(() => setOrdered(false), 2000);
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1.5">
          <ShoppingCart className="w-3.5 h-3.5 text-pink-400" /> Ice Cream Ordering
        </span>
        <span className="px-2 py-0.5 rounded bg-pink-500/15 text-pink-300 font-bold text-[10px]">
          Cart ({cart})
        </span>
      </div>

      <div className="space-y-2 my-2 flex-1">
        {flavors.map((item, idx) => (
          <div key={idx} className="p-2 bg-gray-900/60 border border-gray-800 rounded-lg flex items-center justify-between">
            <div>
              <div className="font-semibold text-white text-[11px]">{item.name}</div>
              <div className="text-[10px] text-gray-400">{item.price} • Django Catalog</div>
            </div>
            <button
              onClick={() => setCart((c) => c + 1)}
              className="p-1.5 rounded bg-pink-500/15 hover:bg-pink-500/25 text-pink-300 cursor-pointer"
              aria-label={`Add ${item.name}`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={placeOrder}
        className="w-full py-2 rounded-lg bg-pink-600 hover:bg-pink-500 text-white font-bold text-[11px] cursor-pointer flex items-center justify-center gap-1.5"
      >
        {ordered ? <><CheckCircle2 className="w-3.5 h-3.5" /> Order Confirmed!</> : `Place Order (${cart} Items)`}
      </button>
    </div>
  );
}
