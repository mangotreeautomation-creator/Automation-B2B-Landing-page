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
    <div className="w-[92%] md:w-[80%] max-w-2xl mx-auto bg-[#1E3A2F] border border-[#2D5645] rounded-2xl px-4 py-3 md:px-6 md:py-3.5 mb-8 shadow-xl text-white">
      <div className="flex items-center justify-between mb-2">
        <span className="font-extrabold text-xs md:text-sm flex items-center gap-1.5 text-white">
          <span className="text-[#E9AD29]">🔥</span> {count.toLocaleString("en-IN")} Ambitious Founders Enrolled
        </span>
        <span className="text-[#E9AD29] font-bold text-xs md:text-sm">
          Only {(1500 - count).toLocaleString("en-IN")} spots left
        </span>
      </div>

      <div className="w-full bg-[#152720] rounded-full h-2.5 overflow-hidden border border-[#244537]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#E9AD29] via-[#F2B835] to-[#E9AD29] transition-all duration-1000 shadow-sm"
          style={{ width: `${Math.min((count / 1500) * 100, 100).toFixed(1)}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-2 text-[11px]">
        <span className="text-[#A2B3AA]">
          Live Seats for {settings.aibb_event_date_short}
        </span>
        <span className="text-[#E9AD29] font-bold">
          {(100 - Math.min((count / 1500) * 100, 100)).toFixed(0)}% Capacity Remaining
        </span>
      </div>
    </div>
  );
}
