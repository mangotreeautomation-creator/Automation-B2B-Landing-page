import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function StickyBar({ soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 240;
      setVisible(window.scrollY > 420 && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-xl px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-[0_20px_40px_rgba(14,26,21,0.45)] transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
      style={{
        background: "rgba(21, 39, 32, 0.96)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(233, 173, 41, 0.45)",
      }}
    >
      <div className="flex items-center justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0">
          <p className="text-white font-bold text-xs sm:text-sm leading-tight truncate">
            {settings.aibb_event_date_sticky}
          </p>
          <p className="text-[#E9AD29] text-[10px] sm:text-xs mt-0.5 font-semibold truncate">
            {settings.aibb_event_time} · Free Live Pass
          </p>
        </div>

        {soldOut ? (
          <button
            disabled
            className="bg-[#152720] text-gray-400 font-bold text-xs px-4 py-2 rounded-full cursor-not-allowed opacity-80 shrink-0"
          >
            🚫 FULL
          </button>
        ) : (
          <button
            onClick={() => onOpenRegister('sticky_bar')}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shadow-md hover:scale-[1.03] transition-all group cursor-pointer shrink-0"
          >
            <span className="line-through text-[#152720]/60 text-[10px] sm:text-xs font-semibold hidden xs:inline">
              ₹{EVENT_DATA.originalPrice}
            </span>
            <span>Register FREE</span>
            <div className="w-5 h-5 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
