import React from 'react';
import { Award } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const AWARDS = [
  {
    key: "aibb_award_4",
    title: "Philip Kotler Award",
    org: "Excellence in Strategic Business Automation",
  },
  {
    key: "aibb_award_2",
    title: "Awarded As Club President",
    org: "Rotary International - Imperial District 3011",
  },
  {
    key: "aibb_award_1",
    title: "Executive Director Award",
    org: "BNI Global Business Leadership Forum",
  },
  {
    key: "aibb_award_3",
    title: "Best Contribution In Enterprise & MSME",
    org: "IIFT Grand Alumni Leadership Conclave",
  },
  {
    key: "aibb_award_5",
    title: "Tech Innovation Felicitation",
    org: "Entrepreneurs' Organization (EO) Punjab",
  },
  {
    key: "aibb_award_6",
    title: "National Business Leadership Award",
    org: "Premier Global Enterprise Scale Forum",
  },
];

export default function AchievementsSection() {
  const settings = DEFAULT_SETTINGS;

  return (
    <section className="bg-[#152720] py-16 sm:py-24 text-white">
      <div className="section-shell">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5 text-[#E9AD29]" />
            <span>Felicitation &amp; Honors</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Proven Track Record Of <span className="text-[#E9AD29]">Industry Excellence</span>
          </h2>
          <p className="text-[#A2B3AA] mt-3 text-base leading-relaxed">
            Recognized across enterprise forums, leadership platforms, and business councils
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl overflow-hidden hover:border-[#E9AD29] transition-all duration-300 group shadow-xl flex flex-col hover:-translate-y-1"
            >
              <div className="relative overflow-hidden bg-[#0E1A15] h-56">
                <img
                  src={settings[item.key]}
                  alt={item.title}
                  width="400"
                  height="240"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#152720] to-transparent" />
              </div>
              <div className="p-6 bg-[#152720] border-t border-[#2D5645]/80 flex-1 flex flex-col justify-center">
                <p className="font-display text-white text-base font-bold leading-snug">
                  {item.title}
                </p>
                <p className="text-[#E9AD29] text-xs mt-1.5 font-medium leading-snug">
                  {item.org}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
