import React from 'react';
import { PackageCheck, FileCheck2 } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function ToolkitShowcaseSection() {
  return (
    <section className="bg-cream-grid py-20 text-[#1A1918] border-t border-[#E2DECF]">
      <div className="section-shell">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-3 shadow-sm">
            <PackageCheck className="w-3.5 h-3.5 text-[#E9AD29]" />
            <span>Included With Your ₹{EVENT_DATA.price} Pass</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1E3A2F] leading-tight">
            The AutoPilot <span className="text-[#D49312] sm:text-[#E9AD29]">Implementation Toolkit</span>
          </h2>
          <p className="text-[#4E5652] mt-3 text-sm sm:text-base max-w-2xl mx-auto">
            Walk away with plug-and-play templates, scripts, and SOP sheets tested across real partner teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left 2x2 Deliverables Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {EVENT_DATA.toolkitItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#1E3A2F] border border-[#2D5645] hover:border-[#E9AD29] rounded-3xl p-6 transition-all duration-300 shadow-lg flex flex-col justify-between text-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E9AD29] bg-[#152720] border border-[#2D5645] px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                    <FileCheck2 className="w-4 h-4 text-[#75C49B] shrink-0" />
                  </div>
                  <h3 className="font-display text-white font-bold text-lg mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[#C8D6CF] text-xs sm:text-[13px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Generated Studio Toolkit Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#E9AD29] shadow-2xl bg-[#152720]">
              <img
                src="/images/generated/toolkit_bundle.jpg"
                alt="Auto Pilot Business AI Implementation Toolkit"
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1A15] via-[#0E1A15]/80 to-transparent p-5">
                <p className="font-display font-bold text-white text-base">
                  Complete Downloadable Starter Kit
                </p>
                <p className="text-xs text-[#E9AD29] mt-0.5 font-semibold">
                  Unlocked live inside the session at zero extra cost
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
