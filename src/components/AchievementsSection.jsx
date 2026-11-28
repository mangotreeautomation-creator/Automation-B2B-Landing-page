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
    <section className="bg-[#152720] py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Proven Track Record Of <span className="text-[#E9AD29]">Industry Excellence</span>
          </h2>
          <p className="text-[#A2B3AA] mt-2 text-sm sm:text-base">
            Recognized nationally by foremost enterprise and leadership platforms
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl overflow-hidden hover:border-[#E9AD29] transition-all duration-300 group shadow-xl"
            >
              <img
                src={imgOpt(settings[item.key], 600, 0, 75)}
                alt={item.title}
                width="400"
                height="160"
                loading="lazy"
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  const parent = e.currentTarget.parentElement;
                  if (parent && !parent.querySelector(".award-placeholder")) {
                    e.currentTarget.style.display = "none";
                    const placeholder = document.createElement("div");
                    placeholder.className =
                      "award-placeholder w-full h-44 flex flex-col items-center justify-center bg-[#152720] text-[#A2B3AA]";
                    placeholder.innerHTML = `<span class="text-xs font-bold text-center p-4">${item.title}</span>`;
                    parent.appendChild(placeholder);
                  }
                }}
              />
              <div className="p-4 bg-[#152720] border-t border-[#2D5645]">
                <p className="text-white text-xs sm:text-sm font-extrabold truncate">{item.title}</p>
                <p className="text-[#E9AD29] text-[11px] truncate mt-0.5">{item.org}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
