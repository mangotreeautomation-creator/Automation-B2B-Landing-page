import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const CRITERIA = [
  {
    bold: "60–80",
    text: " hours a week but growth has stopped",
    prefix: "You're working ",
  },
  {
    bold: "50 phone calls",
    text: "",
    prefix: "You can't take a vacation without ",
  },
  {
    bold: "solve problems",
    text: "",
    prefix: "Your team constantly needs you to ",
  },
  {
    bold: "quality drops",
    text: " or costs explode",
    prefix: "You've tried to scale but ",
  },
  {
    bold: "firefighting",
    text: " in your own business",
    prefix: "You're tired of ",
  },
  {
    bold: "use AI",
    text: " but don't know where to start (no coding needed)",
    prefix: "You want to ",
  },
];

export default function WhoIsItForSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#111111] py-14 px-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            This <span className="text-[#f39c12]">Masterclass</span> Is For You If
          </h2>
          <div className="w-12 h-1 bg-[#c0392b] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-8 mb-8">
          {CRITERIA.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] border border-gray-700 rounded-xl p-4 flex items-start gap-3 hover:border-gray-500 transition-colors"
            >
              <CheckCircle2 className="text-[#25d366] w-5 h-5 mt-0.5 shrink-0" />
              <p className="text-gray-200 text-sm leading-snug">
                {item.prefix}
                <span className="font-bold text-white">{item.bold}</span>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-[#c0392b]/20 to-[#f39c12]/10 border border-[#c0392b] rounded-xl p-5 mb-6 text-center">
          <p className="text-white font-semibold text-base">
            If you said{" "}
            <span className="text-[#f39c12] font-extrabold">YES</span> to even ONE
            of these — this masterclass at just ₹{price} is exactly what you need.
          </p>
        </div>

        <div className="text-center">
          <button
            onClick={onOpenRegister}
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#c0392b] to-[#e74c3c] text-white font-extrabold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-red-700/50 hover:scale-105"
          >
            REGISTER @ ₹{price} ONLY
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-[#f39c12] text-sm mt-2 font-semibold">
            ⚡ ₹{price} Inc. GST · Limited seats left!
          </p>
        </div>

      </div>
    </section>
  );
}
