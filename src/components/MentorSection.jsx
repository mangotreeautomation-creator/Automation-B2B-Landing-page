import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <section className="bg-[#1E3A2F] py-20 px-4 sm:px-6 lg:px-8 border-t border-[#2D5645] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Learn From <span className="text-[#E9AD29]">Rohit Singh</span>
          </h2>
          <p className="text-[#A2B3AA] text-base mt-2">
            Pioneer of Autonomous MSME Architecture &amp; Auto Pilot Business AI
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Mentor Photo */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start mx-auto md:mx-0">
            <div className="relative group">
              <div className="absolute -inset-1 bg-[#E9AD29]/30 rounded-3xl blur-xl opacity-50" />
              <img
                src={DEFAULT_SETTINGS.aibb_mentor_photo}
                alt="Rohit Singh"
                width="280"
                height="350"
                loading="lazy"
                decoding="async"
                className="relative w-72 h-96 rounded-3xl object-cover object-top shadow-2xl border-2 border-[#E9AD29]"
              />
            </div>
            <p className="text-white font-extrabold text-3xl mt-4 text-center md:text-left">
              Rohit Singh
            </p>
            <p className="text-[#E9AD29] text-xs font-bold uppercase tracking-wider text-center md:text-left">
              Founder &amp; Chief Architect, Auto Pilot Business AI
            </p>
          </div>

          {/* Bio pillars */}
          <div className="flex-1 space-y-6">
            
            {/* The Business Empire */}
            <div className="bg-[#152720] border border-[#2D5645] rounded-3xl p-6 shadow-xl">
              <h3 className="text-[#E9AD29] font-extrabold text-xl mb-4">
                The Business Empire:
              </h3>
              <div className="space-y-3">
                {STATS.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-[#E9AD29] font-bold text-sm w-20 shrink-0">
                      {item.label}:
                    </span>
                    <span className="text-[#D8E2DC] text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Dark Period */}
            <div className="bg-[#152720] border-l-4 border-[#E9AD29] p-5 rounded-r-3xl shadow-md">
              <h3 className="text-white font-bold text-base mb-1.5">The Dark Period:</h3>
              <p className="text-[#A2B3AA] text-sm leading-relaxed">
                Before discovering autonomous systems, Rohit lost ₹9+ crore, came dangerously close to bankruptcy, and worked himself into chronic health stress and insulin dependency. He deeply understands the exhaustion of being trapped.
              </p>
            </div>

            {/* The Turning Point */}
            <div className="bg-[#152720] border-l-4 border-[#75C49B] p-5 rounded-r-3xl shadow-md">
              <h3 className="text-white font-bold text-base mb-1.5">The Turning Point:</h3>
              <p className="text-[#D8E2DC] text-sm leading-relaxed">
                He realized that <strong>AI + Robust Systems = Total Freedom</strong>. Beyond textbook theory, he systematized all 8 of his enterprises on AutoPilot. Now he trains 50,000+ Indian founders to reclaim their time and scale fearlessly.
              </p>
            </div>

            {/* Register CTA */}
            <div className="text-center md:text-left pt-2">
              <button
                onClick={onOpenRegister}
                className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-base sm:text-lg py-4 px-8 rounded-full inline-flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-105 group cursor-pointer"
              >
                <span>BOOK YOUR SEAT NOW @ ₹{price}</span>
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
