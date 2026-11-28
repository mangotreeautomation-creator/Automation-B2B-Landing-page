import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function StickyBar({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl px-4 py-3 rounded-2xl shadow-2xl"
      style={{
        background: "rgba(15,15,15,0.93)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-white font-bold text-xs leading-tight">
            {settings.aibb_event_date}
          </p>
          <p className="text-gray-400 text-[10px] mt-0.5">
            {settings.aibb_event_time} · Online (Zoom)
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
            className="btn-shimmer bg-gradient-to-r from-[#c0392b] to-[#e74c3c] text-white font-extrabold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 whitespace-nowrap shadow-lg shadow-red-900/40"
          >
            Register @ ₹{price}{" "}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
