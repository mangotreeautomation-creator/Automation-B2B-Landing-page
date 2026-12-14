import React from 'react';
import { ArrowUpRight, Users, Zap, Shield, CheckCircle2 } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

const INCLUDED = [
  "3.5-Hour Live Implementation Workshop with Rohit Singh",
  "40+ Ready-to-Use AI Prompts & 3-Min SOP Builder",
  "WhatsApp Lead Capture & Payment Follow-Up Scripts",
  "100% Actionable Value Guarantee or Full Refund",
];

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const price = priceOverride ?? EVENT_DATA.price;

  return (
    <section className="relative bg-gradient-to-b from-[#152720] to-[#0E1A15] py-20 sm:py-24 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-pine-grid" />

      <div className="relative section-shell">
        <div className="bg-gradient-to-br from-[#1E3A2F] to-[#152720] border border-[#2D5645] ring-1 ring-white/10 rounded-3xl p-7 sm:p-10 lg:p-12 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Value Pitch */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-block bg-[#152720] border border-[#E9AD29]/40 text-[#E9AD29] text-[11px] uppercase font-bold tracking-[0.18em] px-4 py-1 rounded-full mb-4">
                {soldOut ? "Batch Capacity Reached" : "250-Seat Interactive Live Batch"}
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-[1.12]">
                Ready To Put Your Daily Operations{" "}
                <span className="text-[#E9AD29]">On AutoPilot?</span>
              </h2>

              <p className="text-[#A2B3AA] text-sm sm:text-base mb-7 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Spend 3.5 focused hours on Sunday installing practical workflows that save 15–18 hours of manual chasing every single week.
              </p>

              {/* Included checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left bg-[#152720]/75 border border-[#2D5645] rounded-2xl p-5 mb-6">
                {INCLUDED.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#D8E2DC]">
                    <CheckCircle2 className="w-4 h-4 text-[#E9AD29] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* 3 realistic bullet proofs */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-5 text-xs sm:text-sm text-[#D8E2DC] font-medium">
                <div className="flex items-center gap-2">
                  <Users className="text-[#E9AD29] w-4 h-4" />
                  <span>3 Partner Businesses Automated</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="text-[#E9AD29] w-4 h-4" />
                  <span>Live Screen-Share Workshop</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="text-[#E9AD29] w-4 h-4" />
                  <span>100% Refund Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right Pricing Pass Action Box */}
            <div className="lg:col-span-5">
              <div className="bg-[#152720] border-2 border-[#E9AD29] rounded-3xl p-7 sm:p-8 text-center shadow-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A2B3AA] mb-2">
                  Exclusive Live Workshop Pass
                </p>

                <div className="flex items-baseline justify-center gap-3 mb-6">
                  <span className="font-mono text-gray-400 text-xl sm:text-2xl line-through tabular-nums">
                    ₹{EVENT_DATA.originalPrice}
                  </span>
                  <span className="font-display text-[#E9AD29] text-6xl font-black tracking-tight tabular-nums">
                    ₹{price}
                  </span>
                  <span className="text-[#A2B3AA] text-sm font-bold">
                    Inc. GST
                  </span>
                </div>

                {soldOut ? (
                  <button
                    disabled
                    className="w-full bg-[#1E3A2F] text-gray-400 font-bold text-lg py-4 rounded-full cursor-not-allowed opacity-80"
                  >
                    🚫 BATCH FULL
                  </button>
                ) : (
                  <button
                    onClick={onOpenRegister}
                    className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-4 px-6 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-[1.02] flex items-center justify-between group cursor-pointer"
                  >
                    <span className="tracking-wide tabular-nums">CLAIM SEAT NOW @ ₹{price}</span>
                    <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </button>
                )}

                <p className="text-[#A2B3AA] text-xs mt-4 font-medium tabular-nums">
                  Instant Zoom Link &amp; Implementation Kit Access
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
