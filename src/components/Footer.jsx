import React from 'react';
import { Mail, MessageSquare, Shield, Lock, MapPin, ExternalLink } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050811] border-t border-white/10 pt-14 pb-28 sm:pb-20 px-4 sm:px-6 lg:px-8 text-gray-400 text-xs sm:text-sm relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gradient-to-t from-amber-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        
        {/* Top Grid: Logo & Support info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/apba-logo.svg"
                alt="Auto Pilot Business AI"
                className="h-10 w-auto object-contain drop-shadow-[0_2px_10px_rgba(245,158,11,0.2)]"
              />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              <strong className="text-gray-200">Auto Pilot Business AI</strong> is India's premier enterprise automation ecosystem, empowering thousands of MSME business owners to implement practical AI systems, eliminate founder bottleneck, and scale autonomously.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <span>Official Portal:</span>
              <a
                href="https://autopilotbusinessai.com"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-amber-300 flex items-center gap-1"
              >
                autopilotbusinessai.com <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase text-white tracking-wider border-l-2 border-amber-400 pl-2">
              Legal &amp; Policies
            </p>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Your personal information is strictly protected and never shared or sold."); }} className="hover:text-amber-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms & Conditions: All tickets grant direct access to the live masterclass and accompanying resources."); }} className="hover:text-amber-400 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#refund" onClick={(e) => { e.preventDefault(); alert("Cancellation Policy: 100% money back guarantee if you find zero actionable value during the session."); }} className="hover:text-amber-400 transition">
                  Cancellation &amp; Refund Policy
                </a>
              </li>
              <li>
                <a href="#disclaimer" onClick={(e) => { e.preventDefault(); alert("Disclaimer: Business results depend on diligent application of frameworks taught."); }} className="hover:text-amber-400 transition">
                  Earnings Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase text-white tracking-wider border-l-2 border-sky-400 pl-2">
              Direct Support
            </p>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:support@autopilotbusinessai.com" className="hover:text-white transition">
                  support@autopilotbusinessai.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>VIP Masterclass WhatsApp Community</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer Notice */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] text-gray-400 leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> This website (autopilotbusinessai.com) is not affiliated with, sponsored by, or part of Google LLC or Meta Platforms, Inc. All case studies, metrics, and business automation frameworks presented are based on real-world implementations across Rohit Singh's businesses and mentored companies. Individual results depend upon execution rigor, industry factors, and consistent operational discipline.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            &copy; {currentYear} Auto Pilot Business AI (<span className="text-amber-400/90 font-medium">autopilotbusinessai.com</span>). All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="flex items-center gap-1.5 text-emerald-400/90 font-medium">
              <Lock className="w-3.5 h-3.5" />
              256-Bit SSL Encrypted &amp; Verified Checkout
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
