import React from 'react';
import { ArrowRight, Users, Zap, Shield, Sparkles } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#0a0f1d] via-[#060913] to-[#04060c] py-20 px-4 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-gradient-to-r from-amber-500/10 via-red-500/10 to-sky-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          The Final Decision For Your Business
        </div>

        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          One Last Moment Before You Leave...
        </h2>

        <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
          Every day you run without autonomous systems costs you valuable profit, missed opportunities, and exhausting 70-hour workweeks. Your smartest competitors are already adopting AI automation.
        </p>

        <div className="bg-[#0f172a]/90 border-2 border-amber-500/60 rounded-2xl p-8 mb-8 shadow-2xl shadow-amber-500/10 backdrop-blur-xl">
          <p className="text-amber-400 font-semibold text-sm mb-2">
            {soldOut ? "All Seats Sold Out" : "⚡ Limited High-Value Seats Remaining"}
          </p>

          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-[#f5d07a] text-6xl font-black">
              ₹{price}
            </span>
            <span className="text-gray-400 text-lg font-semibold self-end mb-3">
              Inc. GST
            </span>
          </div>

          {soldOut ? (
            <button
              disabled
              className="block w-full bg-gray-700 text-gray-300 font-extrabold text-xl py-5 rounded-xl cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
            >
              🚫 SOLD OUT
            </button>
          ) : (
            <button
              onClick={onOpenRegister}
              className="btn-shimmer block w-full bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#c0392b] text-white font-extrabold text-xl py-5 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(231,76,60,0.4)] hover:shadow-red-600/60 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              PUT MY BUSINESS ON AUTO PILOT @ ₹{price}{" "}
              <ArrowRight className="w-6 h-6" />
            </button>
          )}

          <p className="text-gray-400 text-xs mt-3">
            ₹{price} Inc. GST · 100% Value Guarantee · Direct Zoom Access
          </p>
        </div>

        {/* 3 bullet proofs */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <Users className="text-amber-400 w-4 h-4" />
            <span>50,000+ Business Leaders Mentored</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-amber-400 w-4 h-4" />
            <span>3.5 Hours Live Interactive Intensive</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="text-amber-400 w-4 h-4" />
            <span>Zero Coding / Technical Jargon Required</span>
          </div>
        </div>

        {/* Footer with Auto Pilot Business AI official brand marks */}
        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-4">
            <img
              src="/images/apba-logo.svg"
              alt="Auto Pilot Business AI"
              width="160"
              height="45"
              loading="lazy"
              className="h-10 object-contain drop-shadow"
            />
            <div className="hidden sm:block w-px h-8 bg-white/20" />
            <img
              src="/images/apba-badge.svg"
              alt="Auto Pilot Business AI Masterclass"
              width="180"
              height="45"
              loading="lazy"
              className="h-9 object-contain drop-shadow"
            />
          </div>
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Auto Pilot Business AI (<span className="text-amber-400">autopilotbusinessai.com</span>). All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}
