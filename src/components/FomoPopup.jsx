import React, { useState, useEffect } from 'react';

const NAMES = [
  "Rahul S.", "Priya M.", "Amit K.", "Sneha R.", "Vikram P.",
  "Neha G.", "Suresh B.", "Divya T.", "Manish J.", "Pooja A.",
  "Rajan D.", "Anjali N.", "Deepak C.", "Kavita L.", "Arjun V."
];

const CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
  "Pune", "Ahmedabad", "Jaipur", "Kolkata", "Surat"
];

const TEMPLATES = [
  (name, city) => `${name} from ${city} just claimed a free seat!`,
  (name, city) => `${name} (${city}) registered for This Sunday`,
  (name, city) => `${name} from ${city} joined the Free AI Workshop`,
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function FomoPopup({ onOpenRegister }) {
  const [text, setText] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let showTimer;
    let hideTimer;
    const trigger = () => {
      const name = getRandom(NAMES);
      const city = getRandom(CITIES);
      const fn = getRandom(TEMPLATES);
      setText(fn(name, city));
      setVisible(true);

      hideTimer = setTimeout(() => setVisible(false), 4500);
      showTimer = setTimeout(trigger, 18000 + Math.random() * 10000);
    };

    showTimer = setTimeout(trigger, 9000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!text) return null;

  return (
    <div
      onClick={() => onOpenRegister('fomo_popup')}
      className={`hidden sm:block fixed left-5 bottom-24 z-40 transition-all duration-300 cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="bg-[#152720] rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.35)] border border-[#E9AD29]/45 px-4 py-3 flex items-center gap-3 max-w-[290px] text-white hover:border-[#E9AD29] transition-colors">
        <div className="w-8 h-8 rounded-full bg-[#E9AD29] text-[#152720] flex items-center justify-center text-[11px] font-bold shrink-0 shadow-sm">
          AP
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs font-semibold leading-snug">
            {text}
          </p>
          <p className="text-[#E9AD29] text-[10px] mt-0.5 font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] inline-block" />
            <span>Just now · autopilotbusinessai.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}
