import { DEFAULT_SETTINGS } from "./settings";

export const EVENT_DATA = {
  brandName: "Auto Pilot Business AI",
  brandShort: "AutoPilot AI",
  domain: "autopilotbusinessai.com",
  supportEmail: "support@autopilotbusinessai.com",

  title: "Live AI Workshop · Auto Pilot Business AI",
  headline: "Still Handling Your ₹1Cr+ Business All By Yourself?",
  subheadline: "Automate Daily Operations With Simple AI — Zero Tech Team Needed",
  tagline: "Turn messy WhatsApp follow-ups and manual trackers into calm, self-running systems.",

  date: DEFAULT_SETTINGS.aibb_event_date,
  dateShort: DEFAULT_SETTINGS.aibb_event_date_short,
  time: DEFAULT_SETTINGS.aibb_event_time,
  duration: "3.5 Hours Live",
  platform: "ZOOM (Live + Q&A)",
  language: "Simple Hindi + English (Hinglish)",
  originalPrice: 299,
  price: 0,
  priceLabel: "FREE",
  seatsTotal: 250,
  seatsBooked: 186,

  heroStats: [
    { value: "3+", label: "Partner Businesses Automated" },
    { value: "18+ Hrs", label: "Weekly Founder Time Saved" },
    { value: "4.9 / 5", label: "Live Cohort Rating" },
  ],

  capabilitiesTicker: [
    { name: "WhatsApp Lead Response", tag: "Instant 24/7 Replies" },
    { name: "3-Minute AI SOP Builder", tag: "Zero Staff Confusion" },
    { name: "Auto Payment Follow-Ups", tag: "Faster Cash Recovery" },
    { name: "Daily Owner KPI Brief", tag: "9 AM Executive Summary" },
    { name: "AI Meeting Action Tracker", tag: "Zero Missed Tasks" },
    { name: "No-Code Team Workflows", tag: "Hinglish Friendly" },
  ],

  // 6 Critical Bottlenecks with BEFORE (Stressed) vs AFTER (AutoPilot AI) split visuals
  problemsAndSolutions: [
    {
      number: "01",
      beforeImage: "/images/generated/before_calls.jpg",
      afterImage: "/images/generated/case_manufacturing.jpg",
      problemTitle: "Business Stops Without You",
      problemDesc: "Stepping away even for 3 days triggers urgent phone calls, stalled approvals, and missed customer follow-ups.",
      solutionTitle: "Autonomous Delegation Engine",
      solutionDesc: "Deploy clear AI-guided approval rules and morning status briefs so your managers handle daily work independently.",
    },
    {
      number: "02",
      beforeImage: "/images/generated/before_paperwork.jpg",
      afterImage: "/images/generated/case_agency.jpg",
      problemTitle: "Staff Ignores Written SOPs",
      problemDesc: "Detailed PDF manuals sit untouched in folders while team members keep repeating the same avoidable mistakes.",
      solutionTitle: "3-Minute Interactive AI SOPs",
      solutionDesc: "Turn rough voice notes into searchable, step-by-step team checklists verified inside your team's daily workflow.",
    },
    {
      number: "03",
      beforeImage: "/images/generated/before_calls.jpg",
      afterImage: "/images/generated/case_retail.jpg",
      problemTitle: "Slow Replies Kill Warm Leads",
      problemDesc: "Ad inquiries wait 4–6 hours for a callback while prospects move on to faster-responding competitors.",
      solutionTitle: "Instant WhatsApp Qualification",
      solutionDesc: "Capture inquiries in 20 seconds, ask qualifying questions automatically, and alert your closer only when ready.",
    },
    {
      number: "04",
      beforeImage: "/images/generated/before_cashflow.jpg",
      afterImage: "/images/generated/workshop_blueprint.jpg",
      problemTitle: "Cash Trapped In Late Invoices",
      problemDesc: "Sales look healthy on paper, yet working capital gets stuck in awkward, manual overdue payment follow-ups.",
      solutionTitle: "Polite Auto Payment Recovery",
      solutionDesc: "Scheduled WhatsApp & email nudges run seamlessly before and after due dates to speed up collections smoothly.",
    },
    {
      number: "05",
      beforeImage: "/images/generated/before_paperwork.jpg",
      afterImage: "/images/generated/case_agency.jpg",
      problemTitle: "Teams Stuck In Daily Firefighting",
      problemDesc: "Every department blames someone else when deadlines slip because accountability lives in scattered chats.",
      solutionTitle: "Live KPI & Task Scorecards",
      solutionDesc: "Automated 9 AM executive digests highlight pending blockers, owner accountability, and daily targets clearly.",
    },
    {
      number: "06",
      beforeImage: "/images/generated/before_cashflow.jpg",
      afterImage: "/images/generated/toolkit_bundle.jpg",
      problemTitle: "Zero Personal Time For Founders",
      problemDesc: "You built your company for freedom, yet end up working 12-hour shifts sorting out routine staff queries.",
      solutionTitle: "Predictable AutoPilot Systems",
      solutionDesc: "Reclaim 15–18 hours weekly with repeatable, no-code workflows already proven across our 3 partner companies.",
    },
  ],

  industryQuotes: [
    {
      quote: "AI will transform how every small and mid-sized business competes — speed of adoption now decides market leadership.",
      name: "Elon Musk",
      initials: "EM",
      role: "CEO — Tesla & SpaceX",
    },
    {
      quote: "Agar Koi Aadmi 2026 Me AI Ka Business Nahi Kar Rha, To Wo Koi Business Nahi Kar Rha!",
      name: "Vijay Shekhar Sharma",
      initials: "VS",
      role: "Founder & CEO — Paytm",
    },
    {
      quote: "AI won't replace business owners — the founder using AI systems will outpace the one working manually.",
      name: "Jensen Huang",
      initials: "JH",
      role: "Founder & CEO — NVIDIA",
    },
  ],

  whoCriteria: [
    {
      bold: "50–70 hours",
      text: " every week yet daily operations still bottleneck on your personal approval",
      prefix: "You work ",
    },
    {
      bold: "constant phone calls",
      text: " from staff asking routine questions",
      prefix: "You cannot take 5 days off without ",
    },
    {
      bold: "delayed lead replies",
      text: " and inconsistent follow-ups across WhatsApp",
      prefix: "Warm sales inquiries slip through ",
    },
    {
      bold: "3 to 40+ team members",
      text: " and want structured SOP accountability without hiring tech staff",
      prefix: "You manage ",
    },
    {
      bold: "overdue payment chasing",
      text: " eats up your team's energy every week",
      prefix: "Manual Excel tracking and ",
    },
    {
      bold: "practical AutoPilot AI",
      text: " templates built for Indian MSMEs with zero coding",
      prefix: "You want ",
    },
  ],

  mentor: {
    name: "Rohit Singh",
    role: "Founder & AI Systems Architect — Auto Pilot Business AI",
    photo: DEFAULT_SETTINGS.aibb_mentor_photo,
    highlights: [
      { label: "Field Experience", value: "Designed & implemented AutoPilot AI workflows across 3 active Indian partner businesses" },
      { label: "Time Reclaimed", value: "Helped partner founders cut 15–18 hours/week of manual WhatsApp chasing & Excel reporting" },
      { label: "Zero Jargon", value: "No coding or complex enterprise software — taught step-by-step in simple Hinglish & English" },
      { label: "Ready Templates", value: "Includes cloneable AI prompts, 3-min SOP sheets, and live customer & cashflow scripts" },
    ],
    whyStartedTitle: "Why I Started Auto Pilot Business AI",
    whyStartedDesc:
      "After seeing capable founders trapped inside 300+ daily WhatsApp threads and manual trackers, I partnered closely with 3 growing companies to replace repetitive coordination with lean, no-code AI workflows.",
    promiseTitle: "What Makes This Workshop Different",
    promiseDesc:
      "No exaggerated ₹10,000Cr claims or dry theory. In 3.5 focused hours, we build working workflows live on screen so your team can start using them the very next morning.",
  },

  faqs: [
    {
      q: "Is this workshop genuinely Free? Are there any hidden fees?",
      a: "Yes, 100% Free for this Sunday's batch (regularly ₹299). There is zero registration charge — simply fill in your name, WhatsApp number, email, and team size to unlock your Zoom seat and implementation templates.",
    },
    {
      q: "I am not a technical person or coder. Will I actually be able to use these systems?",
      a: "Yes, 100%. Every workflow taught in this session is built using simple no-code tools and plain Hindi/English instructions. If you can send a WhatsApp voice note and use Google, you can implement everything we demonstrate.",
    },
    {
      q: "Will I see real workflows or just theory slides?",
      a: "This is a practical implementation workshop, not a motivational seminar. Rohit Singh shares the exact live workflows deployed across our 3 partner businesses — including prompt sheets, SOP builders, and automated WhatsApp follow-up flows.",
    },
    {
      q: "Is my business too small (or too traditional) for AI automation?",
      a: "Lean teams of 1 to 25+ employees actually see results the fastest — often within 48 hours of attending. Whether you are in manufacturing, wholesale trading, services, or retail distribution, the bottlenecks of follow-ups, SOPs, and collections are identical.",
    },
    {
      q: "What if I miss part of the 3.5-hour session?",
      a: "We recommend attending live this Sunday at 10:00 AM so you can ask questions directly during our interactive Q&A. If an urgent conflict comes up, write to support@autopilotbusinessai.com for a transfer to the next Sunday batch.",
    },
    {
      q: "What do I get immediately after registering?",
      a: "Right after submitting the form, you get instant confirmation with your private Zoom joining link, calendar details, VIP WhatsApp community invite, and access to the AutoPilot Implementation Templates demonstrated live.",
    },
  ],
};
