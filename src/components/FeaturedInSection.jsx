import React from 'react';

const PLATFORMS = [
  {
    name: "Rotary International",
    tag: "Leadership Council",
    badge: "ROTARY",
    renderIcon: () => (
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="1.4" fill="#E9AD29" />
      </svg>
    ),
  },
  {
    name: "BNI Global",
    tag: "Executive Network",
    badge: "BNI",
    renderIcon: () => (
      <span className="font-display font-extrabold text-sm tracking-tight px-2 py-0.5 rounded bg-[#1E3A2F] text-[#E9AD29]">
        BNI
      </span>
    ),
  },
  {
    name: "TEDx",
    tag: "Keynote Speaker",
    badge: "TEDx",
    renderIcon: () => (
      <span className="font-display font-extrabold text-base tracking-tighter text-[#1E3A2F]">
        TED<sup className="text-[#D49312] font-bold text-xs">x</sup>
      </span>
    ),
  },
  {
    name: "Entrepreneurs' Organization",
    tag: "EO Punjab & Delhi",
    badge: "EO",
    renderIcon: () => (
      <span className="w-7 h-7 rounded-full border-2 border-[#1E3A2F] flex items-center justify-center font-display font-extrabold text-[11px] text-[#1E3A2F]">
        EO
      </span>
    ),
  },
  {
    name: "JITO International",
    tag: "Trade Summit",
    badge: "JITO",
    renderIcon: () => (
      <span className="font-display font-extrabold text-xs tracking-[0.18em] px-2 py-0.5 rounded border border-[#1E3A2F]/40 text-[#1E3A2F]">
        JITO
      </span>
    ),
  },
  {
    name: "ZEE NEWS",
    tag: "National Broadcast",
    badge: "ZEE",
    renderIcon: () => (
      <span className="w-7 h-7 rounded-full bg-[#1E3A2F] text-[#E9AD29] flex items-center justify-center font-display font-extrabold text-[10px] tracking-tighter">
        ZEE
      </span>
    ),
  },
];

const REPEATED_PLATFORMS = [...PLATFORMS, ...PLATFORMS, ...PLATFORMS];

export default function FeaturedInSection() {
  return (
    <section className="bg-[#F7F5EF] py-8 border-t border-b border-[#E2DECF] overflow-hidden marquee-hover-pause">
      <p className="text-center text-[#1E3A2F]/80 text-[11px] font-bold uppercase tracking-[0.2em] mb-5 px-4">
        Prominently Featured Across National Platforms
      </p>

      <div className="relative w-full overflow-hidden">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F7F5EF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F7F5EF] to-transparent z-10" />

        <div
          className="flex gap-6 sm:gap-10 items-center marquee-track"
          style={{
            animation: "marquee-featured 34s linear infinite",
            width: "max-content",
          }}
        >
          {REPEATED_PLATFORMS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#EDEBE4]/70 border border-[#E2DECF] text-[#1E3A2F] hover:border-[#E9AD29] hover:bg-white transition-all duration-300 shrink-0 shadow-xs"
            >
              {item.renderIcon()}
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xs sm:text-sm text-[#1E3A2F] whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#626B66] mt-0.5 whitespace-nowrap">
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
