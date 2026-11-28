import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function IndustryLeadersSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0d0d0d] border-b border-white/5 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            The Global Consensus
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight font-heading">
            The World's Most Powerful Leaders <br />
            <span className="gold-gradient-text">Agree on One Urgent Reality</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-gray-400">
            AI is not a trend for next decade. It is transforming profitability and market share right now.
          </p>
        </div>

        {/* 3 Influential Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {EVENT_DATA.industryQuotes.map((item, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#161616] border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-xl group hover:-translate-y-1"
            >
              <div className="absolute top-5 right-5 text-gray-700/60 group-hover:text-amber-500/20 transition-colors">
                <Quote className="w-8 h-8" />
              </div>

              {/* Quote text */}
              <div className="mb-6 relative z-10">
                <p className="text-sm sm:text-base font-bold text-gray-200 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Leader Bio Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3.5">
                <div
                  className="w-12 h-12 rounded-full overflow-hidden p-0.5 shrink-0 border"
                  style={{ borderColor: item.accent }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-full"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 leading-tight">
                    {item.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
