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
  (name, city) => `🎉 ${name} from ${city} just secured a seat!`,
  (name, city) => `✅ ${name} (${city}) enrolled in AutoPilot AI`,
  (name, city) => `🔥 ${name} from ${city} joined the Masterclass!`,
  (name, city) => `💺 ${name} (${city}) confirmed their reservation`,
  (name, city, price) => `⚡ ${name} from ${city} enrolled for ₹${price}`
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
      <div className="bg-[#0F172A] rounded-xl shadow-2xl border border-cyan-500/30 px-3 py-2.5 md:px-4 md:py-3 flex items-center gap-2.5 md:gap-3 max-w-[240px] md:max-w-xs backdrop-blur-md">
        <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#38BDF8] flex items-center justify-center text-slate-950 text-[10px] md:text-sm font-black shrink-0 shadow-md">
          AP
        </div>
        <div className="min-w-0">
          <p className="text-white text-[11px] md:text-sm font-semibold leading-tight">
            {text}
          </p>
          <p className="text-cyan-400/80 text-[9px] md:text-xs mt-0.5 font-medium">
            Just now · autopilotbusinessai.com
          </p>
        </div>
      </div>
    </div>
  );
}
