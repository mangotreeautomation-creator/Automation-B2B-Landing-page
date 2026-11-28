import React from 'react';
import { DEFAULT_SETTINGS, imgOpt } from '../data/settings';

const AWARDS = [
  {
    key: "aibb_award_1",
    title: "National Business Leadership Award",
    org: "Premier Enterprise Scale Forum",
  },
  {
    key: "aibb_award_2",
    title: "Awarded As President",
    org: "Rotary Club - Imperial District 3011",
  },
  { key: "aibb_award_3", title: "Best Contribution In Education & MSME", org: "National Business Leadership Conclave" },
  {
    key: "aibb_award_4",
    title: "Philip Kotler Award",
    org: "Excellence in Strategic Business Automation",
  },
  { key: "aibb_award_5", title: "Excellence in Enterprise Automation", org: "Global MSME Scalability Forum" },
  { key: "aibb_award_6", title: "Tech Innovation Felicitation", org: "Apex Indian Industry & Trade Council" },
];

export default function AchievementsSection() {
  const settings = DEFAULT_SETTINGS;

  return (
    <section className="bg-[#0B0F19] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Proven Track Record Of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">Industry Excellence</span>
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Recognized nationally by foremost enterprise and leadership platforms
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#131D30] border border-slate-700/80 rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 group shadow-lg"
            >
              <img
                src={imgOpt(settings[item.key], 600, 0, 75)}
                alt={item.title}
                width="400"
                height="160"
                loading="lazy"
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  const parent = e.currentTarget.parentElement;
                  if (parent && !parent.querySelector(".award-placeholder")) {
                    e.currentTarget.style.display = "none";
                    const placeholder = document.createElement("div");
                    placeholder.className =
                      "award-placeholder w-full h-40 flex flex-col items-center justify-center bg-slate-800 text-gray-400";
                    placeholder.innerHTML = `<span class="text-xs font-bold text-center p-3">${item.title}</span>`;
                    parent.appendChild(placeholder);
                  }
                }}
              />
              <div className="p-3 bg-[#0F172A] border-t border-slate-700/80">
                <p className="text-white text-xs font-bold truncate">{item.title}</p>
                <p className="text-cyan-400 text-[10px] truncate mt-0.5">{item.org}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
