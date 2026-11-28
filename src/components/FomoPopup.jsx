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
      <div className="bg-[#1E3A2F] rounded-2xl shadow-2xl border border-[#2D5645] px-3.5 py-3 flex items-center gap-3 max-w-[260px] md:max-w-xs backdrop-blur-md text-white">
        <div className="w-8 h-8 rounded-full bg-[#E9AD29] text-[#152720] flex items-center justify-center text-xs font-black shrink-0 shadow-md">
          AP
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs font-bold leading-tight">
            {text}
          </p>
          <p className="text-[#E9AD29] text-[10px] mt-0.5 font-semibold">
            Just now · autopilotbusinessai.com
          </p>
        </div>
      </div>
    </div>
  );
}
