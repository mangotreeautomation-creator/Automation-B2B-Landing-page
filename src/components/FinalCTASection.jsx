import React from 'react';
import { ArrowRight, Users, Zap, Shield } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#0B0F19] to-[#06080F] py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Ready To Put Your Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">On AutoPilot?</span>
        </h2>

        <p className="text-gray-400 text-base md:text-lg mb-8 max-w-xl mx-auto">
          Every week delayed traps you inside exhausting operational firefighting, while competitors deploy automated systems to scale faster with smaller teams.
        </p>

        <div className="bg-[#131D30] border-2 border-cyan-400/60 rounded-2xl p-8 mb-8 shadow-2xl shadow-cyan-950/40">
          <p className="text-cyan-400 text-xs uppercase font-extrabold tracking-wider mb-2">
            {soldOut ? "All Seats Sold Out" : "Limited Batch Seats Available"}
          </p>

          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-6xl font-extrabold">
              ₹{price}
            </span>
            <span className="text-gray-400 text-lg font-semibold self-end mb-3">
              Inc. GST
            </span>
          </div>

          {soldOut ? (
            <button
              disabled
              className="block w-full bg-slate-800 text-gray-400 font-extrabold text-xl py-5 rounded-xl cursor-not-allowed flex items-center justify-center gap-2 opacity-80"
            >
              🚫 SOLD OUT
            </button>
          ) : (
            <button
              onClick={onOpenRegister}
              className="btn-shimmer block w-full bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-xl py-5 rounded-xl transition-all duration-300 shadow-xl shadow-orange-950/50 hover:shadow-[0_0_30px_rgba(255,94,54,0.45)] hover:scale-105 flex items-center justify-center gap-2"
            >
              CLAIM YOUR SEAT NOW @ ₹{price}{" "}
              <ArrowRight className="w-6 h-6" />
            </button>
          )}

          <p className="text-gray-400 text-xs mt-3">
            ₹{price} Inc. GST · 100% Value Guarantee
          </p>
        </div>

        {/* 3 bullet proofs */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <Users className="text-cyan-400 w-4 h-4" />
            <span>50,000+ Entrepreneurs Trained</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-cyan-400 w-4 h-4" />
            <span>Live Interactive Zoom Masterclass</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="text-cyan-400 w-4 h-4" />
            <span>Only ₹{price} (Inc. GST)</span>
          </div>
        </div>

        {/* Footer Brand Logo & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80">
          <div className="flex justify-center items-center gap-4 mb-3">
            <img
              src="/images/autopilot-logo.svg"
              alt="Auto Pilot Business AI"
              className="h-10 w-auto opacity-90"
            />
          </div>
          <p className="text-gray-500 text-xs">
            © 2026 Auto Pilot Business AI (autopilotbusinessai.com). All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}
