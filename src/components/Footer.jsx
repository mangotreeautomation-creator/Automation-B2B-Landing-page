import React from 'react';
import { Mail, Phone, MessageSquare, Shield, Lock, MapPin } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-12 pb-24 sm:pb-16 px-4 sm:px-6 lg:px-8 text-gray-400 text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Grid: Logo & Support info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-white tracking-wider font-heading">
                CEO<span className="text-red-500">IT</span>BOX
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-red-950/80 border border-red-500/40 text-amber-300 font-bold uppercase">
                Events
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              CEOITBOX is India's leading business automation advisory, empowering thousands of MSME entrepreneurs to implement practical AI, eliminate owner dependency, and build high-growth autonomous organizations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase text-white tracking-wider">
              Legal &amp; Compliance
            </p>
            <ul className="space-y-1.5 text-xs text-gray-400">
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
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase text-white tracking-wider">
              Customer Support
            </p>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>support@ceoitbox.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp Helpline: +91 98110 00000</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer Notice */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] text-gray-500 leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> This site is not a part of the Google or Facebook website, or Facebook Inc./Google LLC. Additionally, this site is NOT endorsed by Google or Facebook in any way. Any business results, revenue numbers, or case studies shown are real examples from our businesses and client companies, but individual results may vary depending on execution, market conditions, and consistency.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {currentYear} CEOITBOX. All Rights Reserved. Empowering Businesses with AI Automation.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              256-Bit SSL Encrypted Checkout
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
