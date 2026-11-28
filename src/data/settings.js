export const DEFAULT_SETTINGS = {
  aibb_event_date: "30 August 2026 (Sun)",
  aibb_event_date_short: "Sunday, 30 August",
  aibb_event_time: "10:00 AM - 1:30 PM",
  aibb_whatsapp_link: "https://chat.whatsapp.com/BLI4siTKaga8NoaiZnZEl0",
  aibb_email_graphic_url: "",
  aibb_event_live: "true",
  aibb_hero_photo: "/images/rohit-singh-hero.webp",
  aibb_mentor_photo: "/images/rohit-singh-mentor.webp",
  aibb_award_1: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-56.jpg&w=800&output=webp&q=75",
  aibb_award_2: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-50.jpg&w=800&output=webp&q=75",
  aibb_award_3: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/07/IMG_20221218_183030-scaled-e1752130505417-1024x652.jpg&w=800&output=webp&q=75",
  aibb_award_4: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-52.jpg&w=800&output=webp&q=75",
  aibb_award_5: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-53.jpg&w=800&output=webp&q=75",
  aibb_award_6: "https://wsrv.nl/?url=ceoitbox.com/wp-content/uploads/2025/10/Frame-54.jpg&w=800&output=webp&q=75",
  aibb_footer_logo: "https://media.base44.com/images/public/69a179956c858b71654d7501/6e9942e6b_CEOITBOXBird.png",
  aibb_aibb_logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a179956c858b71654d7501/a6e61da5a_52b9013e-2608-459f-858c-9120e049d40c.png"
};

export const imgOpt = (url, width = 800, height = 0, quality = 80) => {
  if (!url) return "";
  if (url.startsWith("/") || url.startsWith("./")) return url;
  if (url.startsWith("https://wsrv.nl") || url.startsWith("http://wsrv.nl")) return url;
  const clean = url.replace("https://", "").replace("http://", "");
  return `https://wsrv.nl/?url=${clean}&w=${width}&output=webp&q=${quality}`;
};
