import React from 'react';
import { Sparkles, Clock, Flame } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function AnnouncementBar({ onOpenRegister }) {
  return (
    <div className="bg-gradient-to-r from-[#900C3F] via-[#c0392b] to-[#900C3F] text-white py-2.5 px-4 sticky top-0 z-40 shadow-lg border-b border-red-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold tracking-wide text-center">
        <span className="inline-flex items-center gap-1.5 bg-black/30 px-2.5 py-0.5 rounded-full text-amber-300 border border-amber-400/30 animate-pulse text-xs uppercase font-bold">
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          Special Flash Offer
        </span>
        
        <span className="flex items-center gap-1.5">
          <span>⚡ LIMITED-TIME ENTRY: REGISTER NOW FOR JUST</span>
          <span className="text-amber-300 font-extrabold text-sm sm:text-base underline decoration-amber-400 underline-offset-4">
            ₹{EVENT_DATA.price}
          </span>
          <span className="line-through text-red-200 text-xs">₹{EVENT_DATA.originalPrice}</span>
        </span>

        <button
          onClick={onOpenRegister}
          className="ml-1 sm:ml-3 bg-amber-400 hover:bg-amber-300 text-black font-extrabold px-3 py-1 rounded-full text-xs uppercase transition-all duration-200 transform hover:scale-105 shadow-sm flex items-center gap-1"
        >
          Claim Seat Now
        </button>
      </div>
    </div>
  );
}
