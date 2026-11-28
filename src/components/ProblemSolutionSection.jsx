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
    <section className="bg-gradient-to-b from-[#0a0f1d] via-[#0d1424] to-[#070b14] py-18 px-4 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-amber-500/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-sky-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] text-black text-xs font-black px-5 py-2 rounded-full mb-4 inline-flex items-center gap-2 shadow-lg shadow-amber-500/20 uppercase tracking-wider">
            Live Demonstration Inside Auto Pilot AI
            <span className="bg-[#c0392b] text-white font-extrabold px-3 py-0.5 rounded-full flex items-center gap-1.5 text-xs">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse inline-block" />
              LIVE
            </span>
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-white mt-4 leading-tight tracking-tight">
            How To Put Your Business On{" "}
            <span className="gold-cyan-gradient-text">
              Auto Pilot &amp; Eliminate
            </span>{" "}
            The 6 Trapping Bottlenecks
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* 6 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {PROBLEMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0f172a]/95 border border-white/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:-translate-y-1 group backdrop-blur-md"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  width="400"
                  height="176"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#070b14]/90 border border-white/10 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md">
                  Bottleneck #{item.number}
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-extrabold text-base mb-3 leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-xs font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 uppercase">
                    ⚡ Auto Pilot Solution
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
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
            className="btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r from-[#c0392b] via-[#e74c3c] to-[#c0392b] text-white font-extrabold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(231,76,60,0.4)] hover:shadow-red-600/60 hover:scale-105"
          >
            CLAIM YOUR AUTO PILOT SEAT @ ₹{price} ONLY
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-gray-400 text-xs mt-2">
            <span className="line-through text-red-400">₹999</span> → ₹{price} Inc. GST · 100% Actionable AI Blueprint
          </p>
        </div>

      </div>
    </section>
  );
}
