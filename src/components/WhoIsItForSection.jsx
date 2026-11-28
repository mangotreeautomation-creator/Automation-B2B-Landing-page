import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const CRITERIA = [
  {
    bold: "60–80",
    text: " hours a week but business growth has plateaued",
    prefix: "You're working ",
  },
  {
    bold: "50+ phone calls",
    text: " and operational emergencies",
    prefix: "You can't take a vacation without ",
  },
  {
    bold: "solve problems",
    text: " and make everyday trivial decisions",
    prefix: "Your team constantly needs you to ",
  },
  {
    bold: "quality drops",
    text: " or operational costs explode",
    prefix: "You've tried hiring senior managers but ",
  },
  {
    bold: "constant firefighting",
    text: " and want complete business freedom",
    prefix: "You're tired of ",
  },
  {
    bold: "practical AI",
    text: " without code or technical complexity",
    prefix: "You want to implement ",
  },
];

export default function WhoIsItForSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#070b14] to-[#0a0f1d] py-16 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        <div className="text-center mb-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            This <span className="text-[#f5d07a]">Auto Pilot Masterclass</span> Is For You If
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8 mb-8">
          {CRITERIA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0f172a]/90 border border-white/10 rounded-2xl p-4 flex items-start gap-3 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 backdrop-blur-md"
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

        <div className="text-center">
          <button
            onClick={onOpenRegister}
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#c0392b] text-white font-extrabold text-base px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(231,76,60,0.4)] hover:shadow-red-600/60 hover:scale-105"
          >
            CLAIM YOUR SEAT @ ₹{price}{" "}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
