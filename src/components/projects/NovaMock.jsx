import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Check, RefreshCw } from 'lucide-react';

export default function NovaMock() {
  const [cart, setCart] = useState([]);
  const [checkoutStatus, setCheckoutStatus] = useState('idle'); // idle | loading | success

  const checkoutTimeoutRef = useRef(null);
  const resetTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (checkoutTimeoutRef.current) clearTimeout(checkoutTimeoutRef.current);
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
    };
  }, []);

  const products = [
    { id: 1, name: 'Aether Headset', price: 99 },
    { id: 2, name: 'Nova Keyboard', price: 149 },
    { id: 3, name: 'Cyber Mouse', price: 79 }
  ];

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const cartTotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStatus('loading');
    checkoutTimeoutRef.current = setTimeout(() => {
      setCheckoutStatus('success');
      setCart([]);
      resetTimeoutRef.current = setTimeout(() => setCheckoutStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="bg-[#0b1120] border border-gray-800 rounded-xl p-4 w-full h-full text-left font-sans text-xs text-gray-300 select-none flex flex-col justify-between relative">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
        <span className="font-bold text-white flex items-center gap-1">🛍️ Nova Storefront</span>
        <div className="relative p-1 bg-gray-900 rounded-lg border border-gray-800 text-pink-400">
          <ShoppingCart className="w-3.5 h-3.5" />
          {cart.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white font-bold text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center animate-pulse">
              {cart.reduce((a, b) => a + b.qty, 0)}
            </span>
          )}
        </div>
      </div>

      {checkoutStatus === 'success' ? (
        <div className="flex flex-col items-center justify-center text-center py-8 space-y-2">
          <div className="p-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Check className="w-8 h-8" />
          </div>
          <h4 className="text-sm font-bold text-white">Payment Successful!</h4>
          <p className="text-[10px] text-gray-500">Stripe payment processed securely.</p>
        </div>
      ) : (
        <>
          <div className="space-y-1.5 my-3 flex-1 overflow-y-auto">
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-2 bg-gray-900/50 border border-gray-800 rounded-lg">
                <div>
                  <h5 className="font-bold text-white text-[11px]">{product.name}</h5>
                  <p className="text-[9px] text-gray-500">${product.price}.00 USD</p>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="px-2 py-1 bg-pink-600 hover:bg-pink-700 active:scale-95 text-white font-bold text-[9px] rounded-md transition-all cursor-pointer"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-2.5 flex items-center justify-between">
            <div>
              <span className="text-[9px] text-gray-500 block">Total Price</span>
              <span className="font-bold font-mono text-white text-sm">${cartTotal}.00</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0 || checkoutStatus === 'loading'}
              className="px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:brightness-110 disabled:opacity-50 text-white font-bold text-[10px] rounded-lg shadow-md transition-all cursor-pointer flex items-center gap-1 active:scale-95"
            >
              {checkoutStatus === 'loading' ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Pay Checkout</span>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
