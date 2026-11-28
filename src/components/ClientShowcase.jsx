import React from 'react';

const CLIENTS = [
  {
    name: "Lotus",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Lotus-e1755578110565.png",
  },
  {
    name: "Meena Bazar",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Meena-Bazar-e1755578080459.png",
  },
  {
    name: "Rajmandir",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Rajmandir-e1755578049919.png",
  },
  {
    name: "Tejoo",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Tejoo-e1755578007427.png",
  },
  {
    name: "Honda",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Honda-e1750853085989.png",
  },
  {
    name: "Anmol",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Anmol-e1750853121312.png",
  },
  {
    name: "Bika",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Bika-e1750853153191.png",
  },
  {
    name: "Monto",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Monto-e1750853181571.png",
  },
  {
    name: "Okaya",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Okaya-e1750853204462.png",
  },
  {
    name: "Suzuki",
    img: "https://ceoitbox.com/wp-content/uploads/2025/06/Logo-Suzuki1-e1750852021681.png",
  },
  {
    name: "Action Tesa",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Action-Tesa-e1755578321470.png",
  },
  {
    name: "Advance",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Advance-e1755578284435.png",
  },
  {
    name: "Aludecor",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Aludecor-e1755578235354.png",
  },
  {
    name: "Bikano",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-Bikano-e1755578192695.png",
  },
  {
    name: "KR Mangalam",
    img: "https://ceoitbox.com/wp-content/uploads/2025/08/Logo-KR-MAngalam-e1755578156511.png",
  },
];

const REPEATED_CLIENTS = [...CLIENTS, ...CLIENTS];

export default function ClientShowcase() {
  return (
    <section className="bg-[#090D16] py-10 px-0 overflow-hidden border-t border-b border-slate-800/80">
      <div className="text-center mb-6 px-4">
        <p className="text-cyan-400 font-bold uppercase tracking-widest text-xs mb-1">
          Proven Industry Track Record
        </p>
        <h2 className="text-xl md:text-2xl font-extrabold text-white">
          Trusted Across{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
            Scaled Indian Business Enterprises
          </span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-8 items-center"
          style={{
            animation: "marquee-clients 30s linear infinite",
            width: "max-content",
          }}
        >
          {REPEATED_CLIENTS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#131D30] border border-slate-700/80 rounded-xl px-5 py-3 flex items-center justify-center flex-shrink-0 shadow-sm"
            >
              <img
                src={item.img}
                alt={item.name}
                width="120"
                height="36"
                loading="lazy"
                className="h-9 object-contain opacity-80 filter brightness-125"
                onError={(e) => {
                  const parent = e.target.parentElement;
                  e.target.style.display = "none";
                  const span = document.createElement("span");
                  span.textContent = item.name;
                  span.className = "text-sm font-semibold text-gray-300 px-2";
                  parent.appendChild(span);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-clients {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
