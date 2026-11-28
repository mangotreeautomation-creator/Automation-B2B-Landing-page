import React from 'react';
import { ArrowUpRight, Users, Zap, Shield } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function FinalCTASection({ priceOverride, soldOut = false, onOpenRegister }) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  return (
    <section className="bg-gradient-to-b from-[#152720] to-[#0E1A15] py-24 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-3xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
          Ready To Put Your Business <span className="text-[#E9AD29]">On AutoPilot?</span>
        </h2>

        <p className="text-[#A2B3AA] text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Every week delayed traps you inside exhausting operational firefighting, while competitors deploy automated systems to scale faster with smaller teams.
        </p>

        <div className="bg-[#1E3A2F] border-2 border-[#E9AD29] rounded-3xl p-8 sm:p-10 mb-10 shadow-2xl relative">
          <p className="text-[#E9AD29] text-xs uppercase font-black tracking-widest mb-3">
            {soldOut ? "All Seats Sold Out" : "Limited Batch Seats Available"}
          </p>

          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="text-[#E9AD29] text-6xl sm:text-7xl font-black tracking-tight">
              ₹{price}
            </span>
            <span className="text-[#A2B3AA] text-lg font-bold self-end mb-3">
              Inc. GST
            </span>
          </div>

          {soldOut ? (
            <button
              disabled
              className="w-full bg-[#152720] text-gray-400 font-extrabold text-xl py-5 rounded-full cursor-not-allowed opacity-80"
            >
              🚫 SOLD OUT
            </button>
          ) : (
            <button
              onClick={onOpenRegister}
              className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-lg sm:text-xl py-5 px-8 rounded-full transition-all duration-300 shadow-xl shadow-[#E9AD29]/25 hover:scale-105 flex items-center justify-between group cursor-pointer"
            >
              <span className="tracking-wide">CLAIM YOUR SEAT NOW @ ₹{price}</span>
              <div className="w-9 h-9 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </button>
          )}

          <p className="text-[#A2B3AA] text-xs mt-4">
            ₹{price} Inc. GST · 100% Value Guarantee
          </p>
        </div>

        {/* 3 bullet proofs */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-[#D8E2DC] font-medium">
          <div className="flex items-center gap-2">
            <Users className="text-[#E9AD29] w-5 h-5" />
            <span>50,000+ Entrepreneurs Trained</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="text-[#E9AD29] w-5 h-5" />
            <span>Live Interactive Zoom Masterclass</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="text-[#E9AD29] w-5 h-5" />
            <span>Only ₹{price} (Inc. GST)</span>
          </div>
        </div>

        {/* Brand Logo & Copyright */}
        <div className="mt-14 pt-8 border-t border-[#2D5645]">
          <div className="flex justify-center items-center gap-4 mb-3">
            <img
              src="/images/autopilot-logo.svg"
              alt="Auto Pilot Business AI"
              className="h-10 w-auto opacity-95"
            />
          </div>
          <p className="text-[#84948C] text-xs">
            © 2026 Auto Pilot Business AI (autopilotbusinessai.com). All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}
