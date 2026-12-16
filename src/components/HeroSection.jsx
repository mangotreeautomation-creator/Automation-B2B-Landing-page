import React from 'react';
import { Calendar, Clock, Timer, Monitor, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';

const MENTOR_HERO_IMAGE = "/images/mentor-opt7-keynote-hero.webp";

export default function HeroSection({
  soldOut = false,
  onOpenRegister,
}) {
  const settings = DEFAULT_SETTINGS;

  return (
    <section className="relative bg-cream-grid pt-5 sm:pt-8 pb-10 sm:pb-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[960px] h-[440px] rounded-full bg-[#E9AD29]/10 blur-3xl" />

      <div className="relative section-shell">
        
        {/* Clean Eyebrow */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 bg-[#1E3A2F] text-[#F7F5EF] border border-[#2D5645] text-[10px] sm:text-[11px] font-semibold px-3.5 sm:px-4 py-1.5 rounded-full tracking-[0.1em] sm:tracking-[0.14em] uppercase shadow-sm text-center">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E9AD29] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E9AD29]" />
            </span>
            <span>{EVENT_DATA.title}</span>
          </div>
        </div>

        {/* Headings with clean vertical breathing room */}
        <div className="text-center mb-7 sm:mb-10">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#1E3A2F] leading-[1.22] mx-auto">
            {EVENT_DATA.headline}
          </h1>

          <p className="font-display text-[#C98D14] sm:text-[#D49312] text-base sm:text-xl lg:text-[24px] font-semibold mt-2.5 sm:mt-3 leading-snug max-w-4xl mx-auto">
            {EVENT_DATA.subheadline}
          </p>

          <p className="text-[#4E5652] text-sm sm:text-base font-normal max-w-2xl mx-auto mt-2.5 sm:mt-3 leading-relaxed">
            {EVENT_DATA.tagline}
          </p>
        </div>

        {/* Wide 12-column Hero Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
          
          {/* Left Column: Sandeep Singh Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-[340px] sm:max-w-[420px]">
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#E9AD29]/25 via-[#244537]/10 to-[#E9AD29]/20 rounded-[28px] blur-xl opacity-60 group-hover:opacity-85 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E9AD29] shadow-2xl bg-[#1E3A2F]">
                <img
                  src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                  alt="Sandeep Singh"
                  width="420"
                  height="400"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-[325px] sm:h-[400px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E1A15]/90 via-[#0E1A15]/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-[#152720]/90 backdrop-blur-md border border-[#E9AD29]/40 rounded-2xl px-3 py-2 text-white shadow-lg">
                  <div className="min-w-0">
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#E9AD29] font-semibold">
                      2x Founder · Gen AI Evangelist
                    </p>
                    <p className="text-[11px] sm:text-xs font-semibold text-white leading-tight truncate">
                      SaaS Leader · AI-First Strategy
                    </p>
                  </div>
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold bg-[#E9AD29] text-[#152720] px-2 sm:px-2.5 py-1 rounded-lg tabular-nums shrink-0">
                    $1M+ Rev
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center mt-5">
              <h2 className="font-display text-[#152720] text-2xl sm:text-[30px] font-extrabold tracking-tight leading-none">
                Sandeep Singh
              </h2>
              <p className="inline-block bg-[#152720] text-[#E9AD29] text-[11px] sm:text-xs font-semibold tracking-wide px-3.5 py-1 rounded-full mt-2.5 shadow-sm">
                2x Founder · $1M+ Revenue · SaaS &amp; Gen AI Leader
              </p>
              <p className="text-[#1F2623] text-[13px] sm:text-[15px] font-medium mt-2.5 max-w-[380px] mx-auto leading-relaxed">
                8+ years building tech businesses with{" "}
                <strong className="text-[#152720] font-bold">AI-first product strategy</strong>{" "}
                &amp; scalable market growth
              </p>
            </div>
          </div>

          {/* Right Column: Executive Workshop Card */}
          <div className="lg:col-span-7 w-full">
            <div className="flex justify-center lg:justify-start mb-3.5">
              <span className="inline-flex items-center bg-[#E9AD29] text-[#152720] font-bold text-[11px] sm:text-xs uppercase tracking-[0.14em] px-4 sm:px-5 py-1.5 rounded-full shadow-sm">
                Live Workshop Schedule
              </span>
            </div>

            <div className="relative bg-gradient-to-b from-[#1E3A2F] to-[#152720] border border-[#2D5645] rounded-3xl p-5 sm:p-8 shadow-2xl text-white">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-7">
                
                <div className="flex items-start gap-2.5 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Calendar className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#A2B3AA] text-[10px] font-semibold uppercase tracking-wider">
                      Date
                    </p>
                    <p className="font-display text-white font-semibold text-xs sm:text-base mt-0.5 leading-snug">
                      {settings.aibb_event_date}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Clock className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#A2B3AA] text-[10px] font-semibold uppercase tracking-wider">
                      Time
                    </p>
                    <p className="font-display text-white font-semibold text-xs sm:text-base mt-0.5 leading-snug">
                      {settings.aibb_event_time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3.5 border-t border-[#2D5645]/80 pt-4 sm:pt-5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Timer className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#A2B3AA] text-[10px] font-semibold uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="font-display text-white font-semibold text-xs sm:text-base mt-0.5 leading-snug">
                      {EVENT_DATA.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3.5 border-t border-[#2D5645]/80 pt-4 sm:pt-5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Monitor className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#A2B3AA] text-[10px] font-semibold uppercase tracking-wider">
                      Mode
                    </p>
                    <p className="font-display text-white font-semibold text-xs sm:text-base mt-0.5 leading-snug">
                      Zoom · Hinglish
                    </p>
                  </div>
                </div>

              </div>

              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-[#152720] text-gray-400 font-bold text-base py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 BATCH FULL
                </button>
              ) : (
                <button
                  onClick={() => onOpenRegister('hero_cta')}
                  className="relative overflow-hidden w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-base py-3.5 sm:py-4 px-5 sm:px-6 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-[1.015] flex items-center justify-center gap-2.5 cursor-pointer group"
                >
                  <span className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 animate-shimmer" />
                  <span className="relative tracking-wide">RESERVE FREE SEAT NOW</span>
                  <ArrowRight className="relative w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <p className="text-[#A2B3AA] font-medium flex items-center gap-1.5 flex-wrap justify-center">
                  <Zap className="w-3.5 h-3.5 text-[#E9AD29]" />
                  <span className="line-through text-gray-400 tabular-nums">₹{EVENT_DATA.originalPrice}</span>
                  <span className="font-mono text-[#E9AD29] font-bold text-base tracking-wide">
                    FREE
                  </span>
                  <span className="text-[#D8E2DC]">· Includes Templates</span>
                </p>
                <p className="text-[11px] text-[#8FA89B] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Instant Zoom Confirmation</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#D5CFC0] mt-4 sm:mt-5 bg-[#F7F5EF] border border-[#E2DECF] rounded-2xl py-3.5 px-1.5 sm:px-3 shadow-sm text-center">
              {EVENT_DATA.heroStats.map((stat, idx) => (
                <div key={idx} className="px-1.5 sm:px-2">
                  <p className="font-display text-[#1E3A2F] font-bold text-lg sm:text-2xl tracking-tight tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-[#4E5652] text-[10px] sm:text-[11px] font-medium mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
