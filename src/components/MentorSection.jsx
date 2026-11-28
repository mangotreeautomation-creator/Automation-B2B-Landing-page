import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

const STATS = [
  {
    label: "Built",
    value: "8 businesses across exports, tech, manufacturing and real estate",
  },
  {
    label: "Revenue",
    value: "₹1050+ Crore empire from a small agarbatti business",
  },
  {
    label: "Global",
    value: "Supplies to Walmart, Costco, Carrefour, Tesco in 50+ countries",
  },
  { label: "Impact", value: "Employs 2,500+ families" },
  { label: "Training", value: "50,000+ entrepreneurs trained across India" },
];

export default function MentorSection({ priceOverride, onOpenRegister }) {
  const price = priceOverride ?? 299;

  return (
    <section className="bg-[#181818] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Meet Your <span className="text-[#f39c12]">Mentor</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Mentor Photo */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <img
              src={DEFAULT_SETTINGS.aibb_mentor_photo}
              alt="Rohit Singh"
              width="256"
              height="320"
              loading="lazy"
              decoding="async"
              className="w-64 h-80 rounded-2xl object-cover object-top shadow-2xl border border-gray-700"
            />
            <p className="text-[#f39c12] font-extrabold text-2xl mt-4 text-center md:text-left">
              Rohit Singh
            </p>
            <p className="text-gray-400 text-sm text-center md:text-left">
              Founder, CEOITBOX
            </p>
          </div>

          {/* Bio pillars */}
          <div className="flex-1 space-y-6">
            
            {/* The Business Empire */}
            <div className="bg-[#252525] border border-gray-700 rounded-xl p-5">
              <h3 className="text-[#f39c12] font-bold text-lg mb-3">
                The Business Empire:
              </h3>
              <div className="space-y-2">
                {STATS.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-[#c0392b] font-bold text-sm w-16 shrink-0">
                      {item.label}:
                    </span>
                    <span className="text-gray-300 text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* The Dark Period */}
            <div className="bg-[#1e1e1e] border-l-4 border-[#c0392b] pl-4 py-3 rounded-r-xl">
              <h3 className="text-white font-bold mb-2">The Dark Period:</h3>
              <p className="text-gray-400 text-sm">
                Before the breakthrough, Rohit lost ₹9+ crore, nearly went bankrupt, and worked himself to diabetes and insulin dependency. He knows what it feels like to be trapped.
              </p>
            </div>

            {/* The Turning Point */}
            <div className="bg-[#1e1e1e] border-l-4 border-[#f39c12] pl-4 py-3 rounded-r-xl">
              <h3 className="text-[#f39c12] font-bold mb-2">The Turning Point:</h3>
              <p className="text-gray-300 text-sm">
                He discovered that <strong>AI + Systems = Freedom</strong>. Not just theory — he rebuilt his entire empire using these principles. Now he trains 50,000+ entrepreneurs across India to do the same.
              </p>
            </div>

            {/* Register CTA */}
            <div className="text-center md:text-left">
              <button
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c0392b] to-[#e74c3c] hover:from-[#e74c3c] hover:to-[#c0392b] text-white font-extrabold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:scale-105"
              >
                REGISTER @ ₹{price} — LEARN FROM ROHIT{" "}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
