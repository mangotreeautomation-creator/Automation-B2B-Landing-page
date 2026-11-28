import React from 'react';
import { ArrowRight, Users, Zap, Shield } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#111111] to-[#0a0a0a] py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          One Last Moment Before You Leave...
        </h2>

        <p className="text-gray-400 text-lg mb-8">
          Every minute you delay costs you more in lost efficiency, missed opportunities, and exhausting 80-hour work weeks. Your competition is already using AI.
        </p>

        <div className="bg-[#1e1e1e] border-2 border-[#f39c12] rounded-2xl p-8 mb-8 shadow-2xl shadow-yellow-900/20">
          <p className="text-gray-400 text-sm mb-2">
            {soldOut ? "All Seats Sold Out" : "Limited Seats Available"}
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-6xl font-extrabold">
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
              className="btn-shimmer block w-full bg-gradient-to-r from-[#c0392b] to-[#e74c3c] text-white font-extrabold text-xl py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-700/40 hover:scale-105 flex items-center justify-center gap-2"
            >
              YES! REGISTER NOW @ ₹{price}{" "}
              <ArrowRight className="w-6 h-6" />
            </button>
          )}

          <p className="text-gray-500 text-xs mt-3">
            ₹{price} Inc. GST · 100% Value
          </p>
        </div>

        {/* 3 bullet proofs */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Users className="text-[#f39c12] w-4 h-4" />
            <span>50,000+ Entrepreneurs Trained</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-[#f39c12] w-4 h-4" />
            <span>Live Interactive Session</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="text-[#f39c12] w-4 h-4" />
            <span>Only ₹{price} (Inc. GST)</span>
          </div>
        </div>

        {/* Footer with dual logos and copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex justify-center items-center gap-4 mb-3">
            <img
              src={settings.aibb_footer_logo}
              alt="CEOITBOX"
              width="120"
              height="40"
              loading="lazy"
              className="h-10 object-contain opacity-60"
            />
            <div className="w-px h-10 bg-white opacity-30" />
            <img
              src={settings.aibb_aibb_logo}
              alt="AI Business Breakthrough"
              width="120"
              height="40"
              loading="lazy"
              className="h-10 object-contain opacity-60"
            />
          </div>
          <p className="text-gray-600 text-xs">
            © 2025 CEOITBOX. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}
