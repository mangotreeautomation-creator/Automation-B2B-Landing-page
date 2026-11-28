import React from 'react';
import { imgOpt } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function QuotesSection() {
  return (
    <section className="bg-[#152720] py-20 px-4 sm:px-6 lg:px-8 border-t border-b border-[#244537] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#E9AD29] font-extrabold uppercase tracking-widest text-xs mb-2 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E9AD29] animate-ping" />
            Global Tech Leadership Perspective
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
            What Top Industry Leaders{" "}
            <span className="text-[#E9AD29]">
              Demand Every Entrepreneur Understand
            </span>
          </h2>
          <p className="text-[#A2B3AA] mt-3 text-sm sm:text-base max-w-2xl mx-auto">
            AI is no longer an optional experiment. It is the defining operational divide of this decade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVENT_DATA.industryQuotes.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#1E3A2F] border border-[#2D5645] rounded-3xl flex flex-col items-center text-center shadow-xl p-6 transition-all duration-300 hover:border-[#E9AD29] hover:shadow-2xl"
            >
              <div className="relative mb-4">
                <img
                  src={imgOpt(item.image, 160, 0, 80)}
                  alt={item.name}
                  width="84"
                  height="84"
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-3 border-[#E9AD29] mx-auto shadow-lg"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=152720&color=E9AD29&size=80`;
                  }}
                />
              </div>

              <div className="flex flex-col flex-1">
                <span className="text-4xl leading-none font-serif text-[#E9AD29] mb-2">
                  “
                </span>
                <p className="text-white text-sm sm:text-base font-semibold leading-relaxed flex-1">
                  {item.quote}
                </p>
                <div className="mt-5 border-t border-[#2D5645] pt-3">
                  <p className="font-extrabold text-white text-sm">{item.name}</p>
                  <p className="text-[#E9AD29] text-xs mt-0.5">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-200 text-base sm:text-lg font-bold">
            The decisive question for 2026:{" "}
            <span className="text-[#E9AD29]">
              Will your business run on AutoPilot, or get overtaken by competitors who do?
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
