import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ProblemSolutionSection({ onOpenRegister }) {
  return (
    <section className="relative bg-[#1E3A2F] bg-pine-grid py-16 sm:py-24 text-white">
      <div className="section-shell">
        
        {/* Clean Airy Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-[#E9AD29] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] mb-3">
            Before vs. After · Demonstrated Live
          </p>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] mb-4">
            How To Use AI To Solve Business Problems{" "}
            <span className="text-[#E9AD29]">Keeping You Trapped</span>
          </h2>

          <p className="text-[#B7C7BF] text-sm sm:text-base leading-relaxed">
            See the real shift from daily founder stress (<strong className="text-white font-semibold">Before</strong>) to calm, automated team execution (<strong className="text-[#E9AD29] font-semibold">After</strong>).
          </p>
        </div>

        {/* 6 Before vs After Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {EVENT_DATA.problemsAndSolutions.map((item, idx) => (
            <article
              key={idx}
              className="bg-[#152720] border border-[#2D5645] rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#E9AD29] hover:shadow-2xl hover:-translate-y-1 group"
            >
              {/* Split Before vs After Visual Frame */}
              <div className="relative h-44 sm:h-48 grid grid-cols-2 bg-[#0E1A15] overflow-hidden">
                {/* Left: Stressed / Before */}
                <div className="relative h-full overflow-hidden border-r border-[#E9AD29]/50">
                  <img
                    src={item.beforeImage}
                    alt={`Before: ${item.problemTitle}`}
                    decoding="async"
                    className="w-full h-full object-cover brightness-90 saturate-75 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152720]/85 via-transparent to-black/25" />
                  <span className="absolute top-2.5 left-2.5 bg-[#152720]/90 text-rose-300 border border-rose-400/30 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full backdrop-blur-sm">
                    Before
                  </span>
                </div>

                {/* Right: Calm / After */}
                <div className="relative h-full overflow-hidden">
                  <img
                    src={item.afterImage}
                    alt={`After: ${item.solutionTitle}`}
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152720]/85 via-transparent to-black/20" />
                  <span className="absolute top-2.5 right-2.5 bg-[#E9AD29] text-[#152720] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow">
                    After · AI
                  </span>
                </div>

                {/* Number pill at bottom */}
                <div className="absolute bottom-2.5 left-3 font-mono bg-[#152720]/95 border border-[#2D5645] text-[#E9AD29] text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                  #{item.number}
                </div>
              </div>

              {/* Clean Text Content */}
              <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between space-y-5">
                <div>
                  <h3 className="font-display text-white font-bold text-base sm:text-lg leading-snug mb-2">
                    {item.problemTitle}
                  </h3>
                  <p className="text-[#A2B3AA] text-xs sm:text-sm leading-relaxed">
                    {item.problemDesc}
                  </p>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-[#244537]">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#E9AD29] flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AutoPilot AI Solution</span>
                  </p>
                  <h4 className="font-display text-white font-semibold text-sm sm:text-base mb-1.5">
                    {item.solutionTitle}
                  </h4>
                  <p className="text-[#C8D6CF] text-xs sm:text-sm leading-relaxed">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean CTA */}
        <div className="text-center flex flex-col items-center">
          <button
            onClick={() => onOpenRegister('problems_cta')}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-lg py-3.5 sm:py-4 px-6 sm:px-8 rounded-full flex items-center justify-between gap-3 sm:gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
          >
            <span className="tracking-wide">CLAIM FREE LIVE PASS</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#A2B3AA] text-xs mt-3.5 font-medium tabular-nums">
            <span className="line-through text-gray-400">₹{EVENT_DATA.originalPrice}</span>{" "}
            <span className="text-[#E9AD29] font-bold">FREE</span> · Limited Batch Seats
          </p>
        </div>

      </div>
    </section>
  );
}
