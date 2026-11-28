import React from 'react';
import { ArrowRight } from 'lucide-react';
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
    <section className="bg-[#0F172A] py-16 px-4 border-t border-slate-800/80">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Learn From <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">Rohit Singh</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Pioneer of Autonomous MSME Architecture &amp; Auto Pilot Business AI
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Mentor Photo */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00F0FF]/30 to-[#6366F1]/30 rounded-3xl blur-xl opacity-40" />
              <img
                src={DEFAULT_SETTINGS.aibb_mentor_photo}
                alt="Rohit Singh"
                width="256"
                height="320"
                loading="lazy"
                decoding="async"
                className="relative w-64 h-80 rounded-2xl object-cover object-top shadow-2xl border border-slate-700/80"
              />
            </div>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] font-extrabold text-2xl mt-4 text-center md:text-left">
              Rohit Singh
            </p>
            <p className="text-cyan-400 text-xs font-semibold text-center md:text-left">
              Founder &amp; Chief Architect, Auto Pilot Business AI
            </p>
          </div>

          {/* Bio pillars */}
          <div className="flex-1 space-y-6">
            
            {/* The Business Empire */}
            <div className="bg-[#131D30] border border-slate-700/80 rounded-xl p-5 shadow-lg">
              <h3 className="text-cyan-300 font-bold text-lg mb-3">
                The Business Empire:
              </h3>
              <div className="space-y-2">
                {STATS.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-[#FF5E36] font-bold text-sm w-16 shrink-0">
                      {item.label}:
                    </span>
                    <span className="text-gray-300 text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Dark Period */}
            <div className="bg-[#101726] border-l-4 border-[#FF5E36] pl-4 py-3 rounded-r-xl shadow-md">
              <h3 className="text-white font-bold mb-2">The Dark Period:</h3>
              <p className="text-gray-400 text-sm">
                Before discovering autonomous systems, Rohit lost ₹9+ crore, came dangerously close to bankruptcy, and worked himself into chronic health stress and insulin dependency. He deeply understands the exhaustion of being trapped.
              </p>
            </div>

            {/* The Turning Point */}
            <div className="bg-[#101726] border-l-4 border-cyan-400 pl-4 py-3 rounded-r-xl shadow-md">
              <h3 className="text-cyan-300 font-bold mb-2">The Turning Point:</h3>
              <p className="text-gray-300 text-sm">
                He realized that <strong>AI + Robust Systems = Total Freedom</strong>. Beyond textbook theory, he systematized all 8 of his enterprises on AutoPilot. Now he trains 50,000+ Indian founders to reclaim their time and scale fearlessly.
              </p>
            </div>

            {/* Register CTA */}
            <div className="text-center md:text-left">
              <button
                onClick={onOpenRegister}
                className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-orange-950/50 hover:shadow-[0_0_25px_rgba(255,77,45,0.45)] hover:scale-105"
              >
                REGISTER @ ₹{price} — LEARN FROM ROHIT{" "}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
