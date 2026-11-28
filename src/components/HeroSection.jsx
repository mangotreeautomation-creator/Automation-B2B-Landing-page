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
    <section className="bg-[#EDEBE4] pt-8 pb-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Top limited time offer banner on desktop */}
        <div className="hidden md:block bg-[#1E3A2F] text-white text-center py-2 px-4 rounded-xl mb-6 text-sm font-bold tracking-wide border border-[#2D5645] shadow-sm">
          ⚡ EXCLUSIVE LIVE PASS: <span className="text-[#E9AD29]">SECURE YOUR ACCESS NOW!</span>
        </div>

        {/* Headings */}
        <div className="text-center mb-10">
          <div className="inline-block bg-[#1E3A2F] text-[#F7F5EF] border border-[#2D5645] text-xs font-extrabold px-5 py-1.5 rounded-full mb-4 tracking-widest uppercase shadow-sm">
            India's Premier AI Business Masterclass
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[#1E3A2F] leading-tight mb-4 tracking-tight">
            Turnover Above 5Cr? Leading Over 5 Team Members?
            <br />
            <span className="text-[#E9AD29] text-2xl md:text-4xl font-extrabold">
              Still Trapped Handling Everything Yourself?
            </span>
          </h1>

          <p className="text-[#4E5652] text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
            Transform Your Operations Into AutoPilot &amp;{" "}
            <span className="text-[#1E3A2F] font-extrabold">
              Multiply Profits With AI
            </span>
          </p>
        </div>

        {/* Content columns: Left Mentor Image + Right Webinar Details Card */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          
          {/* Left Column: Rohit Singh image & credentials */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-[#E9AD29]/30 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#E9AD29] shadow-2xl bg-[#1E3A2F]">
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

            <div className="text-center mt-4">
              <h2 className="text-[#1E3A2F] text-3xl md:text-4xl font-black tracking-tight">
                Rohit Singh
              </h2>
              <p className="text-[#E9AD29] text-xs font-extrabold uppercase tracking-wider mt-1">
                Founder &amp; Chief Architect — Auto Pilot Business AI
              </p>
              <p className="text-[#4E5652] text-xs mt-1.5 max-w-xs font-medium leading-relaxed">
                Built &amp; scaling{" "}
                <span className="text-[#1E3A2F] font-bold">8 companies</span>{" "}
                generating{" "}
                <span className="text-[#1E3A2F] font-bold">₹2,500+ crore</span>{" "}
                on complete AutoPilot
              </p>
            </div>
          </div>

          {/* Right Column: Webinar Details card */}
          <div className="flex-1 w-full max-w-md">
            <div className="flex justify-center mb-4">
              <div className="bg-[#E9AD29] text-[#152720] font-black text-sm uppercase tracking-wider px-8 py-2 rounded-full shadow-lg shadow-[#E9AD29]/20">
                Masterclass Blueprint
              </div>
            </div>

            <div className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl p-6 sm:p-7 shadow-2xl text-white">
              <div className="grid grid-cols-2 gap-5 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3">
                  <Calendar className="text-[#E9AD29] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[#A2B3AA] text-[11px] font-bold uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-white font-extrabold text-sm sm:text-base mt-0.5">
                      {settings.aibb_event_date}
                    </p>
                  </div>
                </div>

                {/* Time */}
                <div className="flex items-start gap-3">
                  <Clock className="text-[#E9AD29] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[#A2B3AA] text-[11px] font-bold uppercase tracking-wider">
                      Time
                    </p>
                    <p className="text-white font-extrabold text-sm sm:text-base mt-0.5">
                      {settings.aibb_event_time}
                    </p>
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-start gap-3 border-t border-[#2D5645] pt-4">
                  <Timer className="text-[#E9AD29] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[#A2B3AA] text-[11px] font-bold uppercase tracking-wider">
                      Duration
                    </p>
                    <p className="text-white font-extrabold text-sm sm:text-base mt-0.5">
                      3.5 Hours
                    </p>
                  </div>
                </div>

                {/* Online */}
                <div className="flex items-start gap-3 border-t border-[#2D5645] pt-4">
                  <Monitor className="text-[#E9AD29] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[#A2B3AA] text-[11px] font-bold uppercase tracking-wider">
                      Online
                    </p>
                    <p className="text-white font-extrabold text-sm sm:text-base mt-0.5">
                      ZOOM (Live)
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-[#152720] text-gray-400 font-extrabold text-lg py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-base sm:text-lg py-4 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
                >
                  RESERVE YOUR SEAT NOW
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {/* Price Row */}
              <div className="text-center mt-3.5">
                <p className="text-xs text-[#A2B3AA] font-semibold">
                  <Zap className="inline w-3.5 h-3.5 mr-1 text-[#E9AD29]" />
                  <span className="line-through text-gray-400 mr-1.5">₹999</span>
                  <span className="text-[#E9AD29] font-black text-base mr-1">
                    ₹{price}
                  </span>
                  <span className="text-[#D8E2DC]">
                    Inc. GST · Limited Time Access!
                  </span>
                </p>
              </div>

            </div>

            {/* Bottom 3 credibility stats */}
            <div className="flex justify-around mt-5 text-center">
              <div>
                <p className="text-[#1E3A2F] font-black text-2xl tracking-tight">50,000+</p>
                <p className="text-[#4E5652] text-xs font-semibold mt-0.5">Entrepreneurs Trained</p>
              </div>
              <div>
                <p className="text-[#1E3A2F] font-black text-2xl tracking-tight">8</p>
                <p className="text-[#4E5652] text-xs font-semibold mt-0.5">Autonomous Businesses</p>
              </div>
              <div>
                <p className="text-[#1E3A2F] font-black text-2xl tracking-tight">₹1,000Cr+</p>
                <p className="text-[#4E5652] text-xs font-semibold mt-0.5">Revenue Generated</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
