import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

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
    <section className="bg-[#0B0F19] py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Is This Masterclass <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">Truly Built For You?</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#00F0FF] to-[#FF5E36] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8 mb-8">
          {CRITERIA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#131D30] border border-slate-700/80 rounded-xl p-4 flex items-start gap-3 hover:border-cyan-400/50 transition-colors shadow-md"
            >
              <CheckCircle2 className="text-emerald-400 w-5 h-5 mt-0.5 shrink-0" />
              <p className="text-gray-300 text-sm leading-snug">
                {item.prefix}
                <span className="font-bold text-white">{item.bold}</span>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-900 border border-cyan-500/30 rounded-xl p-5 mb-6 text-center shadow-lg">
          <p className="text-white font-semibold text-base">
            If you resonated with{" "}
            <span className="text-cyan-400 font-extrabold">YES</span> to even a SINGLE
            challenge — this live session at just ₹{price} will permanently change how you operate.
          </p>
        </div>

        <div className="text-center">
          <button
            onClick={onOpenRegister}
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-orange-950/50 hover:shadow-[0_0_25px_rgba(255,77,45,0.45)] hover:scale-105"
          >
            RESERVE ACCESS @ ₹{price} ONLY
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-cyan-400 text-xs mt-2 font-semibold">
            ⚡ ₹{price} Inc. GST · 100% Actionable Masterclass
          </p>
        </div>

      </div>
    </section>
  );
}
