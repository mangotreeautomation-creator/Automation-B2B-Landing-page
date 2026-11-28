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
    color: "text-cyan-400",
  },
  {
    year: "2005",
    tech: "Mobile Phones",
    quote: `"Too complicated, not meant for trade"`,
    icon: Smartphone,
    color: "text-blue-400",
  },
  {
    year: "2015",
    tech: "WhatsApp Business",
    quote: `"My B2B clients don't use messaging"`,
    icon: "whatsapp",
    color: "text-emerald-400",
  },
  {
    year: "2026",
    tech: "AutoPilot AI",
    quote: `"I am not a technical person..."`,
    icon: Bot,
    color: "text-indigo-400",
  },
];

export default function NotTechPersonSection() {
  return (
    <section className="bg-[#0F172A] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          "I Lack Technical Skills" — <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#38BDF8]">The Costly Misconception Stalling Growth</span>
        </h2>

        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          That is precisely what every traditional business owner repeated about every milestone:
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {TIMELINE.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-xl p-5 border bg-[#131D30] border-slate-700/80 hover:border-cyan-400/40 transition-colors flex flex-col items-center text-center shadow-lg"
              >
                {Icon === "whatsapp" ? (
                  <WhatsAppIcon className="w-8 h-8 mb-3" />
                ) : (
                  <Icon className={`w-8 h-8 mb-3 ${item.color}`} />
                )}
                <p className="text-2xl font-extrabold mb-1 text-slate-300">
                  {item.year}
                </p>
                <p className="font-bold text-sm mb-2 text-white">
                  {item.tech}
                </p>
                <p className="text-gray-400 text-xs italic">{item.quote}</p>
              </div>
            );
          })}
        </div>

        <p className="text-white text-xl md:text-2xl font-bold mb-8">
          Today? Try running any modern enterprise without{" "}
          <span className="text-cyan-400">computers, smartphones,</span> or{" "}
          <span className="text-cyan-400">WhatsApp.</span> Completely unthinkable, right?
        </p>

        <div className="bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-slate-950 rounded-2xl p-6 md:p-8 flex flex-col items-center gap-3 shadow-2xl shadow-cyan-500/25 max-w-xl mx-auto mb-6">
          <Bot className="w-10 h-10 text-slate-950" />
          <p className="text-slate-950 text-xl md:text-2xl font-extrabold leading-tight">
            Auto Pilot Business AI in 2026 is what WhatsApp was in 2015.
          </p>
          <p className="text-slate-900 text-sm font-semibold">
            The only strategic choice: Will you adopt systems early and dominate — or resist and struggle to survive?
          </p>
        </div>

      </div>
    </section>
  );
}
