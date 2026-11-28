import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ProblemSolutionSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#0B0F19] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 border border-cyan-400/40 text-cyan-300 text-sm font-bold px-5 py-1.5 rounded-full mb-4 inline-flex items-center gap-2">
            Demonstrated Live In Session{" "}
            <span className="bg-gradient-to-r from-[#FF5E36] to-[#E02600] text-white font-extrabold px-3 py-0.5 rounded-full flex items-center gap-1.5 text-xs">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse inline-block" />
              LIVE BLUEPRINTS
            </span>
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 leading-tight">
            Are These 6 Critical Traps{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
              Paralyzing Business Growth?
            </span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#00F0FF] to-[#FF5E36] mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {EVENT_DATA.problemsAndSolutions.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#131D30] border border-slate-700/80 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(56,189,248,0.25)] hover:-translate-y-1"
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
                <div className="absolute bottom-3 left-3 bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">
                  Critical Trap #{item.number}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-extrabold text-base mb-2 leading-snug">
                  {item.problemTitle}
                </h3>
                <p className="text-gray-400 text-xs mb-4 leading-relaxed">
                  {item.problemDesc}
                </p>
                <div className="mt-auto pt-3 border-t border-slate-700/80">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-[10px] font-extrabold tracking-widest bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-transparent bg-clip-text uppercase">
                      ⚡ AUTOPILOT AI SOLUTION
                    </span>
                  </div>
                  <h4 className="text-cyan-300 font-bold text-xs mb-1">
                    {item.solutionTitle}
                  </h4>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Registration button */}
        <div className="text-center">
          <button
            onClick={onOpenRegister}
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-orange-950/50 hover:shadow-[0_0_25px_rgba(255,77,45,0.45)] hover:scale-105"
          >
            CLAIM SEAT @ ₹{price} ONLY
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-gray-400 text-xs mt-2">
            <span className="line-through text-gray-500">₹999</span> → ₹{price} Inc. GST · Limited seats available.
          </p>
        </div>

      </div>
    </section>
  );
}
