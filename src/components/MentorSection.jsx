import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function MentorSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? EVENT_DATA.price;
  const mentor = EVENT_DATA.mentor;

  return (
    <section className="relative bg-[#1E3A2F] bg-pine-grid py-24 border-t border-[#2D5645] text-white">
      <div className="section-shell">
        <div className="text-center mb-14">
          <p className="text-[#E9AD29] font-semibold uppercase tracking-[0.18em] text-xs mb-2.5">
            Meet Your Architect
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Learn With <span className="text-[#E9AD29]">{mentor.name}</span>
          </h2>
          <p className="text-[#A2B3AA] text-sm sm:text-base mt-2.5 max-w-2xl mx-auto">
            2x Founder · 8+ Years Tech Business Building · $1M+ Revenue · SaaS &amp; Gen AI Evangelist
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Mentor Photo */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative group w-full max-w-[360px]">
              <div className="absolute -inset-1.5 bg-[#E9AD29]/25 rounded-[28px] blur-xl opacity-60" />
              <img
                src={DEFAULT_SETTINGS.aibb_mentor_photo}
                alt={mentor.name}
                width="360"
                height="345"
                loading="lazy"
                decoding="async"
                className="relative w-full h-[320px] sm:h-[345px] rounded-3xl object-cover object-top shadow-2xl border-2 border-[#E9AD29]"
              />
            </div>
            <p className="font-display text-white font-black text-3xl mt-5 text-center lg:text-left">
              {mentor.name}
            </p>
            <p className="text-[#E9AD29] text-xs font-bold uppercase tracking-[0.12em] mt-1 text-center lg:text-left">
              {mentor.role}
            </p>
          </div>

          {/* Bio pillars */}
          <div className="lg:col-span-8 space-y-5">
            
            <div className="bg-[#152720] border border-[#2D5645] rounded-3xl p-6 sm:p-7 shadow-xl">
              <h3 className="font-display text-[#E9AD29] font-bold text-xl mb-4">
                Founder Track Record &amp; AI Leadership
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {mentor.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E9AD29] shrink-0 mt-1" />
                    <div className="text-sm leading-relaxed">
                      <span className="text-[#E9AD29] font-bold block text-xs uppercase tracking-wider mb-0.5">
                        {item.label}
                      </span>
                      <span className="text-[#D8E2DC] text-[13px]">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Side-by-side authentic story cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#152720] border border-[#2D5645] border-l-4 border-l-[#E9AD29] p-5 sm:p-6 rounded-2xl shadow-md">
                <h3 className="font-display text-white font-bold text-base mb-2">{mentor.whyStartedTitle}</h3>
                <p className="text-[#A2B3AA] text-sm leading-relaxed">
                  {mentor.whyStartedDesc}
                </p>
              </div>

              <div className="bg-[#152720] border border-[#2D5645] border-l-4 border-l-[#75C49B] p-5 sm:p-6 rounded-2xl shadow-md">
                <h3 className="font-display text-white font-bold text-base mb-2">{mentor.promiseTitle}</h3>
                <p className="text-[#D8E2DC] text-sm leading-relaxed">
                  {mentor.promiseDesc}
                </p>
              </div>
            </div>

            <div className="text-center lg:text-left pt-2">
              <button
                onClick={() => onOpenRegister('mentor_cta')}
                className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-lg py-3.5 sm:py-4 px-6 sm:px-8 rounded-full inline-flex items-center justify-between gap-3 sm:gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.03] group cursor-pointer"
              >
                <span>RESERVE YOUR FREE SEAT</span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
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
