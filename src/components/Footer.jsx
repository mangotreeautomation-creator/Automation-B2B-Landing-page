import React from 'react';
import { Mail, MessageSquare, Lock, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1A15] border-t border-[#1E3A2F] pt-14 pb-24 sm:pb-16 px-4 sm:px-6 lg:px-8 text-[#A2B3AA] text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Grid: Logo & Support info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/autopilot-logo.svg"
                alt="Auto Pilot Business AI"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-xs text-[#84948C] leading-relaxed max-w-sm">
              Auto Pilot Business AI is India's leading business automation advisory, empowering thousands of MSME entrepreneurs to implement practical AI, eliminate owner dependency, and build high-growth autonomous organizations.
            </p>
            <p className="text-xs text-[#E9AD29] font-bold flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>autopilotbusinessai.com</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase text-white tracking-wider">
              Legal &amp; Compliance
            </p>
            <ul className="space-y-1.5 text-xs text-[#84948C]">
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: Your personal information is strictly protected and never shared or sold."); }} className="hover:text-[#E9AD29] transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms & Conditions: All tickets grant direct access to the live masterclass and accompanying resources."); }} className="hover:text-[#E9AD29] transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#refund" onClick={(e) => { e.preventDefault(); alert("Cancellation Policy: 100% money back guarantee if you find zero actionable value during the session."); }} className="hover:text-[#E9AD29] transition">
                  Cancellation &amp; Refund Policy
                </a>
              </li>
              <li>
                <a href="#disclaimer" onClick={(e) => { e.preventDefault(); alert("Disclaimer: Business results depend on diligent application of frameworks taught."); }} className="hover:text-[#E9AD29] transition">
                  Earnings Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase text-white tracking-wider">
              Official Support
            </p>
            <ul className="space-y-2 text-xs text-[#84948C]">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E9AD29] shrink-0" />
                <span className="text-white">support@autopilotbusinessai.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp VIP Support Active</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E9AD29] shrink-0 mt-0.5" />
                <span>India · Global Online Access</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer Notice */}
        <div className="p-4 rounded-2xl bg-[#152720] border border-[#244537] text-[11px] text-[#84948C] leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> This website is not a part of the Meta/Facebook or Google website, or Meta Inc./Google LLC. Additionally, this site is NOT endorsed by Google or Facebook in any way. Any business results, revenue metrics, or client case studies presented are real business examples, but individual enterprise outcomes depend on execution consistency, industry dynamics, and leadership application.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 border-t border-[#1E3A2F] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#84948C]">
          <p>
            &copy; {currentYear} Auto Pilot Business AI (autopilotbusinessai.com). All Rights Reserved. Empowering Businesses with AI Automation.
          </p>
          <div className="flex items-center gap-4 text-[#84948C]">
            <span className="flex items-center gap-1.5 text-[#E9AD29]">
              <Lock className="w-3.5 h-3.5 text-[#25D366]" />
              256-Bit SSL Encrypted Registration
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
