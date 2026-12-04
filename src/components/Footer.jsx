import React from 'react';
import { Mail, MessageSquare, Lock, MapPin, Globe } from 'lucide-react';

export default function Footer({ onOpenPolicy }) {
  const currentYear = new Date().getFullYear();

  const handlePolicyClick = (e, policyKey) => {
    e.preventDefault();
    if (onOpenPolicy) {
      onOpenPolicy(policyKey);
    } else {
      window.location.hash = `#${policyKey}`;
    }
  };

  return (
    <footer className="bg-[#0B1511] border-t border-[#1E3A2F] pt-14 pb-28 sm:pb-24 px-4 sm:px-6 lg:px-8 text-[#A2B3AA] text-xs sm:text-sm">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Grid: Logo & Support info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3.5">
            <div className="flex items-center gap-3">
              <img
                src="/images/autopilot-logo.svg"
                alt="Auto Pilot Business AI"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-xs text-[#8FA197] leading-relaxed max-w-sm">
              Auto Pilot Business AI is India&apos;s leading business automation advisory, empowering thousands of MSME entrepreneurs to implement practical AI, eliminate owner dependency, and build high-growth autonomous organizations.
            </p>
            <p className="text-xs text-[#E9AD29] font-bold flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>autopilotbusinessai.com</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="font-display text-xs font-bold uppercase text-white tracking-wider">
              Legal &amp; Compliance
            </p>
            <ul className="space-y-2 text-xs text-[#8FA197]">
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePolicyClick(e, 'privacy')}
                  className="hover:text-[#E9AD29] transition text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePolicyClick(e, 'terms')}
                  className="hover:text-[#E9AD29] transition text-left cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePolicyClick(e, 'refund')}
                  className="hover:text-[#E9AD29] transition text-left cursor-pointer"
                >
                  Cancellation &amp; Refund Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={(e) => handlePolicyClick(e, 'disclaimer')}
                  className="hover:text-[#E9AD29] transition text-left cursor-pointer"
                >
                  Earnings Disclaimer
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-3">
            <p className="font-display text-xs font-bold uppercase text-white tracking-wider">
              Official Support
            </p>
            <ul className="space-y-2.5 text-xs text-[#8FA197]">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E9AD29] shrink-0" />
                <a href="mailto:support@autopilotbusinessai.com" className="text-white hover:text-[#E9AD29] transition">
                  support@autopilotbusinessai.com
                </a>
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
        <div className="p-4 rounded-2xl bg-[#152720]/80 border border-[#244537] text-[11px] text-[#8FA197] leading-relaxed">
          <p>
            <strong className="text-white">Disclaimer:</strong> This website is not a part of the Meta/Facebook or Google website, or Meta Inc./Google LLC. Additionally, this site is NOT endorsed by Google or Facebook in any way. Any business results, revenue metrics, or client case studies presented are real business examples, but individual enterprise outcomes depend on execution consistency, industry dynamics, and leadership application.
          </p>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 border-t border-[#1E3A2F] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8FA197]">
          <p>
            &copy; {currentYear} Auto Pilot Business AI (autopilotbusinessai.com). All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-[#8FA197]">
            <span className="flex items-center gap-1.5 text-[#E9AD29] font-medium">
              <Lock className="w-3.5 h-3.5 text-[#25D366]" />
              256-Bit SSL Encrypted Registration
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
