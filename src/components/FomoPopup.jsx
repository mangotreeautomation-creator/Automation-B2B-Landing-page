import React, { useState, useEffect } from 'react';

const NAMES = [
  "Rahul S.", "Priya M.", "Amit K.", "Sneha R.", "Vikram P.",
  "Neha G.", "Suresh B.", "Divya T.", "Manish J.", "Pooja A.",
  "Rajan D.", "Anjali N.", "Deepak C.", "Kavita L.", "Arjun V.",
  "Sunita H.", "Nikhil E.", "Meera F.", "Sanjay O.", "Ritika W.",
  "Rohit Q.", "Swati Z.", "Anil X.", "Nisha Y.", "Karan U."
];

const CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
  "Pune", "Ahmedabad", "Jaipur", "Kolkata", "Surat",
  "Lucknow", "Indore", "Nagpur", "Bhopal", "Vadodara"
];

const TEMPLATES = [
  (name, city) => `🎉 ${name} from ${city} registered for Auto Pilot Masterclass!`,
  (name, city) => `✅ ${name} from ${city} joined Auto Pilot Business AI`,
  (name, city) => `🔥 ${name} (${city}) just reserved a live seat!`,
  (name, city) => `💺 ${name} from ${city} claimed the limited ₹299 offer`,
  (name, city, price) => `⚡ ${name} from ${city} confirmed registration @ ₹${price}`
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function FomoPopup({ price = 299, onOpenRegister }) {
  const [text, setText] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trigger = () => {
      const name = getRandom(NAMES);
      const city = getRandom(CITIES);
      const fn = getRandom(TEMPLATES);
      setText(fn(name, city, price));
      setVisible(true);

      setTimeout(() => setVisible(false), 4000);

      const nextInterval = 15000 + Math.random() * 10000;
      setTimeout(trigger, nextInterval);
    };

    const initialTimer = setTimeout(trigger, 6000);
    return () => clearTimeout(initialTimer);
  }, [price]);

  if (!text) return null;

  return (
    <div
      onClick={onOpenRegister}
      className={`fixed left-3 md:left-4 bottom-28 md:bottom-24 z-[200] transition-all duration-500 cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="bg-[#0f172a]/95 text-white rounded-xl shadow-2xl border border-amber-500/40 px-3 py-2.5 md:px-4 md:py-3 flex items-center gap-2.5 md:gap-3 max-w-[240px] md:max-w-xs backdrop-blur-xl">
        <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-white text-[10px] md:text-sm font-black shrink-0 shadow-sm">
          AI
        </div>
        <div className="min-w-0">
          <p className="text-gray-100 text-[11px] md:text-sm font-semibold leading-tight">
            {text}
          </p>
          <p className="text-amber-400 text-[9px] md:text-xs mt-0.5 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Just now · autopilotbusinessai.com
          </p>
        </div>
      </div>
    </div>
  );
}
