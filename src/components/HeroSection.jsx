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
    <section className="bg-gradient-to-b from-[#111111] to-[#1e1e1e] pt-6 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Top limited time offer banner on desktop */}
        <div className="hidden md:block bg-[#c0392b] text-white text-center py-2 px-4 rounded-lg mb-4 text-sm font-semibold tracking-wide animate-pulse">
          ⚡ LIMITED-TIME OFFER: GRAB YOUR SEAT NOW!
        </div>

        {/* Headings */}
        <div className="text-center mb-10">
          <div className="inline-block bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-black text-xs font-extrabold px-5 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            India's Biggest AI Business Masterclass
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Revenue Above 5Cr? More Than 5 Team Members?
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-2xl md:text-4xl">
              But Still Doing Everything Yourself?
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Its time to Automate Your Business &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] font-bold">
              Double Revenue With AI
            </span>
          </p>
        </div>

        {/* Content columns */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          
          {/* Left Column: Rohit Singh image & stats */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#f39c12] to-[#c0392b] rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition duration-500" />
              <div className="relative rounded-2xl overflow-hidden border border-gray-700/80 shadow-2xl bg-[#1e1e1e]">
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
              <h2 className="text-[#f39c12] text-4xl font-extrabold">
                Rohit Singh
              </h2>
              <p className="text-gray-400 text-sm mt-1 max-w-xs">
                Built &amp; managing{" "}
                <span className="text-[#f39c12] font-bold">8 businesses</span>{" "}
                generating{" "}
                <span className="text-[#f39c12] font-bold">₹2,500+ crore</span>{" "}
                in revenue
              </p>
            </div>
          </div>

          {/* Right Column: Webinar Details card */}
          <div className="flex-1 w-full max-w-md">
            <div className="flex justify-center mb-4">
              <div className="bg-[#f39c12] text-black font-extrabold text-base px-8 py-2 rounded-full shadow-lg">
                Webinar Details
              </div>
            </div>

            <div className="bg-[#252525] border border-gray-700 rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-5 mb-6">
                
                {/* Date */}
                <div className="flex items-start gap-3">
                  <Calendar className="text-[#c0392b] w-6 h-6 mt-0.5 shrink-0" />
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
                  <Clock className="text-[#c0392b] w-6 h-6 mt-0.5 shrink-0" />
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
                <div className="flex items-start gap-3 border-t border-gray-700 pt-4">
                  <Timer className="text-[#c0392b] w-6 h-6 mt-0.5 shrink-0" />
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
                <div className="flex items-start gap-3 border-t border-gray-700 pt-4">
                  <Monitor className="text-[#c0392b] w-6 h-6 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wider">
                      Online
                    </p>
                    <p className="text-white font-bold text-sm">
                      ZOOM
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              {soldOut ? (
                <button
                  disabled
                  className="w-full bg-gray-700 text-gray-300 font-extrabold text-lg py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
                >
                  🚫 SOLD OUT
                </button>
              ) : (
                <button
                  onClick={handleRegisterClick}
                  className="btn-shimmer w-full bg-gradient-to-r from-[#c0392b] to-[#e74c3c] text-white font-extrabold text-lg py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-red-700/40 hover:scale-105 flex items-center justify-center gap-2"
                >
                  REGISTER NOW
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {/* Price Row */}
              <div className="text-center mt-3">
                <p className="text-yellow-400 text-sm font-semibold">
                  <Zap className="inline w-4 h-4 mr-1" />
                  <span className="line-through text-gray-400 mr-1">₹999</span>
                  <span className="text-yellow-300 font-extrabold text-base">
                    ₹{price}
                  </span>
                  <span className="text-yellow-400">
                    {" "}Inc. GST · Limited Time Offer!
                  </span>
                </p>
              </div>

            </div>

            {/* Bottom 3 credibility stats */}
            <div className="flex justify-around mt-4 text-center">
              <div>
                <p className="text-[#f39c12] font-bold text-xl">50,000+</p>
                <p className="text-gray-400 text-xs">Entrepreneurs Trained</p>
              </div>
              <div>
                <p className="text-[#f39c12] font-bold text-xl">8</p>
                <p className="text-gray-400 text-xs">Successful Businesses</p>
              </div>
              <div>
                <p className="text-[#f39c12] font-bold text-xl">₹1,000Cr+</p>
                <p className="text-gray-400 text-xs">Revenue Generated</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
