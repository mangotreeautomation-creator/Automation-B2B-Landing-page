// =========================================================================================
// 📸 MENTOR PHOTO SWITCHER (SANDEEP SINGH) - OPTIONS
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
// const HERO_PHOTO = "/images/mentor-opt2-polo-hero.webp";
// const MENTOR_PHOTO = "/images/mentor-opt2-polo-mentor.webp";

// 👉 OPTION 3: Black Designer Kurta with Print & Glasses (Traditional Executive Look)
// const HERO_PHOTO = "/images/mentor-opt3-kurta-hero.webp";
// const MENTOR_PHOTO = "/images/mentor-opt3-kurta-mentor.webp";

// 👉 OPTION 4: Grey Blazer Studio Executive Portrait
// const HERO_PHOTO = "/images/mentor-opt4-studio-hero.webp";

// 👉 OPTION 5: Stage Award Winning Executive Portrait (v1)
// const HERO_PHOTO = "/images/mentor-opt5-award-hero.webp";

// 👉 OPTION 6: Stage Award Winning Executive Portrait
// const MENTOR_PHOTO = "/images/mentor-opt6-award-hero.webp";

// 👉 OPTION 7: Keynote Stage Podium Portrait (Active in Hero & Mentor Section)
const HERO_PHOTO = "/images/mentor-opt7-keynote-hero.webp";
const MENTOR_PHOTO = "/images/mentor-opt7-keynote-hero.webp";

// =========================================================================================

// Dynamic Evergreen "This Sunday" Strategy:
// Always displays the upcoming Sunday cleanly so the workshop always feels right around the corner.
export function getUpcomingSundayLabel() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const hour = now.getHours();

  let daysUntilSunday = (7 - day) % 7;
  // If it's Sunday after 10:00 AM (session already started), point to Next/Upcoming Sunday
  if (day === 0 && hour >= 10) {
    daysUntilSunday = 7;
  }

  const target = new Date(now);
  target.setDate(now.getDate() + daysUntilSunday);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const datePart = `${target.getDate()} ${months[target.getMonth()]}`;

  if (daysUntilSunday === 0) {
    return {
      full: `Today, Sun (${datePart})`,
      short: `Today · ${datePart}`,
      sticky: `Today (Sunday, ${datePart})`,
    };
  }

  return {
    full: `This Sunday, ${datePart}`,
    short: `This Sun · ${datePart}`,
    sticky: `This Sunday (${datePart})`,
  };
}

const upcoming = getUpcomingSundayLabel();

export const DEFAULT_SETTINGS = {
  aibb_event_date: upcoming.full,
  aibb_event_date_short: upcoming.short,
  aibb_event_date_sticky: upcoming.sticky,
  aibb_event_time: "10:00 AM - 12:30 PM",
  aibb_whatsapp_link: "https://chat.whatsapp.com/BLI4siTKaga8NoaiZnZEl0",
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
  brand_name: "Agiloai",
  domain_name: "Agiloai.com",
  website_url: "http://Agiloai.com",
  support_email: "support@agiloai.com",
  webhook_url: "https://script.google.com/macros/s/AKfycbxZmB5hTrt02Rr5Lecc0b8bsIhRj0LS3z2YMzrHV9DqxsoymWhzcaHOE476ffY218Ng/exec"
};

export const imgOpt = (url) => url || "";
