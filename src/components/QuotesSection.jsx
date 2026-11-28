import React from 'react';
import { imgOpt } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

export default function QuotesSection() {
  return (
    <section className="bg-[#090D16] py-14 px-4 border-t border-b border-slate-800/80">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-bold uppercase tracking-widest text-xs mb-2 flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping inline-block" />
            Global Tech Leadership Perspective
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
            What Top Industry Leaders{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
              Demand Every Entrepreneur Understand
            </span>
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-2xl mx-auto">
            AI is no longer an optional experiment. It is the defining operational divide of this decade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EVENT_DATA.industryQuotes.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#131D30] border border-slate-700/80 rounded-2xl flex flex-col items-center text-center shadow-xl overflow-visible transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)]"
            >
              <div
                className="w-full h-1.5 rounded-t-2xl transition-all duration-300 group-hover:h-2"
                style={{ background: item.accent }}
              />

              <div className="mt-6 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105 z-10">
                <img
                  src={imgOpt(item.image, 160, 0, 80)}
                  alt={item.name}
                  width="80"
                  height="80"
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-4 mx-auto shadow-lg transition-all duration-300"
                  style={{
                    borderColor: item.accent,
                  }}
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=333&color=fff&size=80`;
                  }}
                />
              </div>

              <div className="px-5 pb-6 pt-3 flex flex-col flex-1">
                <span
                  className="text-3xl leading-none font-serif mb-1"
                  style={{ color: item.accent }}
                >
                  "
                </span>
                <p className="text-white text-sm font-semibold leading-snug flex-1">
                  {item.quote}
                </p>
                <div className="mt-4 border-t border-slate-700/80 pt-3">
                  <p className="font-extrabold text-white text-sm">{item.name}</p>
                  <p className="text-cyan-400/90 text-xs mt-0.5">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-300 text-base font-semibold">
            The decisive question for 2026:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] font-extrabold">
              Will your business run on AutoPilot, or get overtaken by competitors who do?
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
