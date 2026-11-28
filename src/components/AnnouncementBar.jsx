import React from 'react';
import { Sparkles, Clock, Flame, ArrowRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function AnnouncementBar({ onOpenRegister }) {
  return (
    <div className="bg-gradient-to-r from-[#0A0E17] via-[#131D30] to-[#0A0E17] text-white py-2.5 px-4 sticky top-0 z-40 shadow-lg border-b border-cyan-500/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold tracking-wide text-center">
        <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 px-2.5 py-0.5 rounded-full text-cyan-300 border border-cyan-400/30 animate-pulse text-xs uppercase font-bold">
          <Flame className="w-3.5 h-3.5 text-cyan-400" />
          Special Flash Offer
        </span>
        
        <span className="flex items-center gap-1.5">
          <span>⚡ EXCLUSIVE FLASH PASS: ENROLL NOW FOR JUST</span>
          <span className="text-cyan-300 font-extrabold text-sm sm:text-base underline decoration-cyan-400 underline-offset-4">
            ₹{EVENT_DATA.price}
          </span>
          <span className="line-through text-slate-400 text-xs">₹{EVENT_DATA.originalPrice}</span>
        </span>

        <button
          onClick={onOpenRegister}
          className="ml-1 sm:ml-3 bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] hover:from-[#FF7043] hover:to-[#EF3B15] text-white font-extrabold px-3.5 py-1 rounded-full text-xs uppercase transition-all duration-200 transform hover:scale-105 shadow-[0_0_15px_rgba(255,94,54,0.4)] flex items-center gap-1"
        >
          Claim Spot Now
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
