import React from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

const CRITERIA = [
  {
    bold: "60–80 hours",
    text: " weekly yet turnover has hit a stubborn plateau",
    prefix: "You're grinding ",
  },
  {
    bold: "50+ emergency calls",
    text: " from managers",
    prefix: "You cannot take a 7-day vacation without ",
  },
  {
    bold: "every routine decision",
    text: " instead of executing independently",
    prefix: "Your team escalates ",
  },
  {
    bold: "quality degrades",
    text: " or payroll overhead explodes",
    prefix: "You've attempted to scale but ",
  },
  {
    bold: "constant operational firefighting",
    text: " inside your own company",
    prefix: "You are exhausted by ",
  },
  {
    bold: "deploy AutoPilot AI",
    text: " tailored for Indian enterprises (no coding needed)",
    prefix: "You want to ",
  },
];

export default function WhoIsItForSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#F7F5EF] border-t border-[#E2DECF] py-20 px-4 sm:px-6 lg:px-8 text-[#1A1918]">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#1E3A2F] leading-tight">
            Is This Masterclass{" "}
            <span className="text-[#D49312] sm:text-[#E9AD29]">Truly Built For You?</span>
          </h2>
          <div className="w-16 h-1.5 bg-[#E9AD29] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 my-10">
          {CRITERIA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl p-5 flex items-start gap-3.5 shadow-lg hover:border-[#E9AD29] hover:-translate-y-0.5 transition-all text-white"
            >
              <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="text-[#E9AD29] w-5 h-5" />
              </div>
              <p className="text-[#D8E2DC] text-[13px] sm:text-sm leading-relaxed">
                {item.prefix}
                <span className="font-bold text-white">{item.bold}</span>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#152720] to-[#1E3A2F] border border-[#E9AD29]/40 rounded-3xl p-6 mb-10 text-center shadow-xl max-w-3xl mx-auto">
          <p className="font-display text-white font-bold text-base sm:text-lg leading-relaxed">
            If you resonated with <span className="text-[#E9AD29] font-extrabold">YES</span> to even a SINGLE challenge — this live session at just{" "}
            <span className="font-mono text-[#E9AD29] font-extrabold tabular-nums">₹{price}</span> will permanently change how you operate.
          </p>
        </div>

        <div className="text-center flex flex-col items-center">
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-3.5 px-7 sm:px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.03] group cursor-pointer"
          >
            <span className="tracking-wide tabular-nums">RESERVE ACCESS @ ₹{price} ONLY</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#4E5652] text-xs mt-3 font-semibold tabular-nums">
            ⚡ ₹{price} Inc. GST · 100% Actionable Masterclass
          </p>
        </div>

      </div>
    </section>
  );
}
