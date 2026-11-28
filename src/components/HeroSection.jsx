import React from 'react';
import { Calendar, Clock, Timer, Monitor, ArrowRight, Zap } from 'lucide-react';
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
    <section className="bg-gradient-to-b from-[#090D16] via-[#0F172A] to-[#111827] pt-6 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Brand Header Bar */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <img
              src="/images/autopilot-logo.svg"
              alt="Auto Pilot Business AI"
              className="h-10 sm:h-12 w-auto"
            />
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-[#131D30] border border-cyan-500/30 px-3.5 py-1 rounded-full text-xs font-semibold text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-gray-300">Live 2026 Batch Enrollment</span>
          </div>
        </div>

        {/* Top limited time offer banner on desktop */}
        <div className="hidden md:block bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white text-center py-2 px-4 rounded-lg mb-4 text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(255,94,54,0.35)] animate-pulse">
          ⚡ EXCLUSIVE LIVE PASS: SECURE YOUR ACCESS NOW!
        </div>

        {/* Headings */}
        <div className="text-center mb-10">
          <div className="inline-block bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-extrabold px-5 py-1.5 rounded-full mb-4 tracking-widest uppercase shadow-sm">
            India's Premier AI Business Masterclass
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Turnover Above 5Cr? Leading Over 5 Team Members?
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-2xl md:text-4xl">
              Still Trapped Handling Everything Yourself?
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Transform Your Operations Into AutoPilot &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] font-bold">
              Multiply Profits With AI
            </span>
          </p>
        </div>

        {/* Content columns */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          
          {/* Left Column: Rohit Singh image & stats */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00F0FF]/30 via-[#6366F1]/30 to-[#FF5E36]/30 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-[#131D30]">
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

            <div className="text-center mt-3">
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-4xl font-extrabold">
                Rohit Singh
              </h2>
              <p className="text-gray-300 text-xs font-semibold uppercase tracking-wider mt-0.5">
                Founder &amp; Chief Architect — Auto Pilot Business AI
              </p>
              <p className="text-gray-400 text-xs mt-1 max-w-xs">
                Built &amp; scaling{" "}
                <span className="text-cyan-400 font-bold">8 companies</span>{" "}
                generating{" "}
                <span className="text-cyan-400 font-bold">₹2,500+ crore</span>{" "}
                on complete AutoPilot
              </p>
            </div>
          </div>

          {/* Right Column: Webinar Details card */}
          <div className="flex-1 w-full max-w-md">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-[#00F0FF] to-[#0284C7] text-slate-950 font-extrabold text-base px-8 py-2 rounded-full shadow-lg shadow-cyan-500/20">
                Masterclass Blueprint
              </div>
            </div>

            <div className="bg-[#131D30] border border-slate-700/80 rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-5 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3">
                  <Calendar className="text-[#38BDF8] w-6 h-6 mt-0.5 shrink-0" />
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
                  <Clock className="text-[#38BDF8] w-6 h-6 mt-0.5 shrink-0" />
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
                <div className="flex items-start gap-3 border-t border-slate-700/80 pt-4">
                  <Timer className="text-[#38BDF8] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="text-white font-bold text-sm">
                      3.5 Hours
                    </p>
                  </div>
                </div>

                {/* Online */}
                <div className="flex items-start gap-3 border-t border-slate-700/80 pt-4">
                  <Monitor className="text-[#38BDF8] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Online
                    </p>
                    <p className="text-white font-bold text-sm">
                      ZOOM (Live)
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-slate-800 text-gray-400 font-extrabold text-lg py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="btn-shimmer w-full bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-lg py-4 rounded-full transition-all duration-300 shadow-lg shadow-orange-950/50 hover:shadow-[0_0_25px_rgba(255,77,45,0.45)] hover:scale-105 flex items-center justify-center gap-2"
                >
                  RESERVE YOUR SEAT NOW
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {/* Price Row */}
              <div className="text-center mt-3">
                <p className="text-cyan-400 text-sm font-semibold">
                  <Zap className="inline w-4 h-4 mr-1 text-cyan-300" />
                  <span className="line-through text-gray-400 mr-1">₹999</span>
                  <span className="text-cyan-300 font-extrabold text-base">
                    ₹{price}
                  </span>
                  <span className="text-gray-300">
                    {" "}Inc. GST · Limited Time Access!
                  </span>
                </p>
              </div>

            </div>

            {/* Bottom 3 credibility stats */}
            <div className="flex justify-around mt-4 text-center">
              <div>
                <p className="text-cyan-400 font-extrabold text-xl">50,000+</p>
                <p className="text-gray-400 text-xs">Entrepreneurs Trained</p>
              </div>
              <div>
                <p className="text-cyan-400 font-extrabold text-xl">8</p>
                <p className="text-gray-400 text-xs">Autonomous Businesses</p>
              </div>
              <div>
                <p className="text-cyan-400 font-extrabold text-xl">₹1,000Cr+</p>
                <p className="text-gray-400 text-xs">Revenue Generated</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
