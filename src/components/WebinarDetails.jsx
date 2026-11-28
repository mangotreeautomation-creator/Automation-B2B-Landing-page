import React from 'react';
import { Calendar, Clock, Monitor, Globe, Award, ShieldCheck } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export default function WebinarDetails() {
  const details = [
    {
      icon: Calendar,
      label: "DATE",
      value: EVENT_DATA.date,
      sub: "Live Sunday Session",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20"
    },
    {
      icon: Clock,
      label: "TIME",
      value: EVENT_DATA.time,
      sub: "3.5 Hours of Power Insights",
      color: "text-red-400",
      bg: "bg-red-500/10 border-red-500/20"
    },
    {
      icon: Monitor,
      label: "VENUE",
      value: EVENT_DATA.platform,
      sub: "Direct Zoom Access Link",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      icon: Globe,
      label: "LANGUAGE",
      value: EVENT_DATA.language,
      sub: "Zero Technical Jargon",
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20"
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {details.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-3.5 sm:p-4 rounded-xl border backdrop-blur-md transition-all duration-300 hover:scale-[1.02] ${item.bg}`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.color}`} />
                <span className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase">
                  {item.label}
                </span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-white leading-tight">
                {item.value}
              </p>
              <p className="text-[11px] text-gray-400 mt-1 truncate">
                {item.sub}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
