import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-[#EDEBE4] py-20 px-4 sm:px-6 lg:px-8 text-[#1A1918]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A2F]">
            Frequently Addressed <span className="text-[#E9AD29]">Inquiries &amp; Answers</span>
          </h2>
          <p className="text-[#4E5652] text-sm sm:text-base mt-2">
            Everything you need to know about the Auto Pilot Business AI Masterclass
          </p>
        </div>

        <div className="space-y-4">
          {EVENT_DATA.faqs.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl overflow-hidden cursor-pointer hover:border-[#E9AD29] transition-all shadow-lg text-white"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <div className="flex items-center justify-between p-5 sm:p-6">
                <p className="font-extrabold text-sm sm:text-base pr-4 text-white">
                  {item.q}
                </p>
                <div className={`w-8 h-8 rounded-full bg-[#152720] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  openIndex === idx ? "rotate-180" : ""
                }`}>
                  <ChevronDown className="text-[#E9AD29] w-4 h-4" />
                </div>
              </div>

              {openIndex === idx && (
                <div className="px-5 sm:px-6 pb-6 border-t border-[#2D5645] pt-4">
                  <p className="text-[#D8E2DC] text-sm sm:text-base leading-relaxed">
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
