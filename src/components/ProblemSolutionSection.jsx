import React from 'react';
import { ArrowUpRight, AlertCircle, Zap } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ProblemSolutionSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? EVENT_DATA.price;

  return (
    <section className="relative bg-[#1E3A2F] bg-pine-grid py-20 text-white">
      <div className="section-shell">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#152720] border border-[#2D5645] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-4 shadow-sm">
              <span>Operational Shift</span>
            </div>

            <h2 className="font-display text-3xl md:text-5xl font-black text-white leading-[1.12] max-w-2xl">
              Stop Being The Bottleneck In Your{" "}
              <span className="text-[#E9AD29]">Own Business</span>
            </h2>
          </div>

          <p className="text-[#A2B3AA] text-sm sm:text-base max-w-md leading-relaxed">
            Here are the 4 daily operational leaks we automate first inside every partner company — without adding payroll.
          </p>
        </div>

        {/* 2x2 Bento Problem -> Solution Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {EVENT_DATA.bottlenecksSolved.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#152720] border border-[#2D5645] hover:border-[#E9AD29]/80 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-bold bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] px-3 py-1 rounded-full">
                    BOTTLENECK #{item.code}
                  </span>
                  <AlertCircle className="w-4 h-4 text-amber-400/80 shrink-0" />
                </div>

                <h3 className="font-display text-white font-bold text-lg sm:text-xl leading-snug mb-4">
                  &ldquo;{item.problem}&rdquo;
                </h3>
              </div>

              <div className="bg-[#1B3329] border border-[#2D5645] rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <Zap className="w-4 h-4 text-[#E9AD29] shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E9AD29]">
                    AutoPilot Fix
                  </span>
                </div>
                <h4 className="font-display text-white font-bold text-base mb-1.5">
                  {item.solution}
                </h4>
                <p className="text-[#C8D6CF] text-xs sm:text-[13px] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="text-center flex flex-col items-center">
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-3.5 px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
          >
            <span className="tracking-wide tabular-nums">CLAIM YOUR LIVE SEAT @ ₹{price}</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#A2B3AA] text-xs mt-3 font-medium tabular-nums">
            <span className="line-through text-gray-400">₹{EVENT_DATA.originalPrice}</span> → <span className="text-white font-bold">₹{price}</span> Inc. GST · 100% Value Guarantee
          </p>
        </div>

      </div>
    </section>
  );
}
