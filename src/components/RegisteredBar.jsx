import React, { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function RegisteredBar() {
  const settings = DEFAULT_SETTINGS;
  const totalSeats = EVENT_DATA.seatsTotal;
  const [count, setCount] = useState(EVENT_DATA.seatsBooked);

  useEffect(() => {
    let timer;
    const scheduleUpdate = () => {
      timer = setTimeout(() => {
        setCount((prev) => (prev < totalSeats - 4 ? prev + 1 : prev));
        scheduleUpdate();
      }, 24000 + Math.random() * 22000);
    };

    scheduleUpdate();
    return () => clearTimeout(timer);
  }, [totalSeats]);

  const pct = Math.min((count / totalSeats) * 100, 100);

  return (
    <div className="bg-[#EDEBE4] pb-8 pt-2">
      <div className="section-shell">
        <div className="bg-gradient-to-r from-[#1E3A2F] via-[#193227] to-[#152720] border border-[#2D5645] rounded-2xl px-5 py-4 sm:px-7 sm:py-4 shadow-xl text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          <div className="flex items-center justify-between lg:justify-start gap-4">
            <span className="font-display font-bold text-xs sm:text-sm flex items-center gap-2 text-white">
              <Flame className="w-4 h-4 text-[#E9AD29] shrink-0 fill-[#E9AD29]/20" />
              <span>
                <span className="font-mono tabular-nums text-[#E9AD29]">{count}</span> / {totalSeats} Founders Enrolled In This Live Cohort
              </span>
            </span>
            <span className="lg:hidden font-mono text-[#E9AD29] font-bold text-xs tabular-nums whitespace-nowrap">
              {totalSeats - count} left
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
              Only {totalSeats - count} seats remaining
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
