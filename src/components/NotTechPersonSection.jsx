import React from 'react';
import { Monitor, Smartphone, Bot } from 'lucide-react';

function WhatsAppIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        d="M23.472 8.516A10.185 10.185 0 0 0 16.01 5.5C10.733 5.5 6.44 9.793 6.44 15.07c0 1.696.443 3.352 1.287 4.812L6.375 26.5l6.756-1.772a10.22 10.22 0 0 0 4.879 1.244h.004c5.277 0 9.57-4.293 9.57-9.57 0-2.558-.996-4.96-2.812-6.886zm-7.462 14.724h-.003a8.49 8.49 0 0 1-4.329-1.184l-.31-.185-3.217.844.859-3.138-.203-.322a8.472 8.472 0 0 1-1.3-4.485c0-4.685 3.813-8.498 8.503-8.498 2.27 0 4.402.885 6.005 2.491a8.44 8.44 0 0 1 2.488 5.998c-.002 4.688-3.815 8.479-8.493 8.479zm4.661-6.355c-.256-.128-1.514-.747-1.748-.832-.235-.086-.406-.128-.577.128-.17.256-.66.832-.81 1.003-.148.17-.298.192-.554.064-.256-.128-1.082-.399-2.06-1.27-.762-.679-1.275-1.518-1.424-1.774-.149-.256-.016-.394.112-.521.115-.115.256-.299.384-.448.128-.15.17-.256.256-.427.085-.17.042-.32-.022-.448-.064-.128-.577-1.39-.79-1.903-.208-.5-.42-.432-.577-.44l-.491-.008c-.171 0-.449.064-.684.32-.235.256-.896.875-.896 2.134s.917 2.476 1.045 2.647c.128.17 1.804 2.753 4.37 3.86.61.263 1.086.42 1.457.538.612.195 1.17.167 1.61.101.491-.073 1.514-.619 1.727-1.218.213-.598.213-1.112.149-1.218-.064-.107-.235-.17-.491-.299z"
        fill="white"
      />
    </svg>
  );
}

const TIMELINE = [
  {
    year: "1995",
    tech: "Computers",
    quote: `"I'll stick to my paper registers"`,
    icon: Monitor,
    color: "text-[#E9AD29]",
    featured: false,
  },
  {
    year: "2005",
    tech: "Mobile Phones",
    quote: `"Too complicated, not meant for trade"`,
    icon: Smartphone,
    color: "text-[#E9AD29]",
    featured: false,
  },
  {
    year: "2015",
    tech: "WhatsApp Business",
    quote: `"My B2B clients don't use messaging"`,
    icon: "whatsapp",
    color: "text-[#25D366]",
    featured: false,
  },
  {
    year: "2026",
    tech: "AutoPilot AI",
    quote: `"I am not a technical person..."`,
    icon: Bot,
    color: "text-[#E9AD29]",
    featured: true,
  },
];

export default function NotTechPersonSection() {
  return (
    <section className="bg-cream-grid py-16 sm:py-24 text-[#1A1918]">
      <div className="section-shell text-center">
        
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A2F] mb-4 leading-tight">
          &ldquo;I Lack Technical Skills&rdquo; —{" "}
          <span className="text-[#D49312] sm:text-[#E9AD29]">
            The Costly Misconception Stalling Growth
          </span>
        </h2>

        <p className="text-[#4E5652] text-sm sm:text-lg mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
          That is precisely what every traditional business owner repeated about every milestone:
        </p>

        {/* Timeline Cards with subtle connector */}
        <div className="relative mb-10 sm:mb-12">
          <div className="hidden md:block absolute top-1/2 left-10 right-10 h-[2px] bg-[#D5CFC0] -translate-y-1/2 z-0" />

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {TIMELINE.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 border transition-all duration-300 flex flex-col items-center text-center shadow-xl text-white hover:-translate-y-1 ${
                    item.featured
                      ? 'bg-gradient-to-b from-[#1E3A2F] to-[#13261E] border-2 border-[#E9AD29] ring-4 ring-[#E9AD29]/15'
                      : 'bg-[#1E3A2F] border-[#2D5645] hover:border-[#E9AD29]'
                  }`}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#152720] border border-[#2D5645] flex items-center justify-center mb-2.5 sm:mb-3.5 shadow-inner">
                    {Icon === "whatsapp" ? (
                      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                    ) : (
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${item.color}`} />
                    )}
                  </div>
                  <p className="font-display text-xl sm:text-3xl font-bold mb-1 text-[#E9AD29] tabular-nums">
                    {item.year}
                  </p>
                  <p className="font-display font-bold text-xs sm:text-sm mb-1.5 sm:mb-2 text-white">
                    {item.tech}
                  </p>
                  <p className="text-[#A2B3AA] text-[11px] sm:text-xs italic leading-relaxed">{item.quote}</p>
                  {item.featured && (
                    <span className="mt-2.5 sm:mt-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#E9AD29] text-[#152720] px-2.5 py-0.5 rounded-full">
                      Now Happening
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="font-display text-[#1E3A2F] text-xl sm:text-2xl font-extrabold mb-8 max-w-3xl mx-auto leading-snug">
          Today? Try running any modern enterprise without{" "}
          <span className="text-[#C98D14]">computers, smartphones,</span> or{" "}
          <span className="text-[#C98D14]">WhatsApp.</span> Completely unthinkable, right?
        </p>

        <div className="bg-gradient-to-r from-[#E9AD29] to-[#F2B835] text-[#152720] rounded-3xl px-6 py-6 md:px-10 md:py-7 flex flex-col sm:flex-row items-center justify-center gap-4 shadow-xl border border-[#D49312] max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#152720] text-[#E9AD29] flex items-center justify-center shadow-md shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <p className="font-display text-[#152720] text-lg md:text-2xl font-black leading-tight text-center sm:text-left">
            Auto Pilot Business AI in 2026 is what WhatsApp was in 2015.
          </p>
        </div>

      </div>
    </section>
  );
}
