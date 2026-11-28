import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: "I'm not tech-savvy. Will I understand this?",
    a: "If you can use WhatsApp, you can use AI. Rohit explains everything in simple language with live demos. No coding. No jargon.",
  },
  {
    q: "Will there be a replay?",
    a: "This is live-only with Q&A. You must attend to get the full benefit. No replay will be shared.",
  },
  {
    q: "Is this only for big businesses?",
    a: "No. Whether you're at ₹20 lakh or ₹20 crore revenue, these principles work. The chaos is the same — just a different scale.",
  },
  {
    q: "What if I can't attend the full 3 hours?",
    a: "We recommend attending completely, but you can join even if slightly late. The Q&A is at the end, so stay till then for maximum value.",
  },
  {
    q: "Will you share tools and prompts?",
    a: "You'll see multiple AI tools demonstrated live. The focus is on understanding WHAT to automate and HOW — tools are just the medium.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-[#181818] py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Questions? <span className="text-[#f39c12]">We Have Answers.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1e1e1e] border border-gray-700 rounded-xl overflow-hidden cursor-pointer hover:border-gray-500 transition-colors"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <div className="flex items-center justify-between p-5">
                <p className="text-white font-semibold text-sm md:text-base pr-4">
                  {item.q}
                </p>
                <ChevronDown
                  className={`text-[#f39c12] w-5 h-5 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </div>

              {openIndex === idx && (
                <div className="px-5 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">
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
