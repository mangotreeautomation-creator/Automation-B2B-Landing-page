import React from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ProblemSolutionSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="relative bg-[#1E3A2F] bg-pine-grid py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#152720] border border-[#2D5645] text-[#F7F5EF] text-xs font-semibold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <span>Demonstrated Live In Session</span>
            <span className="bg-[#E9AD29] text-[#152720] font-extrabold px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase">
              LIVE BLUEPRINTS
            </span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3 leading-[1.15]">
            Are These 6 Critical Traps{" "}
            <br className="hidden sm:inline" />
            <span className="text-[#E9AD29]">
              Paralyzing Business Growth?
            </span>
          </h2>

          <div className="w-16 h-1.5 bg-[#E9AD29] mx-auto mt-5 rounded-full" />
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {EVENT_DATA.problemsAndSolutions.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#152720] border border-[#2D5645] rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#E9AD29]/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)] hover:-translate-y-1 group"
            >
              <div className="relative h-44 overflow-hidden bg-[#0E1A15]">
                <img
                  src={item.image}
                  alt={item.problemTitle}
                  width="400"
                  height="176"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Scrim ensures Trap badge & bottom border blend smoothly */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#152720] via-[#152720]/20 to-black/25" />
                <div className="absolute bottom-3 left-4 font-mono bg-[#152720]/90 border border-[#E9AD29]/40 text-[#E9AD29] text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-md shadow">
                  Trap #{item.number}
                </div>
              </div>

              <div className="p-6 pt-3 flex flex-col flex-1">
                <h3 className="font-display text-white font-bold text-lg mb-2 leading-snug">
                  {item.problemTitle}
                </h3>
                <p className="text-[#A2B3AA] text-[13px] mb-5 leading-relaxed">
                  {item.problemDesc}
                </p>

                <div className="mt-auto bg-[#1B3329] border border-[#2D5645]/90 rounded-2xl p-4">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#E9AD29] shrink-0" />
                    <span className="text-[10px] font-extrabold tracking-[0.12em] text-[#E9AD29] uppercase">
                      AUTOPILOT AI SOLUTION
                    </span>
                  </div>
                  <h4 className="font-display text-white font-bold text-[13px] mb-1 leading-snug">
                    {item.solutionTitle}
                  </h4>
                  <p className="text-[#C8D6CF] text-xs leading-relaxed">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Signature Pill Registration Button */}
        <div className="text-center flex flex-col items-center">
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-3.5 px-7 sm:px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.03] group cursor-pointer"
          >
            <span className="tracking-wide tabular-nums">CLAIM SEAT @ ₹{price} ONLY</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#A2B3AA] text-xs mt-3 font-medium tabular-nums">
            <span className="line-through text-gray-400">₹999</span> → <span className="text-white font-bold">₹{price}</span> Inc. GST · 100% Value Guarantee
          </p>
        </div>

      </div>
    </section>
  );
}
