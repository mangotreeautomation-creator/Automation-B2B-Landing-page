import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ProblemSolutionSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#1E3A2F] py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <span className="bg-[#152720] border border-[#2D5645] text-[#F7F5EF] text-xs font-bold px-4 py-1.5 rounded-full mb-4 inline-flex items-center gap-2 shadow-sm">
            Demonstrated Live In Session
            <span className="bg-[#E9AD29] text-[#152720] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1.5 text-[10px] tracking-wider uppercase">
              LIVE BLUEPRINTS
            </span>
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-4 leading-tight">
            Are These 6 Critical Traps{" "}
            <br className="hidden sm:inline" />
            <span className="text-[#E9AD29]">
              Paralyzing Business Growth?
            </span>
          </h2>

          <div className="w-16 h-1.5 bg-[#E9AD29] mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {EVENT_DATA.problemsAndSolutions.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#152720] border border-[#2D5645] rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#E9AD29] hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.problemTitle}
                  width="400"
                  height="176"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#1E3A2F]/90 border border-[#2D5645] text-[#E9AD29] text-[11px] font-black px-3 py-1 rounded-full backdrop-blur-md">
                  Trap #{item.number}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-white font-extrabold text-lg mb-2 leading-snug">
                  {item.problemTitle}
                </h3>
                <p className="text-[#A2B3AA] text-xs mb-5 leading-relaxed">
                  {item.problemDesc}
                </p>
                <div className="mt-auto pt-4 border-t border-[#244537]">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-[10px] font-black tracking-widest text-[#E9AD29] uppercase">
                      ⚡ AUTOPILOT AI SOLUTION
                    </span>
                  </div>
                  <h4 className="text-white font-bold text-xs mb-1">
                    {item.solutionTitle}
                  </h4>
                  <p className="text-[#C5D3CC] text-xs leading-relaxed">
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
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-base sm:text-lg py-4 px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-105 group cursor-pointer"
          >
            <span className="tracking-wide">CLAIM SEAT @ ₹{price} ONLY</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#A2B3AA] text-xs mt-3">
            <span className="line-through text-gray-400">₹999</span> → ₹{price} Inc. GST · 100% Value Guarantee
          </p>
        </div>

      </div>
    </section>
  );
}
