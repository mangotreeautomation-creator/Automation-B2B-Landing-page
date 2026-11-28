import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function StickyBar({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl px-5 py-3 rounded-full shadow-2xl"
      style={{
        background: "rgba(30, 58, 47, 0.95)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(233, 173, 41, 0.35)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-white font-extrabold text-xs sm:text-sm leading-tight truncate">
            {settings.aibb_event_date}
          </p>
          <p className="text-[#E9AD29] text-[10px] sm:text-xs mt-0.5 font-bold truncate">
            {settings.aibb_event_time} · Online (Zoom)
          </p>
        </div>

        {soldOut ? (
          <button
            disabled
            className="bg-[#152720] text-gray-400 font-extrabold text-xs px-5 py-2.5 rounded-full cursor-not-allowed opacity-80"
          >
            🚫 SOLD OUT
          </button>
        ) : (
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-xs sm:text-sm px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap shadow-md hover:scale-105 transition-all group cursor-pointer"
          >
            <span>Register @ ₹{price}</span>
            <div className="w-5 h-5 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-3 h-3" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
