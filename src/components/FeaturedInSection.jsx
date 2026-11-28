import React from 'react';

const formatImg = (url) =>
  `https://wsrv.nl/?url=${url.replace("https://", "")}&h=80&output=webp&q=80`;

const LOGOS = [
  {
    name: "Rotary",
    img: formatImg("https://ceoitbox.com/wp-content/uploads/2025/06/rotary-logo-png-transparent-2048x767.png"),
  },
  {
    name: "BNI",
    img: formatImg("https://ceoitbox.com/wp-content/uploads/2025/06/bni-logo_brandlogos.net_vdxgj-1.png"),
  },
  {
    name: "TEDx",
    img: formatImg("https://ceoitbox.com/wp-content/uploads/2025/06/tedx-logo-1.png"),
  },
  {
    name: "Entrepreneurs Organization",
    img: formatImg("https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/9a05f78d5_6dc16989-41ba-4e70-a7cb-9e686af2d1d5.png"),
  },
  {
    name: "JITO International",
    img: formatImg("https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/3417663f2_Untitleddesign11.png"),
  },
  {
    name: "Zee News",
    img: formatImg("https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/826cf63d8_Untitleddesign10.png"),
  },
];

const REPEATED_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS];

export default function FeaturedInSection() {
  return (
    <section className="bg-[#0B101D] py-6 border-t border-b border-slate-800/80 overflow-hidden">
      <p className="text-center text-cyan-400/90 text-xs font-bold uppercase tracking-widest mb-4">
        Prominently Featured Across National Platforms
      </p>

      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-12 items-center"
          style={{
            animation: "marquee-featured 30s linear infinite",
            width: "max-content",
          }}
        >
          {REPEATED_LOGOS.map((item, idx) => (
            <img
              key={idx}
              src={item.img}
              alt={item.name}
              width="120"
              height="40"
              loading="lazy"
              className="h-10 object-contain featured-logo"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-featured {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .featured-logo {
          opacity: 0.6;
          filter: grayscale(1) brightness(1.6);
          transition: opacity 0.3s, filter 0.3s;
        }
        .featured-logo:hover {
          opacity: 1;
          filter: none;
        }
      `}</style>
    </section>
  );
}
