import React from 'react';
import { Calendar, Clock, Timer, Monitor, ArrowRight, Zap, ShieldCheck, Sparkles } from 'lucide-react';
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
    <section className="relative bg-cream-grid pt-6 sm:pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Soft warm radial glow behind hero */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#E9AD29]/10 blur-3xl" />

      <div className="relative max-w-5xl mx-auto">
        
        {/* Top limited time offer banner on desktop */}
        <div className="hidden md:flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 bg-[#1E3A2F] text-white py-2 px-5 rounded-full text-xs font-bold tracking-wide border border-[#2D5645] shadow-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E9AD29] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E9AD29]" />
            </span>
            <span>EXCLUSIVE LIVE PASS:</span>
            <span className="text-[#E9AD29] font-extrabold">SECURE YOUR ACCESS NOW!</span>
          </div>
        </div>

        {/* Headings */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] text-[#F7F5EF] border border-[#2D5645] text-[11px] sm:text-xs font-bold px-4 sm:px-5 py-1.5 rounded-full mb-5 tracking-[0.14em] uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E9AD29]" />
            <span>India&apos;s Premier AI Business Masterclass</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[46px] font-extrabold text-[#1E3A2F] leading-[1.15] tracking-[-0.025em] mb-4 max-w-4xl mx-auto">
            Turnover Above 5Cr? Leading Over 5 Team Members?
            <span className="block text-[#D49312] sm:text-[#E9AD29] text-2xl sm:text-3xl md:text-[36px] font-extrabold mt-2 leading-[1.2]">
              Still Trapped Handling Everything Yourself?
            </span>
          </h1>

          <p className="text-[#4E5652] text-base sm:text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Transform Your Operations Into AutoPilot &amp;{" "}
            <span className="text-[#1E3A2F] font-bold underline decoration-[#E9AD29] decoration-2 underline-offset-4">
              Multiply Profits With AI
            </span>
          </p>
        </div>

        {/* Content columns: Left Mentor Image + Right Webinar Details Card */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-12">
          
          {/* Left Column: Rohit Singh image & credentials */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#E9AD29]/30 via-[#244537]/15 to-[#E9AD29]/25 rounded-[28px] blur-xl opacity-60 group-hover:opacity-85 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E9AD29] shadow-[0_24px_48px_-12px_rgba(21,39,32,0.35)] bg-[#1E3A2F]">
                <img
                  src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                  alt="Rohit Singh"
                  width="320"
                  height="400"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-72 sm:w-80 h-[370px] sm:h-[410px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {/* Bottom gradient scrim & floating credential pill */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E1A15]/90 via-[#0E1A15]/45 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 bg-[#152720]/90 backdrop-blur-md border border-[#E9AD29]/40 rounded-2xl px-3.5 py-2 text-white shadow-lg">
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

            <div className="text-center mt-5">
              <h2 className="font-display text-[#1E3A2F] text-3xl md:text-[34px] font-extrabold tracking-tight leading-none">
                Rohit Singh
              </h2>
              <p className="text-[#C98D14] text-xs font-bold uppercase tracking-[0.12em] mt-2">
                Founder &amp; Chief Architect — Auto Pilot Business AI
              </p>
              <p className="text-[#4E5652] text-xs sm:text-[13px] mt-2 max-w-xs mx-auto font-medium leading-relaxed">
                Built &amp; scaling{" "}
                <span className="text-[#1E3A2F] font-bold">8 companies</span>{" "}
                generating{" "}
                <span className="text-[#1E3A2F] font-bold">₹2,500+ crore</span>{" "}
                on complete AutoPilot
              </p>
            </div>
          </div>

          {/* Right Column: Webinar Details card */}
          <div className="flex-1 w-full max-w-[440px]">
            <div className="flex justify-center mb-3.5">
              <div className="inline-flex items-center gap-2 bg-[#E9AD29] text-[#152720] font-extrabold text-xs uppercase tracking-[0.12em] px-6 py-2 rounded-full shadow-md shadow-[#E9AD29]/25">
                <span>Masterclass Blueprint</span>
              </div>
            </div>

            <div className="relative bg-gradient-to-b from-[#1E3A2F] to-[#152720] border border-[#2D5645] ring-1 ring-white/10 rounded-3xl p-6 sm:p-7 shadow-[0_24px_48px_-12px_rgba(21,39,32,0.4)] text-white">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Calendar className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-white font-bold text-xs sm:text-sm mt-0.5 leading-snug">
                      {settings.aibb_event_date}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Clock className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Time
                    </p>
                    <p className="text-white font-bold text-xs sm:text-sm mt-0.5 leading-snug">
                      {settings.aibb_event_time}
                    </p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-start gap-3 border-t border-[#2D5645]/80 pt-4">
                  <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Timer className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="text-white font-bold text-xs sm:text-sm mt-0.5 leading-snug">
                      3.5 Hours Deep Dive
                    </p>
                  </div>
                </div>

                {/* Online */}
                <div className="flex items-start gap-3 border-t border-[#2D5645]/80 pt-4">
                  <div className="w-9 h-9 rounded-xl bg-[#152720] border border-[#2D5645] flex items-center justify-center shrink-0">
                    <Monitor className="text-[#E9AD29] w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[#A2B3AA] text-[10px] font-bold uppercase tracking-wider">
                      Format
                    </p>
                    <p className="text-white font-bold text-xs sm:text-sm mt-0.5 leading-snug">
                      ZOOM (Live + Q&amp;A)
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-[#152720] text-gray-400 font-extrabold text-base py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="relative overflow-hidden w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-sm sm:text-base py-4 px-6 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-[1.02] flex items-center justify-center gap-2.5 cursor-pointer group"
                >
                  <span className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12 animate-shimmer" />
                  <span className="relative tracking-wide">RESERVE YOUR SEAT NOW</span>
                  <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              )}

              {/* Price Row */}
              <div className="text-center mt-4 space-y-1.5">
                <p className="text-xs text-[#A2B3AA] font-medium flex items-center justify-center flex-wrap gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#E9AD29]" />
                  <span className="line-through text-gray-400 tabular-nums">₹999</span>
                  <span className="font-mono text-[#E9AD29] font-extrabold text-base tabular-nums">
                    ₹{price}
                  </span>
                  <span className="text-[#D8E2DC]">
                    Inc. GST · Limited Time Access!
                  </span>
                </p>
                <p className="text-[11px] text-[#8FA89B] flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>100% Actionable Guarantee · Instant Confirmation</span>
                </p>
              </div>

            </div>

            {/* Bottom 3 credibility stats */}
            <div className="grid grid-cols-3 divide-x divide-[#D5CFC0] mt-5 bg-[#F7F5EF]/90 border border-[#E2DECF] rounded-2xl py-3.5 px-2 shadow-sm text-center">
              <div className="px-1">
                <p className="font-display text-[#1E3A2F] font-extrabold text-lg sm:text-xl tracking-tight tabular-nums">50,000+</p>
                <p className="text-[#4E5652] text-[10px] sm:text-[11px] font-semibold mt-0.5 leading-tight">Entrepreneurs Trained</p>
              </div>
              <div className="px-1">
                <p className="font-display text-[#1E3A2F] font-extrabold text-lg sm:text-xl tracking-tight tabular-nums">8</p>
                <p className="text-[#4E5652] text-[10px] sm:text-[11px] font-semibold mt-0.5 leading-tight">Autonomous Businesses</p>
              </div>
              <div className="px-1">
                <p className="font-display text-[#1E3A2F] font-extrabold text-lg sm:text-xl tracking-tight tabular-nums">₹1,000Cr+</p>
                <p className="text-[#4E5652] text-[10px] sm:text-[11px] font-semibold mt-0.5 leading-tight">Revenue Generated</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
