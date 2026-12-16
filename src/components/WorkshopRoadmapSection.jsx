import React from 'react';
import { Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function WorkshopRoadmapSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? EVENT_DATA.price;

  return (
    <section className="bg-[#152720] py-20 border-t border-b border-[#244537] text-white">
      <div className="section-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Showcase Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-4">
              <Clock className="w-3.5 h-3.5" />
              <span>2.5-Hour Live Execution Plan</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-black text-white leading-[1.15] mb-4">
              What You Actually Build{" "}
              <span className="text-[#E9AD29]">Inside The Workshop</span>
            </h2>

            <p className="text-[#A2B3AA] text-sm sm:text-base leading-relaxed mb-6">
              Zero death-by-PowerPoint. Every hour focuses on installing one live operational workflow tailored for Indian MSMEs.
            </p>

            {/* Custom Generated Laptop Blueprint Visual */}
            <div className="relative rounded-3xl overflow-hidden border border-[#2D5645] shadow-2xl bg-[#0E1A15] mb-6">
              <img
                src="/images/generated/workshop_blueprint.jpg"
                alt="Auto Pilot Business AI Live Workflow Dashboard"
                loading="lazy"
                decoding="async"
                className="w-full h-60 sm:h-64 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0E1A15] to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Live Screen-Share Walkthrough</span>
                <span className="font-mono text-[#E9AD29] font-bold">Zero Coding</span>
              </div>
            </div>

            <button
              onClick={onOpenRegister}
              className="w-full sm:w-auto bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-sm sm:text-base py-3.5 px-7 rounded-full inline-flex items-center justify-center gap-3 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
            >
              <span className="tabular-nums">JOIN LIVE SESSION @ ₹{price}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </button>
          </div>

          {/* Right Hour-by-Hour Timeline Cards */}
          <div className="lg:col-span-7 space-y-5">
            {EVENT_DATA.workshopRoadmap.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#1E3A2F] border border-[#2D5645] hover:border-[#E9AD29]/80 rounded-3xl p-6 sm:p-7 shadow-xl transition-all duration-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-xs font-bold bg-[#152720] border border-[#E9AD29]/40 text-[#E9AD29] px-3 py-1 rounded-full">
                    {step.phase}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-[#B7C7BF] text-sm leading-relaxed mb-4">
                  {step.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-[#2D5645]">
                  {step.deliverables.map((deliv, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-[#E2ECE6] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#E9AD29] shrink-0 mt-0.5" />
                      <span className="leading-snug">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
