import React from 'react';
import { EVENT_DATA } from '../data/eventData';

export default function QuotesSection() {
  return (
    <section className="bg-[#152720] py-24 border-t border-b border-[#244537] text-white">
      <div className="section-shell">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[#E9AD29] font-semibold uppercase tracking-[0.18em] text-xs mb-3">
            Global Industry Perspective
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
            Why Global Tech Leaders Agree{" "}
            <span className="text-[#E9AD29]">AI Is Non-Negotiable</span>
          </h2>
          <p className="text-[#A2B3AA] text-base leading-relaxed">
            AI is no longer an optional experiment — it is quickly separating scalable businesses from overwhelmed ones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENT_DATA.industryQuotes.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-[#1E3A2F] border border-[#2D5645] rounded-3xl flex flex-col justify-between items-center text-center shadow-lg p-8 transition-all duration-300 hover:border-[#E9AD29]"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#152720] border border-[#E9AD29]/50 flex items-center justify-center font-display font-bold text-lg text-[#E9AD29] mb-5 shadow-inner">
                {item.initials}
              </div>

              <div className="flex flex-col flex-1 justify-between w-full">
                <p className="font-display text-white text-base sm:text-lg font-medium leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="border-t border-[#2D5645] pt-4">
                  <p className="font-display font-bold text-white text-sm">{item.name}</p>
                  <p className="text-[#E9AD29] text-xs mt-1 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#D8E2DC] text-base sm:text-lg font-medium max-w-3xl mx-auto">
            The decisive question for 2026:{" "}
            <span className="text-[#E9AD29] font-semibold">
              Will your business run on structured systems, or stay dependent on constant manual firefighting?
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
