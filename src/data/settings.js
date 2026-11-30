// =========================================================================================
// 📸 MENTOR PHOTO SWITCHER (ROHIT SINGH) - 3 OPTIONS
// =========================================================================================
// File Path: src/data/settings.js
//
// KAISE SWITCH KAREIN:
// 1. Jis image ko website par dikhana ho, uska comment '//' hata dein (Uncomment karein).
// 2. Baaki dono options ke aage '//' laga dein (Comment karein).
// Note: Ek waqt par sirf 1 Option uncomment rakhein!
// =========================================================================================

// 👉 OPTION 1: Grey Suit / Blazer (Corporate Look)
// const HERO_PHOTO = "/images/mentor-opt1-suit-hero.webp";
// const MENTOR_PHOTO = "/images/mentor-opt1-suit-mentor.webp";

// 👉 OPTION 2: Black Polo T-Shirt with Glasses (Smart Tech Look)
const HERO_PHOTO = "/images/mentor-opt2-polo-hero.webp";
const MENTOR_PHOTO = "/images/mentor-opt2-polo-mentor.webp";

// 👉 OPTION 3: Black Designer Kurta with Print & Glasses (Traditional Executive Look)
// const HERO_PHOTO = "/images/mentor-opt3-kurta-hero.webp";
// const MENTOR_PHOTO = "/images/mentor-opt3-kurta-mentor.webp";

// =========================================================================================

export const DEFAULT_SETTINGS = {
  aibb_event_date: "30 August 2026 (Sun)",
  aibb_event_date_short: "Sunday, 30 August",
  aibb_event_time: "10:00 AM - 1:30 PM",
  aibb_whatsapp_link: "https://chat.whatsapp.com/BLI4siTKaga8NoaiZnZEl0",
  aibb_email_graphic_url: "",
  aibb_event_live: "true",
  aibb_hero_photo: HERO_PHOTO,
  aibb_mentor_photo: MENTOR_PHOTO,
  aibb_award_1: "/images/awards/award_1.webp",
  aibb_award_2: "/images/awards/award_2.webp",
  aibb_award_3: "/images/awards/award_3.webp",
  aibb_award_4: "/images/awards/award_4.webp",
  aibb_award_5: "/images/awards/award_5.webp",
  aibb_award_6: "/images/awards/award_6.webp",
  aibb_footer_logo: "/images/autopilot-logo.svg",
  aibb_aibb_logo: "/images/autopilot-emblem.svg",
  brand_name: "Auto Pilot Business AI",
  domain_name: "autopilotbusinessai.com",
  support_email: "support@autopilotbusinessai.com"
};

export const imgOpt = (url, width = 800, height = 0, quality = 80) => {
  if (!url) return "";
  if (url.startsWith("/") || url.startsWith("./")) return url;
  if (url.startsWith("https://wsrv.nl") || url.startsWith("http://wsrv.nl")) return url;
  const clean = url.replace("https://", "").replace("http://", "");
  return `https://wsrv.nl/?url=${clean}&w=${width}&output=webp&q=${quality}`;
};
