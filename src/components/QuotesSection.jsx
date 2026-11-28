import React from 'react';
import { imgOpt } from '../data/settings';

const LEADERS = [
  {
    quote: "Mark my words, AI will be far more dangerous than nukes.",
    name: "Elon Musk",
    title: "World's Richest Man",
    img: "https://media.base44.com/images/public/69a179956c858b71654d7501/626f75a5f_image.png",
    accent: "#f5d07a",
  },
  {
    quote:
      "Agar Koi Aadmi 2026 Me AI Ka Business Nahi Kar Rha, To Wo Koi Business Nahi Kar Rha!",
    name: "Vijay Shekhar Sharma",
    title: "Founder — Paytm",
    img: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/056a36a73_image.png",
    accent: "#25d366",
    objectPosition: "center top",
  },
  {
    quote: "AI won't replace you — but the person using AI will.",
    name: "Jensen Huang",
    title: "CEO — NVIDIA",
    img: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/5d6a05c84_image.png",
    accent: "#76b900",
  },
];

export default function QuotesSection() {
  return (
    <section className="bg-gradient-to-b from-[#070b14] to-[#0a0f1d] py-14 px-4 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <p className="text-amber-400 font-extrabold uppercase tracking-widest text-xs mb-2">
            Global Industry Consensus
          </p>
          <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">
            The World's Most Powerful Leaders{" "}
            <span className="text-[#f5d07a]">
              Agree On One Thing
            </span>
          </h2>
          <p className="text-gray-300 mt-2 text-sm max-w-xl mx-auto">
            AI is not the future — it is happening right now. Companies on Auto Pilot will thrive; those doing manual work will fall behind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LEADERS.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#0f172a]/90 border border-white/10 rounded-2xl flex flex-col items-center text-center shadow-xl overflow-visible transition-all duration-300 hover:border-amber-400/60 hover:shadow-2xl backdrop-blur-md"
              style={{ "--accent": item.accent }}
            >
              <div
                className="w-full h-1.5 rounded-t-2xl transition-all duration-300 group-hover:h-2"
                style={{ background: item.accent }}
              />

              <div className="mt-6 transition-transform duration-300 group-hover:-translate-y-3 group-hover:scale-110 z-10">
                <img
                  src={imgOpt(item.img, 160, 0, 80)}
                  alt={item.name}
                  width="80"
                  height="80"
                  loading="lazy"
                  className="w-20 h-20 rounded-full object-cover border-4 mx-auto shadow-lg transition-all duration-300"
                  style={{
                    borderColor: item.accent,
                    objectPosition: item.objectPosition || "center top",
                  }}
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=333&color=fff&size=80`;
                  }}
                />
              </div>

              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{ background: item.accent }}
              />

              <div className="px-5 pb-6 pt-3 flex flex-col flex-1">
                <span
                  className="text-3xl leading-none font-serif mb-1"
                  style={{ color: item.accent }}
                >
                  "
                </span>
                <p className="text-white text-sm font-semibold leading-snug flex-1">
                  {item.quote}
                </p>
                <div className="mt-4 border-t border-gray-700 pt-3">
                  <p className="font-extrabold text-white text-sm">{item.name}</p>
                  <p className="text-gray-400 text-xs">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 text-center">
          <p className="text-gray-300 text-base font-semibold">
            The question is —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8a84b] via-[#f5d07a] to-[#c8a84b] font-extrabold">
              are YOU going to be the one using AI, or the one replaced by it?
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
