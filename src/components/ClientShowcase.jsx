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
    <section className="bg-[#EDEBE4] py-14 px-0 overflow-hidden border-t border-b border-[#E2DECF]">
      <div className="text-center mb-8 px-4">
        <p className="text-[#1E3A2F] font-extrabold uppercase tracking-widest text-xs mb-1">
          Proven Industry Track Record
        </p>
        <h2 className="text-2xl md:text-4xl font-extrabold text-[#1E3A2F]">
          Trusted Across{" "}
          <span className="text-[#E9AD29]">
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
              className="bg-[#1E3A2F] border border-[#2D5645] rounded-2xl px-6 py-4 flex items-center justify-center flex-shrink-0 shadow-md"
            >
              <img
                src={item.img}
                alt={item.name}
                width="120"
                height="36"
                loading="lazy"
                className="h-8 object-contain brightness-200 contrast-125"
                onError={(e) => {
                  e.target.style.display = "none";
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
