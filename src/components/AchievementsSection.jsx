import React from 'react';
import { DEFAULT_SETTINGS, imgOpt } from '../data/settings';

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
    <section className="bg-[#152720] py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="inline-block bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 shadow-sm">
            Felicitation &amp; Honors
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Proven Track Record Of <span className="text-[#E9AD29]">Industry Excellence</span>
          </h2>
          <p className="text-[#A2B3AA] mt-2 text-sm sm:text-base max-w-2xl mx-auto">
            Recognized nationally by foremost enterprise forums, leadership platforms, and industry councils
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {AWARDS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl overflow-hidden hover:border-[#E9AD29] transition-all duration-300 group shadow-xl flex flex-col"
            >
              <div className="overflow-hidden bg-[#152720]">
                <img
                  src={settings[item.key]}
                  alt={item.title}
                  width="400"
                  height="240"
                  loading="lazy"
                  className="w-full h-48 sm:h-52 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector(".award-placeholder")) {
                      e.currentTarget.style.display = "none";
                      const placeholder = document.createElement("div");
                      placeholder.className =
                        "award-placeholder w-full h-48 sm:h-52 flex flex-col items-center justify-center bg-[#152720] text-[#A2B3AA]";
                      placeholder.innerHTML = `<span class="text-xs font-bold text-center p-4">${item.title}</span>`;
                      parent.appendChild(placeholder);
                    }
                  }}
                />
              </div>
              <div className="p-4 sm:p-5 bg-[#152720] border-t border-[#2D5645] mt-auto">
                <p className="text-white text-sm sm:text-base font-extrabold truncate">{item.title}</p>
                <p className="text-[#E9AD29] text-xs truncate mt-0.5 font-semibold">{item.org}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
