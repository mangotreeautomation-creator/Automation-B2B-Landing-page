import React, { useState, useEffect } from 'react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function RegisteredBar() {
  const settings = DEFAULT_SETTINGS;
  const [count, setCount] = useState(1284);

  useEffect(() => {
    const update = () => {
      setCount((prev) => prev + 1);
      setTimeout(update, 20000 + Math.random() * 25000);
    };

    const timer = setTimeout(update, 20000 + Math.random() * 25000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-[92%] md:w-[80%] max-w-2xl mx-auto bg-gradient-to-r from-amber-500/10 via-red-500/10 to-amber-500/10 border border-amber-500/30 backdrop-blur-md rounded-xl px-4 py-3 mb-8 shadow-xl">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-white font-bold text-xs md:text-sm flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          🔥 {count.toLocaleString("en-IN")} Founders Already Enrolled!
        </span>
        <span className="text-amber-400 font-extrabold text-xs md:text-sm">
          Only {(1500 - count).toLocaleString("en-IN")} seats left
        </span>
      </div>

      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#f39c12] transition-all duration-1000 shadow-[0_0_10px_rgba(243,156,18,0.5)]"
          style={{ width: `${Math.min((count / 1500) * 100, 100).toFixed(1)}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-1.5 text-gray-300 text-[11px]">
        <span>
          Auto Pilot Masterclass ({settings.aibb_event_date_short})
        </span>
        <span className="font-semibold text-amber-300">
          {(100 - Math.min((count / 1500) * 100, 100)).toFixed(0)}% Capacity Left
        </span>
      </div>
    </div>
  );
}
