import React from 'react';
import { ArrowRight, Award, Building2, TrendingUp, Users, Globe2, Briefcase } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const STATS = [
  {
    label: "Autonomous Empire",
    value: "8 businesses across tech, exports, real estate & manufacturing running self-operating systems",
    icon: Building2,
  },
  {
    label: "Total Scale",
    value: "Scaled to ₹1,050+ Crore empire from a humble single-product business",
    icon: TrendingUp,
  },
  {
    label: "Global Reach",
    value: "Tier-1 direct exporter to Walmart, Costco, Carrefour, Tesco in 50+ countries",
    icon: Globe2,
  },
  {
    label: "Social Impact",
    value: "Providing direct sustainable livelihood to over 2,500+ Indian families",
    icon: Briefcase,
  },
  {
    label: "Nationwide Mentorship",
    value: "50,000+ entrepreneurs & MSME founders trained in AI business transformation",
    icon: Users,
  },
];

export default function MentorSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#0b0f1d] to-[#070b14] py-16 px-4 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-10 right-0 w-[450px] h-[450px] bg-amber-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full mb-3 uppercase tracking-wider">
            Proven Proven Track Record
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Meet Your <span className="text-[#f5d07a]">Mentor</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2 max-w-xl mx-auto">
            Learn directly from someone who has built, scaled, and automated large-scale enterprises with zero owner dependency.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Mentor Photo Card */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start w-full md:w-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-sky-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-35 transition duration-500" />
              <img
                src={DEFAULT_SETTINGS.aibb_mentor_photo}
                alt="Rohit Singh"
                width="256"
                height="320"
                loading="lazy"
                decoding="async"
                className="relative w-64 h-80 rounded-2xl object-cover object-top shadow-2xl border border-white/15 bg-[#121929]"
              />
            </div>
            
            <p className="text-[#f5d07a] font-extrabold text-2xl mt-4 text-center md:text-left">
              Rohit Singh
            </p>
            <p className="text-gray-300 font-semibold text-sm text-center md:text-left">
              Founder &amp; Chief Architect, <span className="text-amber-400">Auto Pilot Business AI</span>
            </p>
            <p className="text-gray-400 text-xs text-center md:text-left mt-1">
              Serial Entrepreneur · MSME Automation Pioneer
            </p>
          </div>

          {/* Bio pillars */}
          <div className="flex-1 space-y-5">
            
            {/* The Business Empire */}
            <div className="bg-[#121929]/90 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md">
              <h3 className="text-amber-400 font-extrabold text-lg mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-amber-400" />
                The Business Empire &amp; Scale
              </h3>
              <div className="space-y-3">
                {STATS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <span className="font-bold text-white bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-xs shrink-0 mt-0.5">
                      {item.label}
                    </span>
                    <span className="text-gray-300 leading-snug">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Dark Period */}
            <div className="bg-[#121929]/80 border border-red-500/20 rounded-2xl p-6 shadow-xl">
              <h3 className="text-red-400 font-extrabold text-base mb-2">
                The Hard Truth: It Wasn't Always Like This
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Before discovering AI automation systems, Rohit nearly lost everything — facing massive operational chaos, high employee turnover, and working himself to severe health breakdowns. He knows firsthand how exhausting it feels to be a hostage to your own company.
              </p>
            </div>

            {/* The Turning Point */}
            <div className="bg-gradient-to-r from-amber-500/10 via-sky-500/10 to-transparent border border-amber-500/30 rounded-2xl p-6 shadow-xl">
              <h3 className="text-amber-300 font-extrabold text-base mb-2">
                The Breakthrough: The Auto Pilot Framework
              </h3>
              <p className="text-gray-200 text-sm leading-relaxed mb-4">
                He systematized his companies using the proprietary <strong>Auto Pilot Business AI Architecture</strong>. Now, all 8 enterprises run completely smoothly with zero micromanagement, giving him total time freedom to mentor business owners across India.
              </p>
              <button
                onClick={onOpenRegister}
                className="bg-gradient-to-r from-[#c0392b] to-[#e74c3c] hover:brightness-110 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition duration-300 shadow-md flex items-center gap-2"
              >
                LEARN THE AUTO PILOT FRAMEWORK @ ₹{price}{" "}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
