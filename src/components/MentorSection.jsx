import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const STATS = [
  {
    label: "Built",
    value: "8 automated enterprises across exports, manufacturing, tech, and real estate",
  },
  {
    label: "Revenue",
    value: "₹1050+ Crore cumulative empire running completely on autonomous systems",
  },
  {
    label: "Global",
    value: "Direct supplier to Walmart, Costco, Carrefour, Tesco in 50+ countries",
  },
  { label: "Impact", value: "Providing direct livelihoods to 2,500+ Indian families" },
  { label: "Training", value: "50,000+ MSME business owners mentored across India" },
];

export default function MentorSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="relative bg-[#1E3A2F] bg-pine-grid py-20 border-t border-[#2D5645] text-white">
      <div className="section-shell">
        <div className="text-center mb-14">
          <p className="text-[#E9AD29] font-bold uppercase tracking-[0.18em] text-[11px] mb-2">
            Meet Your Mentor
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-black text-white">
            Learn From <span className="text-[#E9AD29]">Rohit Singh</span>
          </h2>
          <p className="text-[#A2B3AA] text-sm sm:text-base mt-2.5">
            Pioneer of Autonomous MSME Architecture &amp; Auto Pilot Business AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Mentor Photo */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative group w-full max-w-[320px]">
              <div className="absolute -inset-1.5 bg-[#E9AD29]/25 rounded-[28px] blur-xl opacity-60" />
              <img
                src={DEFAULT_SETTINGS.aibb_mentor_photo}
                alt="Rohit Singh"
                width="320"
                height="400"
                loading="lazy"
                decoding="async"
                className="relative w-full h-[380px] sm:h-[420px] rounded-3xl object-cover object-top shadow-2xl border-2 border-[#E9AD29]"
              />
            </div>
            <p className="font-display text-white font-black text-3xl mt-5 text-center lg:text-left">
              Rohit Singh
            </p>
            <p className="text-[#E9AD29] text-xs font-bold uppercase tracking-[0.12em] mt-1 text-center lg:text-left">
              Founder &amp; Chief Architect, Auto Pilot Business AI
            </p>
          </div>

          {/* Bio pillars */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* The Business Empire */}
            <div className="bg-[#152720] border border-[#2D5645] rounded-3xl p-6 sm:p-7 shadow-xl">
              <h3 className="font-display text-[#E9AD29] font-bold text-xl mb-4">
                The Business Empire
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3.5">
                {STATS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E9AD29] shrink-0 mt-1" />
                    <div className="text-sm leading-relaxed">
                      <span className="text-[#E9AD29] font-bold mr-1.5">
                        {item.label}:
                      </span>
                      <span className="text-[#D8E2DC]">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Side-by-side story cards on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* The Dark Period */}
              <div className="bg-[#152720] border border-[#2D5645] border-l-4 border-l-[#E9AD29] p-5 sm:p-6 rounded-2xl shadow-md">
                <h3 className="font-display text-white font-bold text-base mb-2">The Dark Period</h3>
                <p className="text-[#A2B3AA] text-sm leading-relaxed">
                  Before discovering autonomous systems, Rohit lost ₹9+ crore, came dangerously close to bankruptcy, and worked himself into chronic health stress and insulin dependency. He deeply understands the exhaustion of being trapped.
                </p>
              </div>

              {/* The Turning Point */}
              <div className="bg-[#152720] border border-[#2D5645] border-l-4 border-l-[#75C49B] p-5 sm:p-6 rounded-2xl shadow-md">
                <h3 className="font-display text-white font-bold text-base mb-2">The Turning Point</h3>
                <p className="text-[#D8E2DC] text-sm leading-relaxed">
                  He realized that <strong className="text-white">AI + Robust Systems = Total Freedom</strong>. Beyond textbook theory, he systematized all 8 of his enterprises on AutoPilot. Now he trains 50,000+ Indian founders to reclaim their time and scale fearlessly.
                </p>
              </div>
            </div>

            {/* Register CTA */}
            <div className="text-center lg:text-left pt-2">
              <button
                onClick={onOpenRegister}
                className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-3.5 px-7 sm:px-8 rounded-full inline-flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.03] group cursor-pointer"
              >
                <span className="tabular-nums">BOOK YOUR SEAT NOW @ ₹{price}</span>
                <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
