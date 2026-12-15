import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Mail } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#F7F5EF] border-t border-[#E2DECF] py-16 sm:py-24 text-[#1A1918]">
      <div className="section-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-4 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5" />
              Got Questions?
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-[#1E3A2F] leading-[1.12]">
              Frequently Addressed{" "}
              <span className="text-[#D49312] sm:text-[#E9AD29] block mt-1">
                Inquiries &amp; Answers
              </span>
            </h2>
            <p className="text-[#4E5652] text-sm sm:text-base mt-4 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Everything you need to know about the Auto Pilot Business AI Masterclass before securing your seat.
            </p>

            {/* Support mini card */}
            <div className="mt-7 bg-[#F7F5EF] border border-[#DCD7C9] rounded-2xl p-5 max-w-md mx-auto lg:mx-0 text-left shadow-sm">
              <p className="font-display font-bold text-sm text-[#1E3A2F]">
                Still need help deciding?
              </p>
              <p className="text-xs text-[#4E5652] mt-1 leading-relaxed">
                Reach out to our founder support desk directly and we&apos;ll respond promptly.
              </p>
              <a
                href="mailto:support@autopilotbusinessai.com"
                className="inline-flex items-center gap-2 mt-3 text-xs font-bold text-[#1E3A2F] hover:text-[#C98D14] transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#E9AD29]" />
                <span>support@autopilotbusinessai.com</span>
              </a>
            </div>
          </div>

          {/* Right Wide Accordion Column */}
          <div className="lg:col-span-7 space-y-3.5">
            {EVENT_DATA.faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-[#1E3A2F] border rounded-2xl overflow-hidden transition-all shadow-md text-white ${
                    isOpen ? 'border-[#E9AD29] shadow-xl' : 'border-[#2D5645] hover:border-[#E9AD29]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base pr-4 text-white leading-snug">
                      {item.q}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#E9AD29] text-[#152720] rotate-180'
                          : 'bg-[#152720] text-[#E9AD29] border border-[#2D5645]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 border-t border-[#2D5645]/80 pt-4 bg-[#193228]">
                      <p className="text-[#D8E2DC] text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
