import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function StickyBar({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-xl px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl border border-amber-500/30 bg-[#0d1424]/95 shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-white font-extrabold text-xs leading-tight flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Auto Pilot AI Masterclass
          </p>
          <p className="text-gray-300 text-[10px] mt-0.5 truncate">
            {settings.aibb_event_date} · {settings.aibb_event_time} (Live Zoom)
          </p>
        </div>

        {soldOut ? (
          <button
            disabled
            className="bg-gray-700 text-gray-300 font-extrabold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 whitespace-nowrap cursor-not-allowed opacity-80"
          >
            🚫 SOLD OUT
          </button>
        ) : (
          <button
            onClick={onOpenRegister}
            className="btn-shimmer bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#c0392b] text-white font-extrabold text-xs px-5 py-2.5 rounded-full flex items-center gap-1.5 whitespace-nowrap shadow-[0_0_20px_rgba(231,76,60,0.4)] hover:brightness-110 transition"
          >
            Register @ ₹{price}{" "}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
