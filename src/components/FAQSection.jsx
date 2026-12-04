import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#EDEBE4] py-20 px-4 sm:px-6 lg:px-8 text-[#1A1918]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] text-[#E9AD29] text-[11px] font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-3 shadow-sm">
            <HelpCircle className="w-3.5 h-3.5" />
            Got Questions?
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#1E3A2F] leading-tight">
            Frequently Addressed <span className="text-[#D49312] sm:text-[#E9AD29]">Inquiries &amp; Answers</span>
          </h2>
          <p className="text-[#4E5652] text-sm sm:text-base mt-2.5">
            Everything you need to know about the Auto Pilot Business AI Masterclass
          </p>
        </div>

        <div className="space-y-3.5">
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
    </section>
  );
}
