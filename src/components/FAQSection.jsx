import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-[#0F172A] py-16 px-4 border-t border-slate-800/80">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Frequently Addressed <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">Inquiries &amp; Answers</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Everything you need to know about the Auto Pilot Business AI Masterclass
          </p>
        </div>

        <div className="space-y-3">
          {EVENT_DATA.faqs.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#131D30] border border-slate-700/80 rounded-xl overflow-hidden cursor-pointer hover:border-cyan-400/50 transition-colors shadow-md"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <div className="flex items-center justify-between p-5">
                <p className="text-white font-semibold text-sm md:text-base pr-4">
                  {item.q}
                </p>
                <ChevronDown
                  className={`text-[#38BDF8] w-5 h-5 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openIndex === idx && (
                <div className="px-5 pb-5 border-t border-slate-700/40 pt-3">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
