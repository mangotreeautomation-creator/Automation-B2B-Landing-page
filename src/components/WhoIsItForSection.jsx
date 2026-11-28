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
    <section className="bg-[#EDEBE4] py-20 px-4 sm:px-6 lg:px-8 text-[#1A1918]">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A2F]">
            Is This Masterclass{" "}
            <span className="text-[#E9AD29]">Truly Built For You?</span>
          </h2>
          <div className="w-16 h-1.5 bg-[#E9AD29] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-10">
          {CRITERIA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl p-5 flex items-start gap-3.5 shadow-xl hover:border-[#E9AD29] transition-all text-white"
            >
              <CheckCircle2 className="text-[#E9AD29] w-6 h-6 mt-0.5 shrink-0" />
              <p className="text-[#D8E2DC] text-sm leading-snug">
                {item.prefix}
                <span className="font-extrabold text-white">{item.bold}</span>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#152720] border border-[#2D5645] rounded-3xl p-6 mb-10 text-center shadow-xl max-w-3xl mx-auto">
          <p className="text-white font-bold text-base sm:text-lg">
            If you resonated with <span className="text-[#E9AD29] font-black">YES</span> to even a SINGLE challenge — this live session at just ₹{price} will permanently change how you operate.
          </p>
        </div>

        <div className="text-center flex flex-col items-center">
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-base sm:text-lg py-4 px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-105 group cursor-pointer"
          >
            <span className="tracking-wide">RESERVE ACCESS @ ₹{price} ONLY</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#4E5652] text-xs mt-3 font-semibold">
            ⚡ ₹{price} Inc. GST · 100% Actionable Masterclass
          </p>
        </div>

      </div>
    </section>
  );
}
