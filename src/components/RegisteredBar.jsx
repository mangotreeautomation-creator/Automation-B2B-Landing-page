import React, { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function RegisteredBar() {
  const settings = DEFAULT_SETTINGS;
  const [count, setCount] = useState(1284);

  useEffect(() => {
    let timer;
    const scheduleUpdate = () => {
      timer = setTimeout(() => {
        setCount((prev) => (prev < 1492 ? prev + 1 : prev));
        scheduleUpdate();
      }, 20000 + Math.random() * 25000);
    };

    scheduleUpdate();
    return () => clearTimeout(timer);
  }, []);

  const pct = Math.min((count / 1500) * 100, 100);

  return (
    <div className="bg-[#EDEBE4] pb-8 pt-2 px-4">
      <div className="max-w-2xl mx-auto bg-gradient-to-r from-[#1E3A2F] to-[#152720] border border-[#2D5645] rounded-2xl px-4 py-3.5 md:px-6 md:py-4 shadow-xl text-white">
        <div className="flex items-center justify-between mb-2.5 gap-2">
          <span className="font-bold text-xs md:text-sm flex items-center gap-1.5 text-white">
            <Flame className="w-4 h-4 text-[#E9AD29] shrink-0 fill-[#E9AD29]/20" />
            <span className="tabular-nums">{count.toLocaleString("en-IN")}</span> Ambitious Founders Enrolled
          </span>
          <span className="font-mono text-[#E9AD29] font-bold text-xs md:text-sm tabular-nums whitespace-nowrap">
            Only {(1500 - count).toLocaleString("en-IN")} spots left
          </span>
        </div>

        <div className="w-full bg-[#0E1A15] rounded-full h-2.5 overflow-hidden border border-[#2D5645]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C9911C] via-[#E9AD29] to-[#F2B835] transition-all duration-1000 shadow-sm"
            style={{ width: `${pct.toFixed(1)}%` }}
          />
        </div>

        <div className="flex items-center justify-between mt-2.5 text-[11px]">
          <span className="text-[#A2B3AA] font-medium">
            Live Seats for {settings.aibb_event_date_short}
          </span>
          <span className="font-mono text-[#E9AD29] font-bold tabular-nums">
            {(100 - pct).toFixed(0)}% Capacity Remaining
          </span>
        </div>
      </div>
    </div>
  );
}
