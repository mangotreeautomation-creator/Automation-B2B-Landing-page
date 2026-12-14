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
    <div className="bg-[#EDEBE4] pb-8 pt-2">
      <div className="section-shell">
        <div className="bg-gradient-to-r from-[#1E3A2F] via-[#193227] to-[#152720] border border-[#2D5645] rounded-2xl px-5 py-4 sm:px-7 sm:py-4 shadow-xl text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          <div className="flex items-center justify-between lg:justify-start gap-4">
            <span className="font-display font-bold text-xs sm:text-sm flex items-center gap-2 text-white">
              <Flame className="w-4 h-4 text-[#E9AD29] shrink-0 fill-[#E9AD29]/20" />
              <span>
                <span className="font-mono tabular-nums text-[#E9AD29]">{count.toLocaleString("en-IN")}</span> Ambitious Founders Enrolled
              </span>
            </span>
            <span className="lg:hidden font-mono text-[#E9AD29] font-bold text-xs tabular-nums whitespace-nowrap">
              {(1500 - count).toLocaleString("en-IN")} left
            </span>
          </div>

          <div className="flex-1 max-w-2xl">
            <div className="w-full bg-[#0E1A15] rounded-full h-2.5 overflow-hidden border border-[#2D5645]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C9911C] via-[#E9AD29] to-[#F2B835] transition-all duration-1000 shadow-sm"
                style={{ width: `${pct.toFixed(1)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4 text-xs">
            <span className="text-[#A2B3AA] font-medium whitespace-nowrap">
              Batch: {settings.aibb_event_date_short}
            </span>
            <span className="font-mono text-[#E9AD29] font-bold tabular-nums whitespace-nowrap">
              Only {(1500 - count).toLocaleString("en-IN")} spots left ({(100 - pct).toFixed(0)}%)
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
