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
    <div className="w-[92%] md:w-[80%] max-w-2xl mx-auto bg-[#f9f5e7] border border-[#e0c97a] rounded-lg px-3 py-2 md:px-4 md:py-2.5 mb-6 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[#1a1a1a] font-bold text-xs md:text-sm">
          🔥 {count.toLocaleString("en-IN")} Already Registered!
        </span>
        <span className="text-[#c0392b] font-bold text-xs md:text-sm">
          Only {(1500 - count).toLocaleString("en-IN")} seats left
        </span>
      </div>

      <div className="w-full bg-gray-300 rounded-full h-1.5 overflow-hidden">
        <div
          className="h-1.5 rounded-full bg-gradient-to-r from-[#c0392b] to-[#e74c3c] transition-all duration-1000"
          style={{ width: `${Math.min((count / 1500) * 100, 100).toFixed(1)}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-1">
        <span className="text-gray-500 text-[10px]">
          Seats for {settings.aibb_event_date_short}
        </span>
        <span className="text-gray-500 text-[10px] font-semibold">
          {(100 - Math.min((count / 1500) * 100, 100)).toFixed(0)}% Remaining
        </span>
      </div>
    </div>
  );
}
