import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Radio, ArrowUpRight, Timer, Gift, Sparkles, MessageSquare } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const MENTOR_HERO_IMAGE = "/images/rohit-singh-hero.webp";

export default function HeroSection({
  razorpayUrl,
  directCheckout = false,
  priceOverride,
  soldOut = false,
  onOpenRegister,
}) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  // Real-time ticking countdown
  const [timeLeft, setTimeLeft] = useState({
    days: 22,
    hours: 4,
    minutes: 37,
    seconds: 12,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegisterClick = () => {
    if (soldOut) return;
    if (directCheckout && razorpayUrl) {
      window.open(razorpayUrl, "_blank");
    } else {
      onOpenRegister();
    }
  };

  const formatDigit = (num) => String(num).padStart(2, '0');

  return (
    <section className="bg-[#EDEBE4] pt-8 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Announcement Tag */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[#1E3A2F] text-[#F7F5EF] text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#E9AD29] animate-pulse" />
            <span className="tracking-wider uppercase">Live Masterclass with Rohit Singh</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#1E3A2F] leading-[1.18] tracking-tight mt-4 max-w-4xl mx-auto">
            Turnover Above 5Cr? Leading Over 5 Team Members?{" "}
            <br className="hidden sm:inline" />
            <span className="text-[#E9AD29]">
              Still Trapped Handling Everything Yourself?
            </span>
          </h1>

          <p className="text-[#4E5652] text-base sm:text-lg md:text-xl font-medium mt-3 max-w-2xl mx-auto leading-relaxed">
            Transform Your Operations Into AutoPilot &amp;{" "}
            <span className="text-[#1E3A2F] font-bold">Multiply Profits With AI</span>
          </p>
        </div>

        {/* Hero Interactive Grid (Matching Reference Screenshot) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column (5 of 12 cols): Phone Mockup & Live Bonus Card */}
          <div className="lg:col-span-5 bg-[#1E3A2F] rounded-3xl p-6 sm:p-7 text-white shadow-2xl border border-[#2D5645] flex flex-col justify-between relative overflow-hidden">
            {/* Ambient Background Glow & Floating Coins */}
            <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#E9AD29] to-[#C9911C] blur-[2px] opacity-80 animate-bounce-subtle pointer-events-none flex items-center justify-center text-slate-900 font-black text-xl shadow-lg">
              ₹
            </div>
            <div className="absolute bottom-10 -left-6 w-16 h-16 rounded-full bg-gradient-to-tr from-[#E9AD29] to-[#F2B835] blur-[3px] opacity-70 pointer-events-none flex items-center justify-center text-slate-900 font-black text-2xl shadow-xl">
              ₹
            </div>

            {/* Phone Screen Container */}
            <div className="bg-[#152720] border-2 border-[#2F5846] rounded-[2rem] p-4 sm:p-5 shadow-2xl relative z-10 flex flex-col">
              
              {/* Phone Status & Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#244537]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#E9AD29] text-[#152720] flex items-center justify-center font-black text-[11px]">
                    AP
                  </div>
                  <span className="font-extrabold text-xs tracking-tight text-white">
                    AutoPilot AI
                  </span>
                </div>
                <div className="w-6 h-6 rounded-full bg-[#E9AD29] text-[#152720] flex items-center justify-center text-xs font-bold">
                  ≡
                </div>
              </div>

              {/* Webinar Headline inside phone */}
              <div className="my-4">
                <p className="text-white font-extrabold text-base sm:text-lg leading-snug">
                  Free live webinar with Rohit on{" "}
                  <span className="text-[#E9AD29]">August 30</span>.
                </p>
              </div>

              {/* Live Bonus Card inside phone */}
              <div className="bg-[#1E3A2F] border border-[#2F5846] rounded-2xl p-4 flex flex-col items-center text-center shadow-inner relative overflow-hidden">
                <div className="inline-block bg-[#E9AD29] text-[#152720] text-[10px] font-extrabold px-3 py-0.5 rounded-full mb-2 tracking-wider">
                  LIVE BONUS
                </div>
                <h3 className="text-white font-extrabold text-sm sm:text-base leading-tight mb-3">
                  Stay until the end.<br />Unlock the live bonus.
                </h3>

                {/* 3D-styled Golden Gift Box SVG */}
                <div className="my-2 relative flex items-center justify-center">
                  <div className="w-28 h-28 relative flex items-center justify-center">
                    {/* Golden box body */}
                    <div className="w-20 h-16 bg-gradient-to-br from-[#F5C754] via-[#E9AD29] to-[#C9911C] rounded-lg shadow-xl relative border border-[#FFE28A] flex items-center justify-center">
                      {/* Vertical Ribbon */}
                      <div className="w-4 h-full bg-[#FFE8A3] shadow-inner" />
                      {/* Horizontal Ribbon */}
                      <div className="h-4 w-full bg-[#FFE8A3] absolute shadow-inner" />
                    </div>
                    {/* Box Lid */}
                    <div className="absolute top-2.5 w-24 h-5 bg-gradient-to-r from-[#FCD66D] via-[#F2B835] to-[#BA8316] rounded-md shadow-md border-b border-[#A6730E]" />
                    {/* Ribbon Bow */}
                    <div className="absolute -top-1 flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-[#FFE8A3] rounded-full rotate-45 -mr-1" />
                      <div className="w-5 h-5 border-2 border-[#FFE8A3] rounded-full -rotate-45 -ml-1" />
                    </div>
                  </div>
                </div>

                {/* Mini Segmented Flip Timer */}
                <div className="grid grid-cols-4 gap-1.5 w-full max-w-[210px] my-3">
                  <div className="bg-[#152720] border border-[#2D5645] rounded-lg py-1 px-1">
                    <span className="block font-mono font-black text-sm text-white">
                      {formatDigit(timeLeft.days)}
                    </span>
                    <span className="block text-[8px] text-[#A2B3AA] uppercase">Days</span>
                  </div>
                  <div className="bg-[#152720] border border-[#2D5645] rounded-lg py-1 px-1">
                    <span className="block font-mono font-black text-sm text-white">
                      {formatDigit(timeLeft.hours)}
                    </span>
                    <span className="block text-[8px] text-[#A2B3AA] uppercase">Hrs</span>
                  </div>
                  <div className="bg-[#152720] border border-[#2D5645] rounded-lg py-1 px-1">
                    <span className="block font-mono font-black text-sm text-white">
                      {formatDigit(timeLeft.minutes)}
                    </span>
                    <span className="block text-[8px] text-[#A2B3AA] uppercase">Min</span>
                  </div>
                  <div className="bg-[#152720] border border-[#2D5645] rounded-lg py-1 px-1">
                    <span className="block font-mono font-black text-sm text-[#E9AD29]">
                      {formatDigit(timeLeft.seconds)}
                    </span>
                    <span className="block text-[8px] text-[#A2B3AA] uppercase">Sec</span>
                  </div>
                </div>

                {/* Gold Pill Button inside Phone */}
                <button
                  onClick={handleRegisterClick}
                  className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-extrabold text-xs sm:text-sm py-2.5 px-4 rounded-full flex items-center justify-between shadow-md transition-all group cursor-pointer mt-1"
                >
                  <span className="tracking-wide">Unlock my bonus</span>
                  <div className="w-6 h-6 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>

            </div>

            {/* Mentor info at bottom of card */}
            <div className="mt-4 pt-3 border-t border-[#2D5645] flex items-center gap-3">
              <img
                src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                alt="Rohit Singh"
                className="w-11 h-11 rounded-full object-cover object-top border-2 border-[#E9AD29] shadow-md"
              />
              <div className="min-w-0">
                <p className="text-white font-bold text-xs">Rohit Singh</p>
                <p className="text-[#A2B3AA] text-[10px] truncate">
                  Scaled 8 Enterprises · ₹2,500+ Cr on AutoPilot
                </p>
              </div>
            </div>

          </div>

          {/* Right Column (7 of 12 cols): Flip Countdown + Value & Q&A Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5 justify-between">
            
            {/* Top Widget: Segmented Flip Clock & Registration Card (#242324) */}
            <div className="bg-[#242324] text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#333333] flex flex-col justify-between">
              
              {/* Header Badges */}
              <div className="flex items-center justify-between mb-5">
                <div className="inline-flex items-center gap-1.5 bg-[#1B3629] text-[#75C49B] text-xs font-bold px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#46D386] animate-pulse" />
                  <span>LIVE</span>
                  <span className="text-gray-400 font-normal">·</span>
                  <span className="text-white text-[11px] uppercase tracking-wider">WEBINAR STARTS IN</span>
                </div>
              </div>

              {/* Segmented Flip Digits */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3 my-2">
                
                {/* DAYS - Sage green highlighted box */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] sm:text-xs font-extrabold text-[#152720] bg-[#E9AD29] px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5 shadow-sm">
                    DAYS
                  </span>
                  <div className="w-full bg-[#2B5341] border border-[#3D6E57] rounded-xl sm:rounded-2xl p-2 sm:p-4 text-center shadow-lg relative overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-black/40 z-10" />
                    <span className="font-mono font-black text-3xl sm:text-5xl text-white tracking-tight relative z-0">
                      {formatDigit(timeLeft.days)}
                    </span>
                  </div>
                </div>

                {/* HOURS */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    HOURS
                  </span>
                  <div className="w-full bg-[#1A191A] border border-[#2D2D2D] rounded-xl sm:rounded-2xl p-2 sm:p-4 text-center shadow-lg relative overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-black/60 z-10" />
                    <span className="font-mono font-black text-3xl sm:text-5xl text-white tracking-tight relative z-0">
                      {formatDigit(timeLeft.hours)}
                    </span>
                  </div>
                </div>

                {/* MIN */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    MIN
                  </span>
                  <div className="w-full bg-[#1A191A] border border-[#2D2D2D] rounded-xl sm:rounded-2xl p-2 sm:p-4 text-center shadow-lg relative overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-black/60 z-10" />
                    <span className="font-mono font-black text-3xl sm:text-5xl text-white tracking-tight relative z-0">
                      {formatDigit(timeLeft.minutes)}
                    </span>
                  </div>
                </div>

                {/* SEC */}
                <div className="flex flex-col items-center">
                  <span className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    SEC
                  </span>
                  <div className="w-full bg-[#1A191A] border border-[#2D2D2D] rounded-xl sm:rounded-2xl p-2 sm:p-4 text-center shadow-lg relative overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-black/60 z-10" />
                    <span className="font-mono font-black text-3xl sm:text-5xl text-[#E9AD29] tracking-tight relative z-0">
                      {formatDigit(timeLeft.seconds)}
                    </span>
                  </div>
                </div>

              </div>

              {/* Event Metadata Pills */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 my-5 text-xs text-gray-300 font-medium">
                <div className="bg-[#1A191A] border border-[#333333] px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E9AD29]" />
                  <span>{settings.aibb_event_date}</span>
                </div>
                <div className="bg-[#1A191A] border border-[#333333] px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E9AD29]" />
                  <span>{settings.aibb_event_time}</span>
                </div>
                <div className="bg-[#1A191A] border border-[#333333] px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                  <span>Live + Q&amp;A</span>
                </div>
              </div>

              {/* CTA Action Row: Signature White Pill Button & Calendar Pill */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={handleRegisterClick}
                  disabled={soldOut}
                  className="flex-1 bg-white hover:bg-[#F7F5EF] text-[#1A1918] font-black text-base sm:text-lg py-3.5 px-6 rounded-full flex items-center justify-between shadow-xl transition-all group cursor-pointer"
                >
                  <span className="tracking-wide">
                    {soldOut ? "SOLD OUT" : `Save my free seat · ₹${price}`}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#1A1918] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </button>

                <button
                  onClick={() => {
                    const title = encodeURIComponent("Auto Pilot Business AI Masterclass");
                    const details = encodeURIComponent("Scale your business and eliminate owner bottlenecks with AI. Live on Zoom.");
                    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}`, "_blank");
                  }}
                  className="bg-transparent hover:bg-white/5 border border-gray-600 text-gray-200 text-xs sm:text-sm font-semibold py-3.5 px-5 rounded-full flex items-center justify-center gap-2 transition-all whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-gray-300" />
                  <span>Add to calendar</span>
                </button>
              </div>

            </div>

            {/* Bottom Row: Golden Ochre Value Card + Ask Rohit Q&A Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Card 1: Golden Ochre Duration / Value Breakdown (#E9AD29) */}
              <div className="bg-[#E9AD29] rounded-3xl p-5 sm:p-6 text-[#1A1918] shadow-xl border border-[#D99E1F] flex flex-col justify-between">
                
                {/* Header with Circular Stopwatch Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#1A1918] text-white flex items-center justify-center shadow-md">
                    <Timer className="w-6 h-6 text-[#E9AD29]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3D2C04]">
                    Masterclass Agenda
                  </span>
                </div>

                {/* Progress Bar Breakdown */}
                <div className="space-y-3 my-2">
                  <div>
                    <div className="flex justify-between text-xs font-extrabold mb-1">
                      <span>Live Strategy</span>
                      <span>90'</span>
                    </div>
                    <div className="w-full bg-[#C9911C] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#1A1918] h-full w-[80%] rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-extrabold mb-1">
                      <span>Live Automation Demos</span>
                      <span>60'</span>
                    </div>
                    <div className="w-full bg-[#C9911C] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#1A1918] h-full w-[55%] rounded-full" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-extrabold mb-1">
                      <span>Open Founder Q&amp;A</span>
                      <span>60'</span>
                    </div>
                    <div className="w-full bg-[#C9911C] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#1A1918] h-full w-[55%] rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Bottom Total Duration */}
                <div className="mt-4 pt-3 border-t border-[#C9911C]/40">
                  <p className="text-[11px] font-bold text-[#4B3708]">
                    in total, live on August 30
                  </p>
                  <p className="font-extrabold text-3xl text-[#1A1918] tracking-tight">
                    3.5 Hours
                  </p>
                </div>

              </div>

              {/* Card 2: Ask Rohit Anything Live Q&A Card (#1E3A2F) */}
              <div className="bg-[#1E3A2F] rounded-3xl p-5 sm:p-6 text-white shadow-xl border border-[#2D5645] flex flex-col justify-between">
                
                {/* Yellow Live Q&A Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-[#E9AD29] text-[#152720] text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider">
                    LIVE Q&amp;A
                  </span>
                </div>

                {/* Mentor Photo with Circular Pattern */}
                <div className="relative flex items-center gap-3 my-2">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#E9AD29] shadow-lg shrink-0">
                    <img
                      src={settings.aibb_hero_photo || MENTOR_HERO_IMAGE}
                      alt="Rohit Singh"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-black text-sm text-white">Rohit Singh</p>
                    <p className="text-[11px] text-[#A2B3AA]">Direct Interactive Answers</p>
                  </div>
                </div>

                {/* Speech Bubbles */}
                <div className="space-y-2 my-2 text-xs">
                  {/* Attendee Bubble */}
                  <div className="bg-white text-[#1A1918] rounded-2xl rounded-tl-sm p-2.5 shadow-md">
                    <span className="text-[9px] font-extrabold uppercase text-[#758079] block">
                      FOUNDER
                    </span>
                    <p className="font-bold">Do I need any technical coding skills?</p>
                  </div>

                  {/* Rohit Reply Bubble */}
                  <div className="bg-[#152720] border border-[#2F5846] text-white rounded-2xl rounded-tr-sm p-2.5 shadow-md ml-3">
                    <span className="text-[9px] font-extrabold uppercase text-[#E9AD29] block">
                      ROHIT
                    </span>
                    <p className="font-medium text-[11px] text-[#D8E2DC]">
                      None at all. I demonstrate every automation step live.
                    </p>
                  </div>
                </div>

                {/* Bottom Headline */}
                <div className="mt-3 pt-2 border-t border-[#2D5645]">
                  <p className="font-extrabold text-base text-white">
                    Ask Rohit anything, live.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
