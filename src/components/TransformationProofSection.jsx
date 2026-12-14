import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function TransformationProofSection() {
  return (
    <section className="bg-cream-grid py-20 text-[#1A1918]">
      <div className="section-shell">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.16em] px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Real Implementation Proof</span>
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1E3A2F] leading-tight">
            Proven With <span className="text-[#D49312] sm:text-[#E9AD29]">3 Real Partner Businesses</span>
          </h2>
          <p className="text-[#4E5652] text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            No inflated agency hype — here is the measurable transformation achieved inside our 3 active MSME partner implementations.
          </p>
        </div>

        {/* 3 Case Study Editorial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {EVENT_DATA.caseStudies.map((cs, idx) => (
            <article
              key={idx}
              className="bg-white border border-[#DCD7C9] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#E9AD29] transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden bg-[#152720]">
                <img
                  src={cs.image}
                  alt={cs.company}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152720]/85 via-transparent to-black/20" />
                <span className="absolute bottom-3 left-4 bg-[#152720]/90 backdrop-blur-md border border-[#E9AD29]/40 text-[#E9AD29] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {cs.badge}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-lg sm:text-xl font-black text-[#1E3A2F] leading-snug">
                  {cs.company}
                </h3>
                <p className="text-xs font-semibold text-[#626B66] mt-1 mb-4">
                  {cs.location}
                </p>

                <div className="space-y-3 text-xs sm:text-[13px] mb-6 flex-1">
                  <div className="bg-[#FAF8F3] border border-[#E6E1D3] rounded-xl p-3">
                    <span className="font-bold text-[#9A3412] uppercase text-[10px] tracking-wider block mb-1">
                      Before AutoPilot
                    </span>
                    <p className="text-[#4E5652] leading-relaxed">{cs.before}</p>
                  </div>
                  <div className="bg-[#F2F7F4] border border-[#CFE0D6] rounded-xl p-3">
                    <span className="font-bold text-[#1E3A2F] uppercase text-[10px] tracking-wider flex items-center gap-1 mb-1">
                      <ArrowRight className="w-3 h-3 text-[#C98D14]" />
                      After Deployment
                    </span>
                    <p className="text-[#1A1918] font-medium leading-relaxed">{cs.after}</p>
                  </div>
                </div>

                {/* 2 Authentic Outcome Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E6E1D3]">
                  {cs.metrics.map((m, mIdx) => (
                    <div key={mIdx} className="bg-[#1E3A2F] rounded-2xl p-3 text-center text-white">
                      <p className="font-display font-black text-xl text-[#E9AD29] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-[10px] text-[#C8D6CF] font-semibold uppercase tracking-wider mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
