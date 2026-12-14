import React from 'react';
import { Calendar, Clock, Timer, Monitor, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const MENTOR_HERO_IMAGE = "/images/rohit-singh-hero.webp";

export default function HeroSection({
  razorpayUrl,
  directCheckout = false,
  priceOverride,
  soldOut = false,
  onOpenRegister,
}) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  const handleRegisterClick = () => {
    if (soldOut) return;
    if (directCheckout && razorpayUrl) {
      window.open(razorpayUrl, "_blank");
    } else {
      onOpenRegister();
    }
  };

  return (
    <section className="relative bg-cream-grid pt-5 sm:pt-7 pb-10 sm:pb-14 overflow-hidden">
      {/* Soft ambient radial warmth */}
      <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[960px] h-[440px] rounded-full bg-[#E9AD29]/10 blur-3xl" />

      <div className="relative section-shell">
        
        {/* Single clean live status eyebrow pill */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2.5 bg-[#1E3A2F] text-[#F7F5EF] border border-[#2D5645] text-[11px] sm:text-xs font-bold px-4 sm:px-5 py-1.5 rounded-full tracking-[0.14em] uppercase shadow-sm">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E9AD29] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E9AD29]" />
            </span>
            <span>India&apos;s Premier AI Business Masterclass</span>
            <span className="hidden sm:inline text-[#E9AD29]">· Live Pass</span>
          </div>
        </div>

        {/* Headings */}
        <div className="text-center mb-7 sm:mb-9">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-black text-[#1E3A2F] leading-[1.12] tracking-[-0.03em] mb-3 max-w-5xl mx-auto">
            Turnover Above 5Cr? Leading Over 5 Team Members?
            <span className="block text-[#D49312] sm:text-[#E9AD29] text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold mt-1.5 leading-[1.18]">
              Still Trapped Handling Everything Yourself?
            </span>
          </h1>

          <p className="text-[#4E5652] text-base sm:text-lg lg:text-[19px] font-medium max-w-3xl mx-auto leading-relaxed">
            Transform Your Operations Into AutoPilot &amp;{" "}
            <span className="text-[#1E3A2F] font-bold underline decoration-[#E9AD29] decoration-2 underline-offset-4">
              Multiply Profits With AI
            </span>
          </p>
        </div>

        {/* Wide 12-column Hero Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          
          {/* Left Column: Rohit Singh portrait card + credentials */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-[330px] sm:max-w-[350px]">
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#E9AD29]/30 via-[#244537]/15 to-[#E9AD29]/25 rounded-[28px] blur-xl opacity-60 group-hover:opacity-85 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E9AD29] shadow-[0_24px_48px_-12px_rgba(21,39,32,0.35)] bg-[#1E3A2F]">
                <img
                  src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                  alt="Rohit Singh"
                  width="350"
                  height="380"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-[330px] sm:h-[360px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E1A15]/90 via-[#0E1A15]/45 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-[#152720]/90 backdrop-blur-md border border-[#E9AD29]/40 rounded-2xl px-3.5 py-2 text-white shadow-lg">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#E9AD29] font-bold">
                      Proven Operator
                    </p>
                    <p className="text-xs font-bold text-white leading-tight">
                      30+ Yrs Enterprise Scaling
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-bold bg-[#E9AD29] text-[#152720] px-2.5 py-1 rounded-lg tabular-nums">
                    8 Co&apos;s
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center mt-4">
              <h2 className="font-display text-[#1E3A2F] text-2xl sm:text-3xl font-black tracking-tight leading-none">
                Rohit Singh
              </h2>
              <p className="text-[#C98D14] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] mt-1.5">
                Founder &amp; Chief Architect — Auto Pilot Business AI
              </p>
              <p className="text-[#4E5652] text-xs sm:text-[13px] mt-1.5 max-w-sm mx-auto font-medium leading-relaxed">
                Built &amp; scaling{" "}
                <span className="text-[#1E3A2F] font-bold">8 companies</span>{" "}
                generating{" "}
                <span className="text-[#1E3A2F] font-bold">₹2,500+ crore</span>{" "}
                on complete AutoPilot
              </p>
            </div>
          </div>

          {/* Right Column: Wide Executive Masterclass Blueprint card */}
          <div className="lg:col-span-7 w-full">
            <div className="flex justify-center lg:justify-start mb-3">
              <div className="inline-flex items-center gap-2 bg-[#E9AD29] text-[#152720] font-extrabold text-[11px] sm:text-xs uppercase tracking-[0.14em] px-5 py-1.5 rounded-full shadow-md shadow-[#E9AD29]/25">
                <span>Masterclass Blueprint</span>
              </div>
            </div>

            <div className="relative bg-gradient-to-b from-[#1E3A2F] to-[#152720] border border-[#2D5645] ring-1 ring-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_24px_48px_-12px_rgba(21,39,32,0.4)] text-white">
              <div className="grid grid-cols-2 gap-5 sm:gap-6 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Calendar className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Date
                    </p>
                    <p className="font-display text-white font-bold text-sm sm:text-base mt-0.5 leading-snug">
                      {settings.aibb_event_date}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Clock className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Time
                    </p>
                    <p className="font-display text-white font-bold text-sm sm:text-base mt-0.5 leading-snug">
                      {settings.aibb_event_time}
                    </p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-start gap-3.5 border-t border-[#2D5645]/80 pt-5">
                  <div className="w-10 h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Timer className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="font-display text-white font-bold text-sm sm:text-base mt-0.5 leading-snug">
                      3.5 Hours Deep Dive
                    </p>
                  </div>
                </div>

                {/* Format */}
                <div className="flex items-start gap-3.5 border-t border-[#2D5645]/80 pt-5">
                  <div className="w-10 h-10 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Monitor className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Format
                    </p>
                    <p className="font-display text-white font-bold text-sm sm:text-base mt-0.5 leading-snug">
                      ZOOM (Live + Q&amp;A)
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-[#152720] text-gray-400 font-bold text-base py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="relative overflow-hidden w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-sm sm:text-base py-4 px-6 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-[1.015] flex items-center justify-center gap-2.5 cursor-pointer group"
                >
                  <span className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 animate-shimmer" />
                  <span className="relative tracking-wide">RESERVE YOUR SEAT NOW</span>
                  <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              {/* Price & guarantee row */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <p className="text-[#A2B3AA] font-medium flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#E9AD29]" />
                  <span className="line-through text-gray-400 tabular-nums">₹999</span>
                  <span className="font-mono text-[#E9AD29] font-extrabold text-base tabular-nums">
                    ₹{price}
                  </span>
                  <span className="text-[#D8E2DC]">Inc. GST · Limited Access</span>
                </p>
                <p className="text-[11px] text-[#8FA89B] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>100% Actionable Guarantee</span>
                </p>
              </div>

            </div>

            {/* Bottom 3 credibility stats */}
            <div className="grid grid-cols-3 divide-x divide-[#D5CFC0] mt-4 bg-[#F7F5EF]/95 border border-[#E2DECF] rounded-2xl py-3.5 px-3 shadow-sm text-center">
              <div className="px-2">
                <p className="font-display text-[#1E3A2F] font-black text-xl sm:text-2xl tracking-tight tabular-nums">50,000+</p>
                <p className="text-[#4E5652] text-[11px] font-medium mt-0.5 leading-tight">Entrepreneurs Trained</p>
              </div>
              <div className="px-2">
                <p className="font-display text-[#1E3A2F] font-black text-xl sm:text-2xl tracking-tight tabular-nums">8</p>
                <p className="text-[#4E5652] text-[11px] font-medium mt-0.5 leading-tight">Autonomous Businesses</p>
              </div>
              <div className="px-2">
                <p className="font-display text-[#1E3A2F] font-black text-xl sm:text-2xl tracking-tight tabular-nums">₹1,000Cr+</p>
                <p className="text-[#4E5652] text-[11px] font-medium mt-0.5 leading-tight">Revenue Generated</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
