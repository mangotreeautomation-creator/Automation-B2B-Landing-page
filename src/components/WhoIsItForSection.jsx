import React from 'react';
import { CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function WhoIsItForSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? EVENT_DATA.price;

  return (
    <section className="bg-[#F7F5EF] border-t border-b border-[#E2DECF] py-20 text-[#1A1918]">
      <div className="section-shell">
        
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1E3A2F] leading-tight">
            Who Gets Maximum Value{" "}
            <span className="text-[#D49312] sm:text-[#E9AD29]">From This Workshop?</span>
          </h2>
          <p className="text-[#4E5652] text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            We believe in complete transparency — here is exactly who should join and who should skip.
          </p>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12">
          
          {/* For You Card */}
          <div className="lg:col-span-7 bg-[#1E3A2F] border border-[#2D5645] rounded-3xl p-7 sm:p-8 text-white shadow-xl">
            <div className="inline-flex items-center gap-2 bg-[#152720] border border-[#2D5645] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.14em] px-3.5 py-1 rounded-full mb-5">
              Ideal Fit
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Join This Live Workshop If...
            </h3>
            <div className="space-y-4">
              {EVENT_DATA.fitComparison.forYou.map((line, idx) => (
                <div key={idx} className="flex items-start gap-3.5 bg-[#152720]/70 border border-[#2D5645]/70 rounded-2xl p-4">
                  <CheckCircle2 className="w-5 h-5 text-[#E9AD29] shrink-0 mt-0.5" />
                  <p className="text-[#E2ECE6] text-sm leading-relaxed font-medium">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skip If Card */}
          <div className="lg:col-span-5 bg-[#EDEBE4] border border-[#D5CFC0] rounded-3xl p-7 sm:p-8 text-[#1A1918] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-white border border-[#DCD7C9] text-[#4E5652] text-[11px] font-bold uppercase tracking-[0.14em] px-3.5 py-1 rounded-full mb-5">
                Not Recommended
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1E3A2F] mb-6">
                Skip This Session If...
              </h3>
              <div className="space-y-4">
                {EVENT_DATA.fitComparison.skipIf.map((line, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-white/80 border border-[#DCD7C9] rounded-2xl p-4">
                    <XCircle className="w-5 h-5 text-rose-600/80 shrink-0 mt-0.5" />
                    <p className="text-[#4E5652] text-sm leading-relaxed">
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D5CFC0] text-xs text-[#4E5652] font-medium">
              Built strictly for action-oriented founders ready to simplify operations.
            </div>
          </div>

        </div>

        <div className="text-center flex flex-col items-center">
          <button
            onClick={onOpenRegister}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-base sm:text-lg py-3.5 px-8 rounded-full flex items-center justify-between gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
          >
            <span className="tracking-wide tabular-nums">YES, SAVE MY SEAT @ ₹{price}</span>
            <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#4E5652] text-xs mt-3 font-semibold tabular-nums">
            ⚡ ₹{price} Inc. GST · 100% Practical Live Implementation
          </p>
        </div>

      </div>
    </section>
  );
}
