import React from 'react';
import { Building2, Sparkles, CheckCircle2 } from 'lucide-react';

const CLIENTS = [
  {
    name: "Honda",
    tag: "Automotive",
    initial: "H",
  },
  {
    name: "Suzuki",
    tag: "Automotive",
    initial: "S",
  },
  {
    name: "Lotus Herbals",
    tag: "Personal Care",
    initial: "LH",
  },
  {
    name: "Meena Bazar",
    tag: "Ethnic Fashion",
    initial: "MB",
  },
  {
    name: "Rajmandir",
    tag: "Hypermarkets",
    initial: "RM",
  },
  {
    name: "Tejoo Sarees",
    tag: "Textile Retail",
    initial: "TS",
  },
  {
    name: "Bikano",
    tag: "Packaged Foods",
    initial: "BK",
  },
  {
    name: "Anmol Biscuits",
    tag: "FMCG Goods",
    initial: "AB",
  },
  {
    name: "Action Tesa",
    tag: "Interior Infra",
    initial: "AT",
  },
  {
    name: "Okaya Power",
    tag: "Batteries & EV",
    initial: "OK",
  },
  {
    name: "Aludecor",
    tag: "Architecture",
    initial: "AD",
  },
  {
    name: "Advance Laminates",
    tag: "Plywood Infra",
    initial: "AL",
  },
  {
    name: "Monto Motors",
    tag: "Automotive",
    initial: "MM",
  },
  {
    name: "Bika Group",
    tag: "Manufacturing",
    initial: "BG",
  },
  {
    name: "K.R. Mangalam",
    tag: "Education",
    initial: "KR",
  },
];

const ROW_1 = [...CLIENTS, ...CLIENTS];
const ROW_2 = [...CLIENTS.slice().reverse(), ...CLIENTS.slice().reverse()];

export default function ClientShowcase() {
  return (
    <section className="bg-[#EDEBE4] py-16 px-0 overflow-hidden border-t border-b border-[#E2DECF] font-sans">
      
      {/* Section Header */}
      <div className="text-center mb-10 px-4">
        <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#E9AD29]" />
          Trusted By The Best
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-[#1E3A2F] tracking-tight">
          Our <span className="text-[#E9AD29]">Clients</span>
        </h2>
        <p className="text-[#4E5652] text-sm sm:text-base font-medium mt-2 max-w-xl mx-auto">
          Trusted Across Scaled Indian Business Enterprises &amp; Fast-Growing MSMEs
        </p>
      </div>

      {/* Row 1: Leftward scrolling Marquee */}
      <div className="relative w-full overflow-hidden mb-4">
        <div
          className="flex gap-4 sm:gap-6 items-center"
          style={{
            animation: "marquee-left 32s linear infinite",
            width: "max-content",
          }}
        >
          {ROW_1.map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="bg-[#1E3A2F] border border-[#2D5645] hover:border-[#E9AD29] rounded-2xl px-5 py-3.5 flex items-center gap-3.5 flex-shrink-0 shadow-lg text-white transition-all cursor-default group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#244537] flex items-center justify-center font-black text-xs text-[#E9AD29] shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                {item.initial}
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-sm sm:text-base tracking-wide whitespace-nowrap leading-tight">
                  {item.name}
                </span>
                <span className="text-[10px] text-[#A2B3AA] font-bold uppercase tracking-wider mt-0.5">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Rightward scrolling Marquee */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-4 sm:gap-6 items-center"
          style={{
            animation: "marquee-right 34s linear infinite",
            width: "max-content",
          }}
        >
          {ROW_2.map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="bg-[#152720] border border-[#2D5645] hover:border-[#E9AD29] rounded-2xl px-5 py-3.5 flex items-center gap-3.5 flex-shrink-0 shadow-lg text-white transition-all cursor-default group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1E3A2F] border border-[#2D5645] flex items-center justify-center font-black text-xs text-[#E9AD29] shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                {item.initial}
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-sm sm:text-base tracking-wide whitespace-nowrap leading-tight">
                  {item.name}
                </span>
                <span className="text-[10px] text-[#A2B3AA] font-bold uppercase tracking-wider mt-0.5">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
