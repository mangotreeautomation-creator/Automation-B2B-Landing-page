import React from 'react';
import { ArrowRight } from 'lucide-react';

const formatImg = (url) =>
  `https://wsrv.nl/?url=${url.replace("https://", "")}&w=800&output=webp&q=75`;

const PROBLEMS = [
  {
    number: "01",
    title: "Everything Depends on You",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/e3d1638fe_generated_image.png"
    ),
    solution:
      "The exact 3-step framework (Purpose-People-Process) that lets businesses run without the owner – see how Rohit did it across 8 businesses.",
  },
  {
    number: "02",
    title: "Employees Don't Follow Any Process",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/12589d0f7_generated_image.png"
    ),
    solution:
      "How to create SOPs (Standard Operating Procedures) using AI in minutes that actually get followed – with real examples.",
  },
  {
    number: "03",
    title: "You're Doing Marketing but Not Getting Results",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/2aa75ab2e_generated_image.png"
    ),
    solution:
      "How to generate leads, create content, and build marketing systems that run automatically – real case study: ₹17.6 Cr sales in 3 months using automated WhatsApp marketing.",
  },
  {
    number: "04",
    title: "Cashflow is Always Tight (Despite Good Revenue)",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/a6ec032b3_generated_image.png"
    ),
    solution:
      "How to use AI to track cash flow, recover payments, and get financial clarity using these systems.",
  },
  {
    number: "05",
    title: "Your Team is in Chaos",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/506576843_generated_image.png"
    ),
    solution:
      "How to hire, train, and manage teams using AI systems that make everyone accountable – without you micromanaging.",
  },
  {
    number: "06",
    title: "You Don't Have Freedom of Time",
    image: formatImg(
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/024b3678b_generated_image.png"
    ),
    solution:
      "Automate all your tasks using AI processes so your business can run smoothly on autopilot.",
  },
];

export default function ProblemSolutionSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#111111] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-black text-sm font-bold px-5 py-1.5 rounded-full mb-4 inline-flex items-center gap-2">
            I Will Show You{" "}
            <span className="bg-[#c0392b] text-white font-extrabold px-3 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse inline-block" />
              LIVE
            </span>
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 leading-tight">
            How To Use{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b]">
              AI To Solve Business Problems
            </span>{" "}
            Keeping You Trapped
          </h2>

          <div className="w-16 h-1 bg-[#c0392b] mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {PROBLEMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1a1a1a] border border-gray-700/60 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-[#c0392b]/60 hover:shadow-[0_0_24px_rgba(192,57,43,0.35)] hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  width="400"
                  height="176"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Problem {item.number}
                </div>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-extrabold text-base mb-3 leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-[10px] font-extrabold tracking-widest bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-transparent bg-clip-text uppercase">
                    ⚡ Solution
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Registration button */}
        <div className="text-center">
          <button
            onClick={onOpenRegister}
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#c0392b] to-[#e74c3c] text-white font-extrabold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-red-700/50 hover:scale-105"
          >
            REGISTER @ ₹{price} ONLY
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-gray-500 text-xs mt-2">
            <span className="line-through">₹999</span> → ₹{price} Inc. GST · Limited seats available.
          </p>
        </div>

      </div>
    </section>
  );
}
