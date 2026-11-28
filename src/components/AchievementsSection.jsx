import React from 'react';
import { DEFAULT_SETTINGS, imgOpt } from '../data/settings';

const AWARDS = [
  {
    key: "aibb_award_1",
    title: "Train The Trainer Award",
    org: "Success Gyan",
  },
  {
    key: "aibb_award_2",
    title: "Awarded As President",
    org: "Rotary Club - Imperial",
  },
  { key: "aibb_award_3", title: "Best Contribution In Education", org: "IIFT" },
  {
    key: "aibb_award_4",
    title: "Philip Kotler Award",
    org: "Excellence in Marketing & Strategy",
  },
  { key: "aibb_award_5", title: "Leadership Award", org: "BNI" },
  { key: "aibb_award_6", title: "Tech Guru Felicitation", org: "EO Punjab" },
];

export default function AchievementsSection() {
  const settings = DEFAULT_SETTINGS;

  return (
    <section className="bg-[#111111] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Awards &amp; <span className="text-[#f39c12]">Recognition</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Nationally recognized for business excellence &amp; leadership
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1e1e1e] border border-gray-700 rounded-xl overflow-hidden hover:border-[#f39c12] transition-all duration-300 group"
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
                      "award-placeholder w-full h-40 flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-gray-500";
                    placeholder.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15.476 12.89-1.515 5.677a1 1 0 0 1-1.927 0L8.059 7.293a1 1 0 0 0-1.927 0L4.617 12.89"/><path d="M2 12h.01"/><path d="M22 12h.01"/><path d="M12 2v.01"/><path d="M12 22v.01"/></svg>';
                    parent.insertBefore(placeholder, parent.firstChild);
                  }
                }}
              />
              <div className="p-3">
                <p className="text-white font-bold text-sm">{item.title}</p>
                <p className="text-[#f39c12] text-xs">{item.org}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
