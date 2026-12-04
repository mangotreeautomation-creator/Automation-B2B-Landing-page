import React from 'react';
import { imgOpt } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function QuotesSection() {
  return (
    <section className="bg-[#152720] py-20 px-4 sm:px-6 lg:px-8 border-t border-b border-[#244537] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#E9AD29] font-bold uppercase tracking-[0.18em] text-[11px] mb-2.5 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E9AD29] animate-pulse" />
            Global Tech Leadership Perspective
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight max-w-3xl mx-auto">
            What Top Industry Leaders{" "}
            <span className="text-[#E9AD29]">
              Demand Every Entrepreneur Understand
            </span>
          </h2>
          <p className="text-[#A2B3AA] mt-3 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            AI is no longer an optional experiment. It is the defining operational divide of this decade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVENT_DATA.industryQuotes.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-gradient-to-b from-[#1E3A2F] to-[#183026] border border-[#2D5645] rounded-3xl flex flex-col justify-between items-center text-center shadow-xl p-7 transition-all duration-300 hover:border-[#E9AD29] hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Subtle top gold hairline accent */}
              <div className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-[#E9AD29]/60 to-transparent" />

              <div className="relative mb-4">
                <div className="p-1 rounded-full bg-gradient-to-tr from-[#E9AD29] to-[#2D5645] shadow-lg">
                  <img
                    src={imgOpt(item.image, 160, 0, 80)}
                    alt={item.name}
                    width="80"
                    height="80"
                    loading="lazy"
                    className="w-20 h-20 rounded-full object-cover bg-[#152720]"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=152720&color=E9AD29&size=80`;
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-col flex-1 justify-between w-full">
                <div>
                  <span className="block text-4xl leading-none font-serif text-[#E9AD29]/80 mb-2">
                    &ldquo;
                  </span>
                  <p className="font-display text-white text-sm sm:text-base font-semibold leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#2D5645] pt-4">
                  <p className="font-display font-bold text-white text-sm">{item.name}</p>
                  <p className="text-[#E9AD29] text-xs mt-0.5 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-[#1E3A2F]/70 border border-[#2D5645] rounded-2xl px-6 py-3.5">
            <p className="text-gray-200 text-sm sm:text-base font-semibold">
              The decisive question for 2026:{" "}
              <span className="text-[#E9AD29] font-bold">
                Will your business run on AutoPilot, or get overtaken by competitors who do?
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
