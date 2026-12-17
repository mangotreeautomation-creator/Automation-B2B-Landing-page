import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

const SUITE_CARDS = [
  {
    num: "01",
    tag: "32+ Languages · <10s",
    title: "AiTelemate Voice AI",
    subtitle: "Answers inbound enquiries, runs qualification calls, and books appointments automatically.",
    image: "/images/suite/suite_01.webp",
  },
  {
    num: "02",
    tag: "24/7 Instant Reply",
    title: "AiWhatsappAgent",
    subtitle: "Engages every WhatsApp & Email inquiry in seconds and syncs updates live to your CRM.",
    image: "/images/suite/suite_02.webp",
  },
  {
    num: "03",
    tag: "Zero Lost Leads",
    title: "AI Automated Lead Engine",
    subtitle: "Captures Meta, Google & Form leads with auto payment recovery and daily KPI summaries.",
    image: "/images/suite/suite_03.webp",
  },
  {
    num: "04",
    tag: "Auto Staff Follow-Up",
    title: "Daily Task AI-Tracker",
    subtitle: "Tracks tasks, attendance & geo check-ins while AI auto-calls staff on pending deadlines.",
    image: "/images/suite/suite_04.webp",
  },
  {
    num: "05",
    tag: "AI Qualifies · You Close",
    title: "AI CRM Command Center",
    subtitle: "Filters raw leads via AI calls and alerts sales closers only on high-intent buyers.",
    image: "/images/suite/suite_05.webp",
  },
  {
    num: "06",
    tag: "5-Dept Connected Sync",
    title: "1-Click ERP & CRM Integration",
    subtitle: "Connects Marketing, Sales, Production, Ops & HR cleanly with Tally, Zoho & SAP.",
    image: "/images/suite/suite_06.webp",
  },
];

export default function AutomationSuiteSection({ onOpenRegister }) {
  return (
    <section className="relative bg-[#152720] bg-pine-grid py-16 sm:py-24 text-white overflow-hidden">
      <div className="section-shell">
        
        {/* Clean Concise Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 bg-[#1E3A2F] border border-[#2D5645] text-[#E9AD29] text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E9AD29]" />
            <span>One Connected AI Business System</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.18]">
            Explore The <span className="text-[#E9AD29]">Automation Suite</span> Inside The Workshop
          </h2>

          <p className="text-[#A2B3AA] mt-3 text-sm sm:text-base leading-relaxed">
            6 plug-and-play AI systems demonstrated live — from instant lead calls to daily employee accountability.
          </p>
        </div>

        {/* 6 Visual Product Cards (Short & Crisp) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {SUITE_CARDS.map((card) => (
            <article
              key={card.num}
              className="bg-[#1E3A2F] border border-[#2D5645] hover:border-[#E9AD29] rounded-3xl overflow-hidden transition-all duration-300 group shadow-xl flex flex-col hover:-translate-y-1"
            >
              {/* Product Visual Frame */}
              <div className="relative overflow-hidden bg-[#0E1A15] h-48 sm:h-52">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A2F] via-transparent to-black/25" />

                {/* Top Tag & Number */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="bg-[#152720]/90 backdrop-blur-md border border-[#E9AD29]/35 text-[#E9AD29] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {card.tag}
                  </span>
                  <span className="font-mono text-[10px] font-bold bg-[#152720]/90 border border-[#2D5645] text-white px-2.5 py-1 rounded-full">
                    #{card.num}
                  </span>
                </div>
              </div>

              {/* Short Title + 1-Line Summary */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <h3 className="font-display text-white font-bold text-lg sm:text-xl leading-snug mb-1.5 group-hover:text-[#E9AD29] transition-colors">
                  {card.title}
                </h3>
                <p className="text-[#C8D6CF] text-xs sm:text-[13px] leading-relaxed">
                  {card.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Clean CTA */}
        <div className="text-center flex flex-col items-center">
          <button
            onClick={() => onOpenRegister?.('automation_suite_cta')}
            className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-lg py-3.5 sm:py-4 px-6 sm:px-8 rounded-full flex items-center justify-between gap-3 sm:gap-4 shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
          >
            <span className="tracking-wide">SEE ALL 6 SYSTEMS LIVE THIS SUNDAY</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
          <p className="text-[#A2B3AA] text-xs mt-3.5 font-medium tabular-nums">
            <span className="line-through text-gray-400">₹{EVENT_DATA.originalPrice}</span>{" "}
            <span className="text-[#E9AD29] font-bold">FREE</span> · Live Product Walkthroughs Included
          </p>
        </div>

      </div>
    </section>
  );
}
