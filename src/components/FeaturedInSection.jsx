import React from 'react';
import { Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

const REPEATED_CAPABILITIES = [
  ...EVENT_DATA.capabilitiesTicker,
  ...EVENT_DATA.capabilitiesTicker,
  ...EVENT_DATA.capabilitiesTicker,
];

export default function FeaturedInSection() {
  return (
    <section className="bg-[#F7F5EF] py-7 border-t border-b border-[#E2DECF] overflow-hidden marquee-hover-pause">
      <div className="section-shell">
        <p className="text-center text-[#1E3A2F]/80 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
          Core Workflows You Build &amp; Automate In 3.5 Hours
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#F7F5EF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#F7F5EF] to-transparent z-10" />

        <div
          className="flex gap-5 sm:gap-7 items-center marquee-track"
          style={{
            animation: "marquee-featured 34s linear infinite",
            width: "max-content",
          }}
        >
          {REPEATED_CAPABILITIES.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#EDEBE4]/80 border border-[#E2DECF] text-[#1E3A2F] hover:border-[#E9AD29] hover:bg-white transition-all duration-300 shrink-0"
            >
              <span className="w-7 h-7 rounded-xl bg-[#1E3A2F] text-[#E9AD29] flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xs sm:text-sm text-[#1E3A2F] whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[10px] font-semibold text-[#626B66] mt-0.5 whitespace-nowrap">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-featured {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </section>
  );
}
