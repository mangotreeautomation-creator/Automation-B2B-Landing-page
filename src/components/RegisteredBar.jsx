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
    <div className="w-[92%] md:w-[80%] max-w-2xl mx-auto bg-[#101726] border border-cyan-500/30 rounded-xl px-3 py-2.5 md:px-5 md:py-3 mb-6 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-white font-extrabold text-xs md:text-sm flex items-center gap-1.5">
          🔥 {count.toLocaleString("en-IN")} Ambitious Founders Enrolled
        </span>
        <span className="text-[#FF5E36] font-bold text-xs md:text-sm">
          Only {(1500 - count).toLocaleString("en-IN")} spots left
        </span>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#FF5E36] transition-all duration-1000"
          style={{ width: `${Math.min((count / 1500) * 100, 100).toFixed(1)}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-1.5">
        <span className="text-gray-400 text-[10px]">
          Live Seats for {settings.aibb_event_date_short}
        </span>
        <span className="text-cyan-400 text-[10px] font-semibold">
          {(100 - Math.min((count / 1500) * 100, 100)).toFixed(0)}% Capacity Remaining
        </span>
      </div>
    </div>
  );
}
