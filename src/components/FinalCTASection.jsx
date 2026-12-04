import React from 'react';
import { ArrowUpRight, Users, Zap, Shield, CheckCircle2 } from 'lucide-react';

const INCLUDED = [
  "3.5-Hour Live Interactive Masterclass with Rohit Singh",
  "Ready-to-Use AI Prompt Vault & SOP Delegation Templates",
  "Live Q&A Session for Your Business Bottlenecks",
  "100% Actionable Value Guarantee or Full Refund",
];

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="relative bg-gradient-to-b from-[#152720] to-[#0E1A15] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-pine-grid" />
      <div className="relative max-w-3xl mx-auto text-center">
        
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Ready To Put Your Business <span className="text-[#E9AD29]">On AutoPilot?</span>
        </h2>

        <p className="text-[#A2B3AA] text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Every week delayed traps you inside exhausting operational firefighting, while competitors deploy automated systems to scale faster with smaller teams.
        </p>

        <div className="bg-gradient-to-b from-[#1E3A2F] to-[#162C23] border-2 border-[#E9AD29] rounded-3xl p-7 sm:p-10 mb-10 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.6)] relative">
          <div className="inline-block bg-[#152720] border border-[#E9AD29]/40 text-[#E9AD29] text-[11px] uppercase font-bold tracking-[0.18em] px-4 py-1 rounded-full mb-4">
            {soldOut ? "All Seats Sold Out" : "Limited Batch Seats Available"}
          </div>

          <div className="flex items-baseline justify-center gap-3 mb-6">
            <span className="font-mono text-gray-400 text-xl sm:text-2xl line-through tabular-nums">
              ₹999
            </span>
            <span className="font-display text-[#E9AD29] text-6xl sm:text-7xl font-extrabold tracking-tight tabular-nums">
              ₹{price}
            </span>
            <span className="text-[#A2B3AA] text-sm sm:text-base font-bold">
              Inc. GST
            </span>
          </div>

          {/* Value checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left max-w-xl mx-auto mb-7 bg-[#152720]/80 border border-[#2D5645] rounded-2xl p-4 sm:p-5">
            {INCLUDED.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#D8E2DC]">
                <CheckCircle2 className="w-4 h-4 text-[#E9AD29] shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>

          {soldOut ? (
            <button
              disabled
              className="w-full bg-[#152720] text-gray-400 font-extrabold text-xl py-5 rounded-full cursor-not-allowed opacity-80"
            >
              🚫 SOLD OUT
            </button>
          ) : (
            <button
              onClick={onOpenRegister}
              className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-xl py-4 sm:py-5 px-7 sm:px-8 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-[1.02] flex items-center justify-between group cursor-pointer"
            >
              <span className="tracking-wide tabular-nums">CLAIM YOUR SEAT NOW @ ₹{price}</span>
              <div className="w-9 h-9 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </button>
          )}

          <p className="text-[#A2B3AA] text-xs mt-4 font-medium tabular-nums">
            ₹{price} Inc. GST · 100% Value Guarantee · Instant Access Link
          </p>
        </div>

        {/* 3 bullet proofs */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-[#D8E2DC] font-medium">
          <div className="flex items-center gap-2">
            <Users className="text-[#E9AD29] w-5 h-5" />
            <span>50,000+ Entrepreneurs Trained</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-[#E9AD29] w-5 h-5" />
            <span>Live Interactive Zoom Masterclass</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="text-[#E9AD29] w-5 h-5" />
            <span className="tabular-nums">Only ₹{price} (Inc. GST)</span>
          </div>
        </div>

      </div>
    </section>
  );
}
