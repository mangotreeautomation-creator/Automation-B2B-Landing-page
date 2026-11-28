import React from 'react';
import { Calendar, Clock, Timer, Monitor, ArrowRight, Zap, Sparkles } from 'lucide-react';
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
    <section className="bg-gradient-to-b from-[#070b14] via-[#0d1322] to-[#0a0f1d] pt-4 pb-16 px-4 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-amber-500/15 via-sky-500/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-60 right-[-100px] w-[400px] h-[400px] bg-sky-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-96 left-[-100px] w-[350px] h-[350px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Top Brand Logo */}
        <div className="flex justify-center items-center py-3 mb-4">
          <img
            src="/images/apba-logo.svg"
            alt="Auto Pilot Business AI"
            className="h-10 md:h-12 w-auto object-contain drop-shadow-[0_2px_15px_rgba(245,158,11,0.25)]"
          />
        </div>

        {/* Top limited time offer banner on desktop */}
        <div className="hidden md:flex items-center justify-center gap-2 bg-gradient-to-r from-red-600/30 via-red-600/60 to-red-600/30 border border-red-500/40 text-white text-center py-2 px-4 rounded-xl mb-6 text-sm font-semibold tracking-wide backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
          <span>⚡ LIMITED-TIME ENTRY: GRAB YOUR LIVE ACCESS BEFORE SEATS FILL!</span>
        </div>

        {/* Headings */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/15 via-sky-500/15 to-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold px-5 py-2 rounded-full mb-4 tracking-widest uppercase shadow-lg shadow-amber-500/10 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            India's #1 Auto Pilot Business AI Masterclass
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
            Revenue Above 5Cr? More Than 5 Team Members?
            <br />
            <span className="gold-cyan-gradient-text text-2xl md:text-4xl font-black">
              Put Your Business On Auto Pilot With AI
            </span>
          </h1>

          <p className="text-gray-300 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
            Stop doing everything yourself. Deploy autonomous workflows &amp;{" "}
            <span className="text-[#f5d07a] font-extrabold">
              Double Your Revenue
            </span>{" "}
            with the proven Auto Pilot Business AI framework.
          </p>
        </div>

        {/* Content columns */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          
          {/* Left Column: Rohit Singh image & stats */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-sky-500 to-red-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0f172a]">
                <img
                  src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                  alt="Rohit Singh"
                  width="320"
                  height="400"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-72 md:w-80 h-[380px] md:h-[420px] object-cover object-top drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="text-center mt-3.5">
              <h2 className="text-[#f5d07a] text-4xl font-black tracking-tight">
                Rohit Singh
              </h2>
              <p className="text-gray-300 text-sm mt-1 max-w-xs font-medium">
                Founder, <span className="text-white font-bold">Auto Pilot Business AI</span> · Managing{" "}
                <span className="text-amber-400 font-bold">8 businesses</span>{" "}
                generating{" "}
                <span className="text-amber-400 font-bold">₹2,500+ Cr</span>
              </p>
            </div>
          </div>

          {/* Right Column: Webinar Details card */}
          <div className="flex-1 w-full max-w-md">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-black font-black text-sm uppercase tracking-wider px-8 py-2 rounded-full shadow-lg shadow-amber-500/20">
                Webinar Details
              </div>
            </div>

            <div className="bg-[#121929]/95 border border-white/15 rounded-2xl p-6 shadow-2xl backdrop-blur-xl shadow-black/80">
              <div className="grid grid-cols-2 gap-5 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3">
                  <Calendar className="text-red-400 w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-white font-bold text-sm">
                      {settings.aibb_event_date}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-start gap-3">
                  <Clock className="text-red-400 w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Time
                    </p>
                    <p className="text-white font-bold text-sm">
                      {settings.aibb_event_time}
                    </p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-start gap-3">
                  <Timer className="text-red-400 w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="text-white font-bold text-sm">3.5 Hours</p>
                  </div>
                </div>

                {/* Online Platform */}
                <div className="flex items-start gap-3">
                  <Monitor className="text-red-400 w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Platform
                    </p>
                    <p className="text-white font-bold text-sm">Zoom (Live)</p>
                  </div>
                </div>

              </div>

              {/* Price Tag */}
              <div className="text-center py-4 bg-white/[0.04] border border-white/10 rounded-xl mb-6">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">
                  Registration Price
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-[#f5d07a] text-5xl font-black">
                    ₹{price}
                  </span>
                  <span className="text-gray-400 text-sm font-semibold">
                    (Inc. GST)
                  </span>
                </div>
                <p className="text-red-400 text-xs font-semibold mt-1">
                  Limited seats available at this offer!
                </p>
              </div>

              {/* CTA Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-gray-700 text-gray-300 font-extrabold text-lg py-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="btn-shimmer block w-full bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#c0392b] text-white font-extrabold text-lg py-4 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(231,76,60,0.4)] hover:shadow-red-600/60 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  YES! REGISTER NOW @ ₹{price}{" "}
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              <p className="text-center text-gray-400 text-xs mt-3">
                ⚡ 100% Secure Checkout · Instant Zoom Access
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
