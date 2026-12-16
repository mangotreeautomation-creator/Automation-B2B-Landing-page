import React from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function WhoIsItForSection({ onOpenRegister }) {
  return (
    <section className="bg-[#F7F5EF] border-t border-b border-[#E2DECF] py-16 sm:py-24 text-[#1A1918]">
      <div className="section-shell">
        
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A2F] leading-tight">
            Is This Masterclass{" "}
            <span className="text-[#D49312] sm:text-[#E9AD29]">Built For You?</span>
          </h2>
          <p className="text-[#4E5652] text-sm sm:text-base mt-3 leading-relaxed">
            Built specifically for active MSME owners and team leaders ready to step out of repetitive coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {EVENT_DATA.whoCriteria.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl p-5 sm:p-7 flex items-start gap-3.5 sm:gap-4 shadow-md hover:border-[#E9AD29] transition-all text-white"
            >
              <CheckCircle2 className="text-[#E9AD29] w-5 h-5 shrink-0 mt-0.5 sm:mt-1" />
              <p className="text-[#D8E2DC] text-sm sm:text-[15px] leading-relaxed">
                {item.prefix}
                <span className="font-semibold text-white">{item.bold}</span>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#152720] border border-[#E9AD29]/40 rounded-3xl p-5 sm:p-7 mb-8 sm:mb-10 text-center shadow-lg max-w-4xl mx-auto">
          <p className="font-display text-white font-semibold text-sm sm:text-lg leading-relaxed">
            If you said <span className="text-[#E9AD29] font-bold">YES</span> to even one of these challenges — these 2.5{" "}
            <span className="text-[#E9AD29] font-bold">FREE</span> live hours will transform how your team operates.
          </p>
        </div>

        <div className="text-center flex flex-col items-center">
          <button
            onClick={() => onOpenRegister('who_is_it_for_cta')}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-lg py-3.5 sm:py-4 px-6 sm:px-8 rounded-full flex items-center justify-between gap-3 sm:gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
          >
            <span className="tracking-wide">RESERVE FREE ACCESS NOW</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#4E5652] text-xs mt-3.5 font-medium tabular-nums">
            <span className="line-through text-gray-400">₹{EVENT_DATA.originalPrice}</span>{" "}
            <span className="text-[#1E3A2F] font-bold">FREE</span> · Practical Live Workshop
          </p>
        </div>

      </div>
    </section>
  );
}
